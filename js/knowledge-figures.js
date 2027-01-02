// Lauscher – Grafik-Bausteine für das Wissen: Klaviatur, Stimmenlinien und der gemeinsame Rahmen mit Auswahl, Bild,
// Bildunterschrift und Hörknöpfen. Die Grafiken eines Themas stehen in js/knowledge-figures-<thema>.js.
"use strict";

const KNOWLEDGE_FIGURES = {};
const KFIG_WIDTH = 330;
const KFIG_MOVE_MS = 320;

/**
 * Meldet eine Grafik an. def:
 *   initial()              Startzustand, z. B. { quality: "maj" }
 *   stageFirst             true = Bild über der Auswahl, wenn sie so hoch ist, dass das Bild sonst aus dem Blick rutscht
 *   controls(state)        Auswahlgruppen: [{ key, label, options: [{ value, label, sub, name, cls, icon }], variant }], icon = SVG über dem Wort
 *   stage(state)           { html, label } – Bild und seine Beschreibung für Screenreader
 *   caption(state)         HTML unter dem Bild, wird beim Wechsel vorgelesen
 *   actions(state)         Hörknöpfe: [{ id, label }]
 *   answers(state)         optional: Antworten einer Probe-Aufgabe, Aufbau wie controls. Dann stehen die Hörknöpfe unter dem
 *                          Bild, darunter die Frage (caption) und die Antworten
 *   select(state, key)     optional: passt den Zustand nach einem Tipp an
 *   play(state, id, mark)  spielt den Hörknopf oder nach einer Auswahl (id = null) das Gewählte. mark(i) hebt
 *                          data-kf-step="i" im Bild hervor, −1 löscht die Hervorhebung. Als vierter Wert kommt
 *                          show(patch) für Folgen, bei denen das Bild mitläuft, show(null) beendet sie.
 */
function registerKnowledgeFigure(id, def) {
  KNOWLEDGE_FIGURES[id] = def;
}

function renderKnowledgeFigureHTML(id) {
  const def = KNOWLEDGE_FIGURES[id];
  if (!def) return "";
  const figState = def.initial?.() || {};
  const stage = def.stage(figState);
  const controlsHtml = `<div class="k-figure-controls">${renderKnowledgeFigureControls(def, figState)}</div>`;
  const stageHtml = `<div class="k-figure-stage" role="img" aria-label="${escapeHtml(stage.label)}">${stage.html}</div>`;
  const captionHtml = `<figcaption class="k-figure-caption" aria-live="polite">${def.caption?.(figState) || ""}</figcaption>`;
  const actionsHtml = `<div class="k-btn-row k-figure-actions">${renderKnowledgeFigureActions(def, figState)}</div>`;
  const answersHtml = def.answers ? `<div class="k-figure-answers">${renderKnowledgeFigureControls(def, figState, "answers")}</div>` : "";
  return `
    <figure class="k-figure" data-k-figure="${id}">
      ${def.stageFirst ? stageHtml + controlsHtml : controlsHtml + stageHtml}
      ${answersHtml ? actionsHtml + captionHtml + answersHtml : captionHtml + actionsHtml}
    </figure>
  `;
}

/** Bildunterschriften aller Zustände einer Seite, damit die Suche auch findet, was erst nach einem Tipp erscheint. */
function collectKnowledgeFigureCaptions(pageHtml) {
  return [...pageHtml.matchAll(/data-k-figure="([^"]+)"/g)].flatMap(([, id]) => {
    const def = KNOWLEDGE_FIGURES[id];
    if (!def?.caption) return [];
    // Auch Kombinationen mehrerer Auswahlreihen, z. B. Bassschlüssel und Zwischenräume
    let states = [def.initial?.() || {}];
    const groups = def.controls?.(states[0]) || [];
    [...new Set(groups.map(group => group.key))].forEach(key => {
      const values = groups.filter(group => group.key === key).flatMap(group => group.options.map(opt => opt.value));
      states = states.flatMap(figState => values.map(value => {
        const next = { ...figState, [key]: value };
        def.select?.(next, key);
        return next;
      }));
    });
    return [...new Set(states.map(figState => def.caption(figState)))];
  }).join(" ");
}

function renderKnowledgeFigureControls(def, figState, part = "controls") {
  return (def[part]?.(figState) || []).map(group => `
    <div class="k-figure-group${group.variant ? ` is-${group.variant}` : ""}" role="group" aria-label="${escapeHtml(group.label)}">
      ${group.showLabel ? `<span class="k-figure-group-label" aria-hidden="true">${escapeHtml(group.label)}</span>` : ""}
      ${group.options.map(opt => {
        const isOn = String(figState[group.key]) === String(opt.value);
        return `<button type="button" class="k-figure-option${opt.cls ? ` ${opt.cls}` : ""}${isOn ? " active" : ""}" aria-pressed="${isOn}"` +
          ` data-kf-key="${group.key}" data-kf-value="${escapeHtml(String(opt.value))}"${opt.name ? ` aria-label="${escapeHtml(opt.name)}"` : ""}>` +
          `${opt.icon || ""}<span${opt.ltr ? ' dir="ltr"' : ""}>${escapeHtml(opt.label)}</span>${opt.sub ? `<small dir="auto">${escapeHtml(opt.sub)}</small>` : ""}</button>`;
      }).join("")}
    </div>
  `).join("");
}

function renderKnowledgeFigureActions(def, figState) {
  return (def.actions?.(figState) || []).map(action =>
    `<button type="button" class="btn-tool" data-kf-play="${action.id}">${escapeHtml(action.label)}</button>`).join("");
}

function bindKnowledgeFigures(rootEl) {
  rootEl.querySelectorAll("[data-k-figure]").forEach(figure => {
    const def = KNOWLEDGE_FIGURES[figure.dataset.kFigure];
    if (!def || figure.dataset.kfBound) return;
    figure.dataset.kfBound = "1";
    const figState = def.initial?.() || {};
    const controls = figure.querySelector(".k-figure-controls");
    const actions = figure.querySelector(".k-figure-actions");
    const answers = figure.querySelector(".k-figure-answers");
    const mark = step => markKnowledgeFigureStep(figure, step);

    const caption = figure.querySelector(".k-figure-caption");
    const redraw = () => {
      updateFigurePart(controls, renderKnowledgeFigureControls(def, figState));
      updateFigurePart(actions, renderKnowledgeFigureActions(def, figState));
      if (answers) updateFigurePart(answers, renderKnowledgeFigureControls(def, figState, "answers"));
      updateKnowledgeFigureStage(figure, def.stage(figState));
      caption.innerHTML = def.caption?.(figState) || "";
    };
    // Läuft das Bild mit der Musik mit, soll der Screenreader nicht jeden Schritt vorlesen
    const show = patch => {
      caption.setAttribute("aria-live", patch ? "off" : "polite");
      if (!patch) return;
      Object.assign(figState, patch);
      redraw();
    };

    figure.addEventListener("click", event => {
      const option = event.target.closest("[data-kf-key]");
      const play = event.target.closest("[data-kf-play]");
      if (option) {
        figState[option.dataset.kfKey] = option.dataset.kfValue;
        def.select?.(figState, option.dataset.kfKey);
        show(null);
        redraw();
        def.play?.(figState, null, mark, show);
      } else if (play) {
        def.play?.(figState, play.dataset.kfPlay, mark, show);
      }
    });
  });
}

/** Gleicher Aufbau: nur Zustand und Beschriftung angleichen, damit Fokus und Screenreader auf dem Knopf bleiben. */
function updateFigurePart(host, html) {
  const next = document.createElement("div");
  next.innerHTML = html;
  const oldBtns = [...host.querySelectorAll("button")];
  const newBtns = [...next.querySelectorAll("button")];
  const shape = btns => btns.map(b => `${b.dataset.kfKey}:${b.dataset.kfValue}:${b.dataset.kfPlay}:${b.textContent}`).join("|");
  if (shape(oldBtns) !== shape(newBtns)) {
    const focused = document.activeElement?.dataset?.kfValue !== undefined && host.contains(document.activeElement)
      ? document.activeElement.dataset : null;
    host.innerHTML = html;
    if (focused) host.querySelector(`[data-kf-key="${focused.kfKey}"][data-kf-value="${focused.kfValue}"]`)?.focus({ preventScroll: true });
    return;
  }
  oldBtns.forEach((btn, i) => {
    if (btn.dataset.kfKey) setToggleActive(btn, newBtns[i].getAttribute("aria-pressed") === "true");
  });
}

/** Tauscht das Bild und lässt Marken, die schon da waren, von ihrer alten Stelle herüberwandern. */
function updateKnowledgeFigureStage(figure, stage) {
  const host = figure.querySelector(".k-figure-stage");
  const before = new Map([...host.querySelectorAll("[data-kf-tone]")].map(el => [el.dataset.kfTone, el.dataset]));
  host.innerHTML = stage.html;
  host.setAttribute("aria-label", stage.label);
  if (prefersReducedMotion()) return;
  host.querySelectorAll("[data-kf-tone]").forEach(el => {
    const old = before.get(el.dataset.kfTone);
    const inner = el.firstElementChild;
    if (!inner?.animate) return;
    const dx = old ? old.x - el.dataset.x : 0;
    const dy = old ? old.y - el.dataset.y : 0;
    if (old && !dx && !dy) return;
    inner.animate(old
      ? [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "translate(0, 0)" }]
      : [{ opacity: 0 }, { opacity: 1 }], { duration: KFIG_MOVE_MS, easing: "cubic-bezier(0.3, 0.7, 0.3, 1)" });
  });
}

function markKnowledgeFigureStep(figure, step) {
  figure.querySelectorAll("[data-kf-step]").forEach(el => {
    el.classList.toggle("is-playing", step >= 0 && Number(el.dataset.kfStep) === step);
  });
}

// ---------- Tonnamen und Rollen ----------

/** Tonname in der Schreibweise der App. letterIdx: 0 = C … 6 = H/B. */
function formatFigureToneName(midi, letterIdx) {
  return formatSpelledPitchName(letterIdx, getLetterAccidental(midi, letterIdx) || 0).replace(/b/g, "♭").replace(/#/g, "♯");
}

/** Farbe nach der Aufgabe im Akkord, in allen Grafiken gleich. Die Zahl steht immer dabei. */
function getFigureToneRole(degree) {
  const number = parseInt(String(degree).replace(/[♭♯]/g, ""), 10);
  return { 1: "root", 8: "root", 3: "third", 5: "fifth", 7: "seventh" }[number] || "color";
}

/** Töne eines Akkords für die Klaviatur. degrees: ["1", "♭3", "5"], rootLetter: Stammton des Grundtons (0 = C). */
function buildFigureChordTones({ rootMidi, rootLetter = 0, offsets, degrees }) {
  return offsets.map((offset, i) => ({
    midi: rootMidi + offset,
    degree: degrees[i],
    role: getFigureToneRole(degrees[i]),
    name: formatFigureToneName(rootMidi + offset, rootLetter + parseInt(degrees[i].replace(/[♭♯]/g, ""), 10) - 1)
  }));
}

// ---------- Baustein: Klaviatur ----------

function isFigureBlackKey(midi) {
  return [1, 3, 6, 8, 10].includes(normalizePitchClass(midi));
}

/**
 * Klaviatur von low bis high (weiße Tasten) mit benannten Tönen.
 *   tones:    [{ midi, name, degree, role, id }] – Marke auf der Taste, degree steht darüber
 *   brackets: [{ from, to, label, level }] – Abstand zwischen zwei Tasten, level 1 = zweite Reihe darüber
 *   moves:    [{ from, to, ghost }] – Bogen mit Pfeil, ghost zeichnet die verlassene Taste gestrichelt nach
 *   steps:    [{ from, to, label, strong }] – kleiner Bogen zwischen Nachbartönen, auch wo eine Klammer zu schmal wäre
 *   rows:     Platz für Klammerreihen über den Tasten (0–2), damit Bilder beim Wechsel gleich hoch bleiben
 */
function buildFigureKeyboardSVG({ low, high, tones = [], brackets = [], moves = [], steps = [], rows = 1 }) {
  const whites = [];
  const blacks = [];
  for (let m = low; m <= high; m++) (isFigureBlackKey(m) ? blacks : whites).push(m);
  const keyW = KFIG_WIDTH / whites.length;
  const blackW = Math.min(22, keyW * 0.64);
  const top = 20 + rows * 24;
  const whiteH = 92;
  const blackH = 54;
  const centerX = m => isFigureBlackKey(m) ? (whites.indexOf(m - 1) + 1) * keyW : (whites.indexOf(m) + 0.5) * keyW;
  const markY = m => top + (isFigureBlackKey(m) ? blackH - 17 : whiteH - 19);
  const n = value => Number(value.toFixed(1));
  const roleAt = new Map(tones.map(tone => [tone.midi, tone.role]));
  const key = (m, x, w, h, cls) =>
    `<rect class="kf-key ${cls}${roleAt.has(m) ? ` is-${roleAt.get(m)}` : ""}" x="${n(x)}" y="${top}" width="${n(w)}" height="${h}" rx="3"/>`;

  const keys = whites.map((m, i) => key(m, i * keyW + 0.75, keyW - 1.5, whiteH, "kf-white")).join("") +
    blacks.map(m => key(m, centerX(m) - blackW / 2, blackW, blackH, "kf-black")).join("");

  const marks = tones.map((tone, i) => {
    const x = n(centerX(tone.midi));
    const y = markY(tone.midi);
    const w = Math.max(24, tone.name.length * 7 + 9);
    return `<text class="kf-degree" x="${x}" y="${top - 6}">${escapeHtml(tone.degree || "")}</text>` +
      `<g data-kf-tone="${tone.id ?? i}" data-x="${x}" data-y="${y}"${tone.step === false ? "" : ` data-kf-step="${i}"`}><g>` +
      `<rect class="kf-mark is-${tone.role}" x="${n(x - w / 2)}" y="${y - 12}" width="${w}" height="24" rx="12"/>` +
      `<text class="kf-mark-text is-${tone.role}" x="${x}" y="${y + 4}">${escapeHtml(tone.name)}</text></g></g>`;
  }).join("");

  const lines = brackets.map(({ from, to, label, level = 0 }) => {
    const x1 = centerX(from) + 3;
    const x2 = centerX(to) - 3;
    const y = top - 30 - level * 24;
    const mid = (x1 + x2) / 2;
    // Japanische und koreanische Schriftzeichen sind fast doppelt so breit
    const w = [...label].reduce((sum, char) => sum + (char >= "\u3000" ? 11.5 : 6.4), 6);
    return `<path class="kf-line" d="M${n(x1)} ${y + 9}v-9H${n(x2)}v9"/>` +
      `<rect class="kf-line-gap" x="${n(mid - w / 2)}" y="${y - 7}" width="${n(w)}" height="14"/>` +
      `<text class="kf-line-text" x="${n(mid)}" y="${y + 4}">${escapeHtml(label)}</text>`;
  }).join("");

  const arcs = moves.map(({ from, to, ghost }) => {
    const x1 = centerX(from);
    const x2 = centerX(to);
    const y = top - 20;
    const peak = y - Math.min(rows * 24 + 8, 14 + Math.abs(x2 - x1) * 0.12) * 1.3;
    const gy = markY(from);
    // Pfeilspitze in Richtung der Kurve am Ende
    const angle = Math.atan2(y - peak, (x2 - x1) / 2);
    const wing = side => `${n(x2 - 8 * Math.cos(angle + side * 0.5))} ${n(y - 8 * Math.sin(angle + side * 0.5))}`;
    return `<path class="kf-line" d="M${n(x1)} ${y}Q${n((x1 + x2) / 2)} ${n(peak)} ${n(x2)} ${y}"/>` +
      `<path class="kf-line" d="M${wing(1)}L${n(x2)} ${y}L${wing(-1)}"/>` +
      (ghost ? `<circle class="kf-ghost" cx="${n(x1)}" cy="${gy}" r="11"/>` : "");
  }).join("");

  const hops = steps.map(({ from, to, label, strong }) => {
    const x1 = centerX(from) + 1.5;
    const x2 = centerX(to) - 1.5;
    const y = top - 20;
    const mid = n((x1 + x2) / 2);
    return `<path class="kf-line${strong ? " is-strong" : ""}" d="M${n(x1)} ${y}Q${mid} ${y - 14} ${n(x2)} ${y}"/>` +
      `<text class="kf-line-text${strong ? " is-strong" : ""}" x="${mid}" y="${y - 11}">${escapeHtml(label)}</text>`;
  }).join("");

  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${top + whiteH + 1}" aria-hidden="true" focusable="false">${keys}${lines}${arcs}${hops}${marks}</svg>`;
}

/** Klammern zwischen benachbarten Tönen mit ihrem Abstand in Halbtönen. */
function buildFigureStackBrackets(midis) {
  return midis.slice(1).map((midi, i) => ({ from: midis[i], to: midi, label: formatFigureSemitones(midi - midis[i]) }));
}

function formatFigureSemitones(n) {
  return tf("{n} HT", "{n} ST", { n });
}

/** Beschreibung einer Klaviatur: „Klaviatur mit C (1), E (3), G (5)“ */
function describeFigureKeyboard(tones) {
  return tf("Klaviatur mit {tones}", "Keyboard with {tones}", {
    tones: tones.map(tone => tone.degree ? `${tone.name} (${tone.degree})` : tone.name).join(", ")
  });
}

// ---------- Baustein: Stimmenlinien ----------

/**
 * Mehrere Stimmen über eine Akkordfolge: eine Spalte je Akkord, höhere Töne weiter oben. Liegende Töne erscheinen als
 * breites Band, Bewegungen als Linie.
 *   columns: [{ label, sub, tones: [{ midi, name, role, focus }] }] – Ton i gehört in jeder Spalte zur selben Stimme, role färbt ihn,
 *             sub = zweite Zeile unter dem Namen, focus = Stimme hervorheben, die übrigen treten zurück
 *   low/high: Tonumfang, für Vergleiche in beiden Bildern gleich wählen
 */
function buildFigureVoiceLinesSVG({ columns, low, high, stepH = 7 }) {
  const colW = KFIG_WIDTH / columns.length;
  const x = col => Number(((col + 0.5) * colW).toFixed(1));
  const y = midi => 16 + (high - midi) * stepH;
  const bottom = y(low) + 16;
  const height = bottom + (columns.some(column => column.sub) ? 40 : 24);
  const hasFocus = columns.some(column => column.tones.some(tone => tone.focus));
  const tier = tone => hasFocus ? (tone.focus ? " is-focus" : " is-quiet") : "";
  const bands = columns.map((_, col) =>
    `<rect class="kf-column" data-kf-step="${col}" x="${(col * colW + 2).toFixed(1)}" y="0" width="${(colW - 4).toFixed(1)}" height="${height}" rx="8"/>`).join("");
  const lines = columns.slice(1).map((column, col) => column.tones.map((tone, voice) => {
    const from = columns[col].tones[voice].midi;
    return `<path class="kf-voice${from === tone.midi ? " is-held" : ""}${tier(tone)}" d="M${x(col)} ${y(from)}L${x(col + 1)} ${y(tone.midi)}"/>`;
  }).join("")).join("");
  const marks = columns.map((column, col) => column.tones.map((tone, voice) => {
    const w = Math.max(20, tone.name.length * 7 + 8);
    return `<g data-kf-tone="${col}-${voice}" data-x="${x(col)}" data-y="${y(tone.midi)}"><g>` +
      `<rect class="kf-mark is-${tone.role || "voice"}${tier(tone)}" x="${x(col) - w / 2}" y="${y(tone.midi) - 9}" width="${w}" height="18" rx="9"/>` +
      `<text class="kf-mark-text is-${tone.role || "voice"}${tier(tone)}" x="${x(col)}" y="${y(tone.midi) + 4}">${escapeHtml(tone.name)}</text></g></g>`;
  }).join("") + `<text class="kf-degree" x="${x(col)}" y="${bottom + 16}">${escapeHtml(column.label)}</text>` +
    (column.sub ? `<text class="kf-line-text" x="${x(col)}" y="${bottom + 32}">${escapeHtml(column.sub)}</text>` : "")).join("");
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${height}" aria-hidden="true" focusable="false">${bands}${lines}${marks}</svg>`;
}

/** Summe aller Wege in Halbtönen, als Zahl zum Vergleich zweier Stimmführungen. */
function sumFigureVoiceSteps(columns) {
  return columns.slice(1).reduce((sum, column, col) => sum +
    column.tones.reduce((part, tone, voice) => part + Math.abs(tone.midi - columns[col].tones[voice].midi), 0), 0);
}
