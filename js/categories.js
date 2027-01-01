/**
 * Lauscher • Kategorie-Übersichten (#viewCategory) & Kategorie-Hilfeseiten (#viewCategoryHelp)
 *
 * Fortschritt/Reset liegt in js/categories-progress.js, Notenlesen in js/categories-notation.js,
 * Intervalle in js/categories-intervals.js und der automatische Schnellstart in js/categories-quickmix.js.
 */

"use strict";

const CATEGORY_CHEVRON_SVG = `<svg class="category-type-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 6 15 12 9 18"/></svg>`;

function formatStackedParenTitle(title) {
  const s = String(title || "").trim();
  const m = s.match(/^(.+?)(?:\s+(?=\()|(?=（))(\([^)]+\)|（[^）]+）)$/);
  if (!m) return s;
  return `<span class="stacked-title-main">${m[1]}</span><span class="stacked-title-paren">${m[2]}</span>`;
}

/**
 * Kompakt-/Detail-Ansicht für die Übungs-Auswahlseiten (#viewCategory).
 * Standardmäßig (showCategoryDetails === false) werden lange Beschreibungen ausgeblendet
 * und nur Symbol, Titel sowie die kompakte Stufenzahl angezeigt.
 */
function isCategoryDetailsEnabled() {
  return state?.profile?.showCategoryDetails === true;
}

function getCompactCategoryMeta(meta) {
  if (!meta || typeof meta !== "string") return "";
  return meta.split(/\s*[•·]\s*/)[0].trim();
}

// Kachel-Beschriftungen (z. B. „Mineur“, „Podstawy“) schrumpfen, wenn sie in einer Sprache nicht in die
// 40-px-Kachel passen: erst compact, dann dense. Nur reine Text-Kacheln; automatisch gesetzte Stufen werden
// bei jedem Aufruf neu bestimmt (Details an/aus ändert die Kachelgröße).
const NODE_CIRCLE_FIT_STEPS = ["node-circle-compact", "node-circle-dense"];

function fitCategoryNodeCircleLabels(container) {
  if (!container) return;
  container.querySelectorAll(".node-circle").forEach(el => {
    if (el.children.length || !el.textContent.trim()) return;
    const added = (el.dataset.autoFit || "").split(" ").filter(Boolean);
    if (added.length) el.classList.remove(...added);
    if (!el.clientWidth) {
      delete el.dataset.autoFit;
      return;
    }
    const overflows = () => el.scrollWidth > el.clientWidth + 0.5 || el.scrollHeight > el.clientHeight + 0.5;
    const now = [];
    for (const step of NODE_CIRCLE_FIT_STEPS) {
      if (!overflows()) break;
      if (el.classList.contains(step)) continue;
      el.classList.add(step);
      now.push(step);
    }
    if (now.length) el.dataset.autoFit = now.join(" ");
    else delete el.dataset.autoFit;
  });
}

function syncCategoryDetailsUI() {
  const enabled = isCategoryDetailsEnabled();
  // Gleiche Einstellung für Übungsauswahl und Wissens-Listen (Theorie, Artikel, Instrumente)
  ["viewCategory", "viewKnowledge"].forEach(id => {
    document.getElementById(id)?.classList.toggle("show-category-details", enabled);
  });
  fitCategoryNodeCircleLabels(document.getElementById("categoryPageContent"));
  const labelText = typeof getStaticI18nText === "function"
    ? (getStaticI18nText("category.detailsLabel") || "Details")
    : "Details";
  const ariaText = typeof getStaticI18nText === "function"
    ? (getStaticI18nText("category.detailsToggleAria") || "Beschreibungen auf Auswahlseiten ein- oder ausblenden")
    : "Beschreibungen auf Auswahlseiten ein- oder ausblenden";

  document.querySelectorAll("[data-category-details-toggle]").forEach(btn => {
    btn.classList.toggle("is-active", enabled);
    btn.setAttribute("aria-checked", String(enabled));
    btn.setAttribute("aria-label", nameWithVisibleText(labelText, ariaText));
    const lbl = btn.querySelector(".category-details-inline-label");
    if (lbl) lbl.textContent = labelText;
  });
  document.querySelectorAll("[data-category-details-switch]").forEach(btn => {
    btn.setAttribute("aria-checked", String(enabled));
  });
}

/** Kleiner „Details“-Schalter für Abschnitts-Köpfe (Übungsauswahl & Wissens-Listen) */
function createCategoryDetailsToggleButton() {
  const labelText = typeof getStaticI18nText === "function"
    ? (getStaticI18nText("category.detailsLabel") || "Details")
    : "Details";
  const ariaText = typeof getStaticI18nText === "function"
    ? (getStaticI18nText("category.detailsToggleAria") || "Beschreibungen auf Auswahlseiten ein- oder ausblenden")
    : "Beschreibungen auf Auswahlseiten ein- oder ausblenden";

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "category-details-inline-toggle";
  btn.setAttribute("role", "switch");
  btn.setAttribute("aria-checked", String(isCategoryDetailsEnabled()));
  btn.setAttribute("aria-label", nameWithVisibleText(labelText, ariaText));
  btn.dataset.categoryDetailsToggle = "1";
  btn.innerHTML =
    `<span class="category-details-inline-label">${escapeHtml(labelText)}</span>` +
    `<span class="category-details-mini-switch" aria-hidden="true"></span>`;
  btn.addEventListener("click", () => setCategoryDetailsEnabled(!isCategoryDetailsEnabled()));
  return btn;
}

function mountCategoryDetailsToggle(container) {
  if (!container) return;
  if (container.querySelector("[data-category-details-toggle]")) {
    syncCategoryDetailsUI();
    return;
  }

  const btn = createCategoryDetailsToggleButton();

  const firstGroup = container.querySelector(".cat-group:not(.cat-footer-group)");
  if (firstGroup) {
    let head = firstGroup.querySelector(":scope > .cat-sec-head");
    if (!head) {
      const headingText = typeof getStaticI18nText === "function"
        ? (getStaticI18nText("category.exerciseTypesHeading") || "Aufgabentypen")
        : "Aufgabentypen";
      head = document.createElement("div");
      head.className = "cat-sec-head";
      head.innerHTML = `<h3>${escapeHtml(headingText)}</h3>`;
      firstGroup.insertBefore(head, firstGroup.firstChild);
    }
    head.appendChild(btn);
    syncCategoryDetailsUI();
    return;
  }

  const firstSection = container.querySelector(".subpage-section");
  if (firstSection) {
    const headRow = firstSection.querySelector(":scope > .subpage-section-head-row");
    if (headRow) {
      // Pille & Schalter teilen sich eine Gruppe, damit sie bei schmalen Geräten nie getrennt umbrechen
      const trail = headRow.querySelector(":scope > .subpage-section-head-trail") || headRow;
      trail.appendChild(btn);
      syncCategoryDetailsUI();
      return;
    }
    const titleEl = firstSection.querySelector(":scope > .subpage-section-title");
    if (titleEl) {
      const head = document.createElement("div");
      head.className = "cat-sec-head cat-sec-head-subpage";
      titleEl.parentNode.insertBefore(head, titleEl);
      head.appendChild(titleEl);
      head.appendChild(btn);
      syncCategoryDetailsUI();
      return;
    }
  }

  syncCategoryDetailsUI();
}

function setCategoryDetailsEnabled(enabled) {
  if (!state?.profile) return;
  state.profile.showCategoryDetails = Boolean(enabled);
  if (typeof saveUserProfile === "function") saveUserProfile(state.profile);
  syncCategoryDetailsUI();
}

function initCategoryDetailsToggle() {
  document.querySelectorAll("[data-category-details-switch]").forEach(btn => {
    if (btn.dataset.categoryDetailsBound === "1") return;
    btn.dataset.categoryDetailsBound = "1";
    btn.addEventListener("click", () => setCategoryDetailsEnabled(!isCategoryDetailsEnabled()));
  });
  syncCategoryDetailsUI();
}

/* ---------- Icon-Regelwerk (js/icons.js) ----------
 * Typ-Kachel = Tätigkeit (volle Pastellfläche der Kategorie, Icon in Tinte),
 * Stufen-Kachel = Ziffer (zarte Fläche, Farbe = Schwierigkeit: Salbei → Pfirsich → Flieder).
 */
const CATEGORY_TILE_TONES = Object.freeze({
  interval: "peach", chords: "sage", cadence: "sage", solfege: "peach", modes: "sage",
  melody: "peach", rhythm: "lilac", notation: "lilac", warmup: "peach", production: "lilac"
});

// Abschnitts-ID → Icon-ID aus LAUSCHER_ICON_PATHS
const CATEGORY_TYPE_ICONS = Object.freeze({
  cadence: {
    "major-last": "type-bars-last", "minor-last": "type-bars-last", "major-random": "type-shuffle", "minor-random": "type-shuffle",
    modulation: "type-pendulum", "major-endings": "type-cadence-ending", "minor-endings": "type-cadence-ending",
    "aural-cadence": "type-stack2", "jazz-progressions": "type-stack2", "melody-chords": "type-melody-chords", "cadence-dictation": "type-dictation"
  },
  interval: {
    "interval-melodic": "type-up", "interval-melodic-down": "type-down", "interval-harmonic": "type-stack2",
    "interval-drone": "type-drone", "intonation": "type-intonation", "inner-hearing": "type-imagine", "interval-custom": "type-custom",
    "notation-intervals": "type-interval-read", "sing-interval": "type-mic", "midi-interval": "type-play"
  },
  chords: {
    "chord-arp-up": "type-arp-up", "chord-arp-down": "type-arp-down", "interval-chords": "type-stack3",
    "jazz-voicings": "type-stack2", "chord-inversions": "type-inversion", "chord-type-inversion": "type-chord-inversion", "midi-chord": "type-play"
  },
  melody: { "aural-features": "type-notes-rhythm", "sing-voice": "type-mic", "phrase-errors": "type-dictation", "phrase-features": "type-notes-rhythm", "voice-listening": "type-stack2", "jazz-phrases": "type-notes-rhythm", steady: "type-notes-even", rhythmic: "type-notes-rhythm", dictation: "type-dictation", "sing-melody": "type-mic" },
  solfege: { major: "cat-degrees", minor: "cat-degrees", custom: "type-custom", "sing-degree": "type-mic" },
  rhythm: {
    "rhythm-meter": "type-meter", "rhythm-dictation": "type-dictation", "rhythm-groove": "type-groove",
    "aural-pulse": "type-tap",
    "rhythm-tap": "type-tap", "rhythm-tap-read": "type-tap-read"
  },
  production: { "prod-tone": "type-sine", "prod-eq-noise": "type-eq", "prod-soundstage": "type-stereo", "prod-eq-mix": "type-eq", "prod-balance": "type-faders", "prod-reverb": "type-reverb", "prod-comp": "type-comp" },
  modes: { "modes-scale": "cat-ladder", "modes-char": "type-ladder-accent", "modes-cadence": "type-pendulum", "midi-scale": "type-play" },
  notation: {
    "notation-treble": "type-clef-treble", "notation-bass": "type-clef-bass",
    "notation-alto": "type-clef-alto", "notation-tenor": "type-clef-tenor",
    "notation-mixed": "type-clef-mixed", "notation-grand": "type-grand-staff",
    "notation-intervals": "type-interval-read", "notation-build": "type-up",
    "notation-chords": "type-chord-read", "notation-chord-build": "type-stack3", "notation-scale-build": "cat-ladder",
    "notation-melody-entry": "type-dictation", "notation-rhythm-entry": "type-notes-rhythm",
    "sing-sight": "type-mic", "notation-melody-dictation": "type-dictation", "notation-two-voice": "type-dictation",
    "notation-keys": "type-key-signature", "notation-key-id": "type-key-signature",
    "notation-scales": "type-notes-even", "notation-meter": "type-meter", "notation-symbols": "type-symbols",
    "tab-read": "type-tab"
  },
  warmup: {
    "arpeggio-focus": "type-arp-up", "scales-focus": "cat-ladder", "breath-intensive": "type-breath",
    "siren-flow": "type-siren", "quick-3min": "type-bolt", "full-5min": "type-timer", "breath-choir": "type-choir"
  }
});

function getCategoryTypeIconSVG(categoryKey, sectionId) {
  const iconId = CATEGORY_TYPE_ICONS[categoryKey]?.[sectionId];
  if (!iconId) return "";
  return typeof getLauscherIconSVG === "function" ? getLauscherIconSVG(iconId) : "";
}

/** Typ-Kachel eines Abschnitts; ohne Eintrag im Register bleibt fallbackHtml stehen */
function renderCategoryTypeTile(categoryKey, sectionId, fallbackHtml = "") {
  const svg = getCategoryTypeIconSVG(categoryKey, sectionId);
  if (!svg) return fallbackHtml;
  const tone = CATEGORY_TILE_TONES[categoryKey] || "sage";
  return `<div class="node-circle node-type-icon tone-${tone}" aria-hidden="true">${svg}</div>`;
}

const LEVEL_TILE_TIERS = ["tier-1", "tier-2", "tier-3"];

/**
 * Stufen-Kacheln einer Kategorie-Seite: Ziffer statt Kürzel. Die Ziffer kommt aus dem Titel
 * („Stufe 3: …“, „Moll 2: …“, in allen Sprachen mit ASCII-Ziffer), sonst aus der Position.
 * Farbe nach Schwierigkeit relativ zur höchsten Ziffer der Seite. Idempotent; Typ-Kacheln
 * (.node-type-icon, z. B. Einsing-Programme) bleiben unberührt.
 */
function renderCategoryLevelTiles(container) {
  if (!container) return;
  const entries = [];
  container.querySelectorAll(".subpage-nodes-grid").forEach(grid => {
    [...grid.querySelectorAll(".subpage-node-btn")].forEach((btn, idx) => {
      const tile = btn.querySelector(".node-circle");
      if (!tile || tile.classList.contains("node-type-icon")) return;
      // Die Einstiegsstufe steht vor Stufe 1 und behält ihr Kürzel
      if (isExerciseEntryLevel(btn.dataset.launchChord, btn.dataset.chordLvl)) {
        entries.push({ tile, num: 1, text: tile.textContent });
        return;
      }
      const title = btn.querySelector(".node-title")?.textContent || "";
      const match = title.match(/(\d+)\s*[:：]/);
      const num = Number(btn.dataset.levelNum) || (match ? Number(match[1]) : idx + 1);
      entries.push({ tile, num, text: String(num) });
    });
  });
  if (!entries.length) return;
  const maxNum = Math.max(...entries.map(e => e.num));
  entries.forEach(({ tile, num, text }) => {
    const tier = maxNum <= 1 ? 0 : Math.min(2, Math.floor((num - 1) * 3 / maxNum));
    const cls = `node-circle node-level-num ${LEVEL_TILE_TIERS[tier]}${text === String(num) ? "" : " is-abbr"}`;
    if (tile.className === cls && tile.textContent === text) return;
    tile.className = cls;
    tile.textContent = text;
    tile.setAttribute("aria-hidden", "true");
    delete tile.dataset.autoFit;
  });
}

/* ---------- Dur/Moll als Segment-Leiste (Kadenzen & Solfège) ---------- */
const _categoryTonalityPref = { cadence: null, solfege: null };

function getCategoryTonalityPref(categoryKey) {
  if (_categoryTonalityPref[categoryKey]) return _categoryTonalityPref[categoryKey];
  if (categoryKey === "cadence") {
    return state.settings?.mode === "cadence-minor" || state.settings?.mode === "cadence-endings-minor" ? "minor" : "major";
  }
  if (categoryKey === "solfege") return Number(state.settings?.solfegeDifficulty) > 8 ? "minor" : "major";
  return "major";
}

function isCategorySectionAllowed(categoryKey, sectionId) {
  if (typeof isExplorerModeEnabled !== "function" || !isExplorerModeEnabled()) return true;
  const allowed = EXPLORER_MODE_POLICY?.allowedSections?.[categoryKey];
  return !Array.isArray(allowed) || allowed.includes(sectionId);
}

/** Abschnitts-ID im bevorzugten Tongeschlecht – im Entdecker-Modus nur, wenn erlaubt */
function pickCategoryTonalitySectionId(categoryKey, idFor) {
  const pref = getCategoryTonalityPref(categoryKey);
  const order = pref === "minor" ? ["minor", "major"] : ["major", "minor"];
  return order.map(idFor).find(id => isCategorySectionAllowed(categoryKey, id)) || idFor(order[0]);
}

function renderCategoryTonalitySegment(categoryKey, current, idFor) {
  const options = ["major", "minor"].filter(t => isCategorySectionAllowed(categoryKey, idFor(t)));
  if (options.length < 2) return "";
  return `
    <div class="notation-key-toolbar category-tonality-toolbar">
      <div class="notation-key-quick-group">
        <div class="notation-key-quick-row" role="group" aria-label="${escapeHtml(tr("Tongeschlecht", "Tonality"))}">
          ${options.map(t => `
            <button type="button" class="k-filter-pill${t === current ? " active" : ""}" data-category-tonality="${escapeHtml(idFor(t))}" data-tonality="${t}" aria-pressed="${t === current}">${escapeHtml(t === "minor" ? tr("Moll", "Minor") : tr("Dur", "Major"))}</button>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

function bindCategoryTonalitySegment(container, categoryKey) {
  container.querySelectorAll("[data-category-tonality]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("active")) return;
      _categoryTonalityPref[categoryKey] = btn.dataset.tonality === "minor" ? "minor" : "major";
      openCategoryPage(categoryKey, { sectionId: btn.dataset.categoryTonality, skipHistoryPush: true });
    });
  });
}

function renderCategoryTypeMenu(container, categoryKey, items, options = {}) {
  const visibleItems = typeof filterExplorerCategoryItems === "function"
    ? filterExplorerCategoryItems(categoryKey, items)
    : items;

  const groups = [];
  visibleItems.forEach(item => {
    const label = item.group || "";
    const last = groups[groups.length - 1];
    if (!last || last.label !== label) {
      groups.push({ label, items: [item] });
    } else {
      last.items.push(item);
    }
  });
  const showGroupHeads = groups.length > 1 || (groups.length === 1 && Boolean(groups[0].label));

  container.innerHTML = `
    ${options.introHtml || ""}
    ${groups.map(grp => `
      <section class="cat-group">
        ${showGroupHeads && grp.label ? `<div class="cat-sec-head"><h3>${escapeHtml(grp.label)}</h3></div>` : ""}
        <div class="category-types-list">
          ${grp.items.map(item => {
            const compactMeta = getCompactCategoryMeta(item.meta);
            return `
            <button type="button" class="category-type-card" data-open-cat-section="${escapeHtml(item.id)}">
              <span class="category-type-badge-wrap" aria-hidden="true">${renderCategoryTypeTile(categoryKey, item.id, item.badgeHtml || "")}</span>
              <span class="category-type-body">
                <span class="category-type-title">${item.titleHtml || item.title}</span>
                <span class="category-type-desc">${item.desc}</span>
                ${item.meta ? `<span class="category-type-meta">${escapeHtml(item.meta)}</span>` : ""}
              </span>
              ${compactMeta ? `<span class="category-type-meta-compact">${escapeHtml(compactMeta)}</span>` : ""}
              ${CATEGORY_CHEVRON_SVG}
            </button>
          `;
          }).join("")}
        </div>
        ${options.groupEndHtml?.[grp.label] || ""}
      </section>
    `).join("")}
  `;

  container.querySelectorAll("[data-open-cat-section]").forEach(btn => {
    btn.addEventListener("click", () => {
      const sectionId = btn.dataset.openCatSection;
      const item = visibleItems.find(entry => entry.id === sectionId);
      if (item?.onOpen) {
        item.onOpen();
        return;
      }
      openCategoryPage(sectionId === "notation-intervals" ? "notation" : categoryKey, { sectionId });
    });
  });
}

/**
 * B6: Umschalter „Stufen (I–V) | Funktionen (T–S–D)“ auf den Kadenz-Stufenseiten. Gleiche Einstellung wie in den
 * App-Einstellungen (profile.harmonyLabels); ändert nur die Anzeige, nie Schlüssel oder Fortschritt.
 */
function renderHarmonyLabelsSegment() {
  const cur = state?.profile?.harmonyLabels === "functions" ? "functions" : "roman";
  const opts = [
    { key: "roman", label: tr("Stufen (I–V)", "Degrees (I–V)") },
    { key: "functions", label: tr("Funktionen (T–S–D)", "Functions (T–S–D)") }
  ];
  return `
    <div class="notation-key-toolbar category-harmony-labels-toolbar">
      <div class="notation-key-quick-group">
        <div class="notation-key-quick-row" role="group" aria-label="${escapeHtml(tr("Akkordbezeichnung", "Chord labels"))}">
          ${opts.map(o => `
            <button type="button" class="k-filter-pill${o.key === cur ? " active" : ""}" data-category-harmony-labels="${o.key}" aria-pressed="${o.key === cur}">${escapeHtml(o.label)}</button>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

function bindHarmonyLabelsSegment(container) {
  container.querySelectorAll("[data-category-harmony-labels]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("active")) return;
      setHarmonyLabelsPreference(btn.dataset.categoryHarmonyLabels);
      container.querySelectorAll("[data-category-harmony-labels]").forEach(b => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
    });
  });
}

/** Einheitliche Ein/Aus-Optionskarte im Clean-Design (weißer Block + .account-switch) für Übungs-Unterseiten */
function renderCategorySwitchCard({ id, title, sub = "", checked = false, dataAttr = "" }) {
  const safeId = escapeHtml(id);
  const labelId = `${safeId}Label`;
  const subId = `${safeId}Sub`;
  return `
    <div class="category-option-card">
      <div class="category-option-row" data-category-switch-row>
        <div class="category-option-text">
          <span class="category-option-title" id="${labelId}">${escapeHtml(title)}</span>
          ${sub ? `<span class="category-option-sub" id="${subId}">${escapeHtml(sub)}</span>` : ""}
        </div>
        <button
          type="button"
          class="account-switch"
          role="switch"
          aria-checked="${checked ? "true" : "false"}"
          aria-labelledby="${labelId}"
          ${sub ? `aria-describedby="${subId}"` : ""}
          ${dataAttr}
        ></button>
      </div>
    </div>
  `;
}

function bindCategorySwitchCard(container, selector, onToggle) {
  const sw = container?.querySelector(selector);
  if (!sw) return;
  const row = sw.closest("[data-category-switch-row]");
  sw.addEventListener("click", () => {
    const next = sw.getAttribute("aria-checked") !== "true";
    sw.setAttribute("aria-checked", String(next));
    onToggle(next);
  });
  if (row) {
    row.addEventListener("click", event => {
      if (event.target.closest("button, a, input, select")) return;
      sw.click();
    });
  }
}

/** Speichert die Anzeige-Option für Kadenz-Stufen und zeichnet offene Ansichten neu */
function setHarmonyLabelsPreference(value) {
  if (!state?.profile) return;
  const next = value === "functions" ? "functions" : "roman";
  if (state.profile.harmonyLabels === next) return;
  state.profile.harmonyLabels = next;
  saveUserProfile(state.profile);
  if (typeof applyProfileDisplayChanges === "function") applyProfileDisplayChanges();
  if (typeof syncHarmonyLabelsSettingsUI === "function") syncHarmonyLabelsSettingsUI();
}

function syncHarmonyLabelsSettingsUI() {
  const cur = state?.profile?.harmonyLabels === "functions" ? "functions" : "roman";
  document.querySelectorAll("[data-harmony-labels]").forEach(btn => {
    const active = btn.dataset.harmonyLabels === cur;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function renderCadenceCategoryPage(container, activeSection, categoryKey) {
  const CADENCE_LEVELS = [
    { level: 1, title: tr("Stufe 1: Basis", "Level 1: Basics"),              sub: tr("I, IV, V und vi", "I, IV, V & vi") },
    { level: 2, title: tr("Stufe 2: Diatonisch", "Level 2: Diatonic"),       sub: tr("Alle Dur- und Mollakkorde der Tonart", "All major and minor chords of the key") },
    { level: 3, title: tr("Stufe 3: Erweitert", "Level 3: Extended"),        sub: tr("Mit Zwischendominante & V7", "With secondary dominant & V7") },
    { level: 4, title: tr("Stufe 4: Jazz & Tritonus", "Level 4: Jazz & Tritone"), sub: tr("Inklusive Tritonussubstitution", "Including tritone substitution") }
  ];

  const MINOR_CADENCE_LEVELS = [
    { level: 1, title: tr("Stufe 1: Basis", "Level 1: Basics"),              sub: tr("i, iv, V und VI", "i, iv, V & VI") },
    { level: 2, title: tr("Stufe 2: Diatonisch", "Level 2: Diatonic"),       sub: tr("Alle leitereigenen Stufen inkl. v und V", "All diatonic degrees incl. v & V") },
    { level: 3, title: tr("Stufe 3: Erweitert", "Level 3: Extended"),        sub: tr("Mit V7, V/V & Neapolitaner", "With V7, V/V & Neapolitan") },
    { level: 4, title: tr("Stufe 4: Jazz & Tritonus", "Level 4: Jazz & Tritone"), sub: tr("Moll-ii–V & Tritonussubstitution", "Minor ii–V & tritone substitution") }
  ];

  // B6: Stufe 5 (Umkehrungen) steht als eigener Abschnitt unter den Stufen 1–4 (eigene „Als Nächstes“-Folge)
  const INVERSION_LEVEL = {
    level: 5,
    title: tr("Stufe 5: Umkehrungen", "Level 5: Inversions"),
    sub: tr("I⁶, I⁶₄–V, ii⁶, ii⁶₅, V⁶ & V⁶₅ – Akkord samt Stellung", "I⁶, I⁶₄–V, ii⁶, ii⁶₅, V⁶ & V⁶₅ – chord and position")
  };
  const MINOR_INVERSION_LEVEL = {
    level: 5,
    title: tr("Stufe 5: Umkehrungen", "Level 5: Inversions"),
    sub: tr("i⁶, i⁶₄–V, ii°⁶, iiø⁶₅, V⁶ & V⁶₅ – Akkord samt Stellung", "i⁶, i⁶₄–V, ii°⁶, iiø⁶₅, V⁶ & V⁶₅ – chord and position")
  };
  const ENDING_LEVELS = [
    { level: 1, title: tr("Stufe 1: Ganz- oder Halbschluss", "Level 1: Authentic or Half"), sub: tr("Endet die Phrase auf der Tonika oder offen auf der Dominante?", "Does the phrase end on the tonic or stay open on the dominant?") },
    { level: 2, title: tr("Stufe 2: + Trugschluss", "Level 2: + Deceptive"), sub: tr("Statt der Tonika kommt überraschend die sechste Stufe", "The sixth degree surprisingly replaces the tonic") },
    { level: 3, title: tr("Stufe 3: Alle vier Schlussarten", "Level 3: All Four Cadences"), sub: tr("Dazu der Plagalschluss (Subdominante → Tonika)", "Plus the plagal cadence (subdominant → tonic)") },
    { level: 4, title: tr("Stufe 4: Mit Umkehrungen", "Level 4: With Inversions"), sub: tr("Alle vier mit Sextakkorden, Quartsextvorhalt und V⁷", "All four with first inversions, cadential six-four and V⁷") }
  ];

  // Dur und Moll sind keine eigenen Typen: Die Auswahl zeigt „Ziel: Takt 4“ und „Zufälliger Takt“,
  // Dur/Moll wählt die Segment-Leiste auf der Stufen-Seite. Die vier Abschnitts-IDs bleiben (Verlauf, Mixe, Entdecker).
  const levelsMeta = `${tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("cadence").levels.length })} • ${tr("Dur & Moll", "Major & Minor")}`;
  const endingsMeta = `${tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("cadence-endings").levels.length })} • ${tr("Dur & Moll", "Major & Minor")}`;
  const CADENCE_TYPES = [
    {
      id: "major-last",
      posMode: "last",
      tonality: "major",
      title: tr("Letzter Akkord gesucht", "Find the Last Chord"),
      headerTitle: tr("Dur • Letzter Akkord gesucht", "Major • Find the Last Chord"),
      sectionTitle: tr("Übungen zu Kadenzen • Letzter Akkord gesucht", "Cadence Exercises • Find the Last Chord"),
      desc: tr("Höre drei Takte Kontext und bestimme den Akkord in Takt 4", "Listen to three bars of context and identify the chord in bar 4"),
      meta: levelsMeta
    },
    {
      id: "major-random",
      posMode: "random",
      tonality: "major",
      title: tr("Zufälliger Takt", "Random Bar"),
      headerTitle: tr("Dur • Zufälliger Takt", "Major • Random Bar"),
      sectionTitle: tr("Übungen zu Kadenzen • Zufälliger Takt", "Cadence Exercises • Random Bar"),
      desc: tr("Der fehlende Akkord steht an einer zufälligen Stelle (Takt 1–4)", "The missing chord appears in a random position (Bars 1–4)"),
      meta: levelsMeta
    },
    {
      id: "minor-last",
      posMode: "last",
      tonality: "minor",
      title: tr("Letzter Akkord gesucht", "Find the Last Chord"),
      headerTitle: tr("Moll • Letzter Akkord gesucht", "Minor • Find the Last Chord"),
      sectionTitle: tr("Moll-Kadenzen • Letzter Akkord gesucht", "Minor Cadences • Find the Last Chord"),
      desc: tr("Dieselben Übungen in Moll-Tonarten: Höre drei Takte Kontext und bestimme den Akkord in Takt 4", "The same exercises in minor keys: listen to three bars of context and identify the chord in bar 4"),
      meta: levelsMeta
    },
    {
      id: "minor-random",
      posMode: "random",
      tonality: "minor",
      title: tr("Zufälliger Takt", "Random Bar"),
      headerTitle: tr("Moll • Zufälliger Takt", "Minor • Random Bar"),
      sectionTitle: tr("Moll-Kadenzen • Zufälliger Takt", "Minor Cadences • Random Bar"),
      desc: tr("Der fehlende Moll-Akkord steht an einer zufälligen Stelle (Takt 1–4)", "The missing minor-key chord appears in a random position (Bars 1–4)"),
      meta: levelsMeta
    },
    {
      id: "major-endings",
      posMode: "endings",
      tonality: "major",
      title: tr("Schlussarten", "Cadence Endings"),
      headerTitle: tr("Dur • Schlussarten", "Major • Cadence Endings"),
      sectionTitle: tr("Schlussarten erkennen", "Identify Cadence Endings"),
      desc: tr("Höre vier Takte und benenne, wie die Phrase endet: Ganz-, Halb-, Trug- oder Plagalschluss", "Listen to four bars and name how the phrase ends: authentic, half, deceptive or plagal"),
      meta: endingsMeta
    },
    {
      id: "minor-endings",
      posMode: "endings",
      tonality: "minor",
      title: tr("Schlussarten", "Cadence Endings"),
      headerTitle: tr("Moll • Schlussarten", "Minor • Cadence Endings"),
      sectionTitle: tr("Schlussarten in Moll", "Cadence Endings in Minor"),
      desc: tr("Dieselben Schlussarten in Moll-Tonarten – immer mit Dur-Dominante und Leitton", "The same cadence endings in minor keys – always with a major dominant and leading tone"),
      meta: endingsMeta
    }
  ];

  if (activeSection === "modulation") {
    state.activeCategorySectionTitle = getLocalizedMixModeLabel(activeSection);
    renderPhraseLevels(container, activeSection);
    return;
  }
  if (activeSection === "aural-cadence") return renderAuralLevels(container, activeSection);
  if (activeSection === "jazz-progressions") {
    state.activeCategorySectionTitle = getLocalizedMixModeLabel(activeSection);
    renderJazzProgressionLevels(container);
    return;
  }
  if (activeSection === "melody-chords") {
    state.activeCategorySectionTitle = getLocalizedMixModeLabel(activeSection);
    renderMelodyChordsLevels(container);
    return;
  }
  if (activeSection === "cadence-dictation") {
    const title = getLocalizedMixModeLabel("cadence-dictation");
    state.activeCategorySectionTitle = title;
    renderCadenceDictationCategoryLevels(container, title, cadenceDictationHint());
    return;
  }
  const selectedCad = activeSection ? CADENCE_TYPES.find(t => t.id === activeSection) : null;
  if (!selectedCad) {
    state.activeCategorySection = null;
    const menuItems = ["last", "random", "endings"].map(pos => {
      const id = pickCategoryTonalitySectionId(categoryKey, t => `${t}-${pos}`);
      return CADENCE_TYPES.find(t => t.id === id);
    });
    menuItems.push({
      id: "modulation", title: getLocalizedMixModeLabel("modulation"), desc: phraseHint("modulation"),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("modulation").levels.length })
    });
    menuItems.push(auralSection("aural-cadence"));
    menuItems.push({
      id: "melody-chords", title: getLocalizedMixModeLabel("melody-chords"), desc: melodyChordsHint(),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("melody-chords").levels.length }),
      isBeginner: false
    });
    menuItems.push({
      id: "jazz-progressions", title: getLocalizedMixModeLabel("jazz-progressions"),
      desc: jazzProgressionHint(),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("jazz-progressions").levels.length }),
      isBeginner: false
    });
    menuItems.push({
      id: "cadence-dictation",
      title: getLocalizedMixModeLabel("cadence-dictation"),
      desc: cadenceDictationHint(),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("cadence-dictation").levels.length }),
      isBeginner: false
    });
    renderCategoryTypeMenu(container, categoryKey, menuItems);
  } else {
    _categoryTonalityPref.cadence = selectedCad.tonality;
    state.activeCategorySectionTitle = selectedCad.headerTitle;
    if (selectedCad.posMode === "endings") {
      container.innerHTML = `
        ${renderCategoryTonalitySegment(categoryKey, selectedCad.tonality, t => `${t}-endings`)}
        ${renderHarmonyLabelsSegment()}
        <div class="subpage-section">
          <h3 class="subpage-section-title">${selectedCad.sectionTitle}</h3>
          <p class="subpage-section-desc">${selectedCad.desc}</p>
          <div class="subpage-nodes-grid">
            ${ENDING_LEVELS.map(lv => `
              <button class="subpage-node-btn" data-launch-cadence-ending="${lv.level}" data-cadence-tonality="${selectedCad.tonality}" data-level-num="${lv.level}">
                <div class="node-circle"></div>
                <span class="node-title">${lv.title}</span>
                <span class="node-sub">${lv.sub}</span>
              </button>
            `).join("")}
          </div>
        </div>
      `;
      bindCategoryTonalitySegment(container, categoryKey);
      bindHarmonyLabelsSegment(container);
      container.querySelectorAll("[data-launch-cadence-ending]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.setMode(btn.dataset.cadenceTonality === "minor" ? "cadence-endings-minor" : "cadence-endings");
          state.setCadenceEndingDifficulty(btn.dataset.launchCadenceEnding);
          state.exerciseReturnView = "category";
          switchView("exercise");
        });
      });
      return;
    }
    const levels = selectedCad.tonality === "minor" ? MINOR_CADENCE_LEVELS : CADENCE_LEVELS;
    const invLevel = selectedCad.tonality === "minor" ? MINOR_INVERSION_LEVEL : INVERSION_LEVEL;
    const isRandom = selectedCad.posMode === "random";
    const renderLevelBtn = lv => `
            <button class="subpage-node-btn" data-launch-cadence="${lv.level}" data-cadence-pos="${selectedCad.posMode}" data-cadence-tonality="${selectedCad.tonality}">
              <div class="node-circle"></div>
              <span class="node-title">${lv.title}</span>
              <span class="node-sub">${isRandom ? `${lv.sub} ${tr("(Zufallstakt)", "(Random Bar)")}` : lv.sub}</span>
            </button>
          `;
    container.innerHTML = `
      ${renderCategoryTonalitySegment(categoryKey, selectedCad.tonality, t => `${t}-${selectedCad.posMode}`)}
      ${renderHarmonyLabelsSegment()}
      <div class="subpage-section">
        <h3 class="subpage-section-title">${selectedCad.sectionTitle}</h3>
        <p class="subpage-section-desc">${selectedCad.desc}</p>
        <div class="subpage-nodes-grid">
          ${levels.map(renderLevelBtn).join("")}
        </div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Umkehrungen &amp; Quartsextvorhalt", "Inversions &amp; Cadential Six-Four")}</h3>
        <p class="subpage-section-desc">${tr("Welcher Akkord – und welcher Ton liegt im Bass? Vierstimmiger Satz mit geführter Bassstimme", "Which chord – and which note is in the bass? Four-part writing with a moving bass line")}</p>
        <div class="subpage-nodes-grid">
          ${renderLevelBtn(invLevel)}
        </div>
      </div>
    `;
    bindCategoryTonalitySegment(container, categoryKey);
    bindHarmonyLabelsSegment(container);

    container.querySelectorAll("[data-launch-cadence]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setMode(btn.dataset.cadenceTonality === "minor" ? "cadence-minor" : "cadence");
        state.setDifficulty(btn.dataset.launchCadence);
        state.setCadencePos(btn.dataset.cadencePos);
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
  }

}

function renderChordsCategoryPage(container, activeSection, categoryKey) {
  const CHORD_QUALITY_SECTIONS = [
    {
      mode: "chord-arp-up",
      circleClass: "circle-sage",
      isBeginner: true,
      title: tr("Akkord-Arpeggio (Aufwärts ↗)", "Chord Arpeggio (Ascending ↗)"),
      desc: tr("Akkordtöne erklingen nacheinander von unten nach oben – ideal zum Heraushören einzelner Terzen &amp; Septimen", "Chord tones roll upward note by note — ideal for hearing every 3rd, 5th &amp; 7th clearly")
    },
    {
      mode: "chord-arp-down",
      circleClass: "circle-lilac",
      isBeginner: true,
      title: tr("Akkord-Arpeggio (Abwärts ↘)", "Chord Arpeggio (Descending ↘)"),
      desc: tr("Akkordtöne erklingen nacheinander von oben nach unten", "Chord tones cascade downward from top to bottom")
    },
    {
      mode: "interval-chords",
      circleClass: "circle-peach",
      isBeginner: true,
      title: tr("Akkorde (Gleichzeitig)", "Chords (Simultaneous)"),
      desc: tr("Drei bis fünf Töne gleichzeitig als Vollklang – von einfachen Dreiklängen bis zu Jazz-Akkorden", "Three to five notes sounded together as one chord — from simple triads to jazz voicings")
    }
  ];
  const CHORD_QUALITY_LEVELS = [
    { lvl: CHORD_ENTRY_LEVEL, badge: tr("D/m", "M/m"), title: tr("Einstieg: Dur oder Moll", "Starter level: Major or minor"), sub: tr("Nur zwei Klangfarben: hell oder weich?", "Just two colors: bright or soft?") },
    { lvl: 1, badge: "Δ",   title: tr("Stufe 1: Dreiklänge", "Level 1: Triads"),                            sub: tr("Dur, Moll, Vermindert &amp; Übermäßig", "Major, Minor, Diminished &amp; Augmented") },
    { lvl: 2, badge: "7",   title: tr("Stufe 2: Sept &amp; Sus", "Level 2: 7ths &amp; Sus"),                 sub: "+ sus4, Dom. 7, maj7 &amp; m7" },
    { lvl: 3, badge: "7♭5", title: tr("Stufe 3: Erweitert", "Level 3: Extended"),                            sub: tr("+ sus2, Halb- &amp; Vollverm., m(maj7)", "+ sus2, Half- &amp; Full-Dim, m(maj7)") },
    { lvl: 4, badge: "7♯9", title: tr("Stufe 4: Jazz &amp; Optionstöne", "Level 4: Jazz &amp; Tensions"),   sub: "+ maj9, 7♭9 &amp; 7♯9" }
  ];
  // Prüfungsnah: eigener Abschnitt (eigene „Als Nächstes“-Folge), Kachel-Ziffer 5 wie die Stufe
  const CHORD_QUALITY_EXAM_LEVELS = [
    {
      lvl: 5,
      title: tr("Stufe 5: Prüfungsnah vierstimmig", "Level 5: Exam-style four-part"),
      sub: tr("Dur, Moll, übermäßig, D7, maj7, m7, °7 + Sixte ajoutée (6, m6)", "Major, minor, augmented, dom7, maj7, m7, °7 + added sixth (6, m6)")
    }
  ];

  const chordListenGroup = tr("Hören", "Listening", {
    fr: "Écoute", es: "Escucha", it: "Ascolto", nl: "Luisteren", da: "Lytning", no: "Lytting", pl: "Słuchanie", cs: "Poslech",
    tr: "Dinleme", uk: "Слухання", ur: "سننا", ar: "الاستماع", sv: "Lyssna", el: "Ακρόαση", fi: "Kuuntelu", pt: "Escuta", ja: "聴く", ko: "듣기", hu: "Hallgatás"
  });
  const chordActiveGroup = tr("Aktiv spielen", "Play Active", {
    fr: "Jouer", es: "Tocar", it: "Suonare", nl: "Actief spelen", da: "Spil aktivt", no: "Spill aktivt", pl: "Granie", cs: "Aktivní hraní",
    tr: "Çalma", uk: "Грати", ur: "بجانا", ar: "العزف", sv: "Spela själv", el: "Παίξε ενεργά", fi: "Soita itse", pt: "Tocar", ja: "自分で弾く", ko: "직접 연주", hu: "Játssz te is"
  });

  const CHORD_TYPE_ITEMS = [
    ...CHORD_QUALITY_SECTIONS.map(sec => ({
      id: sec.mode,
      group: chordListenGroup,
      title: sec.title,
      titleHtml: (sec.mode === "chord-arp-up" || sec.mode === "chord-arp-down")
        ? formatStackedParenTitle(sec.title.replace(/\s+([↗↘]\))/, "\u00A0$1"))
        : undefined,
      desc: sec.desc,
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec(sec.mode).levels.length }),
      isBeginner: sec.isBeginner
    })),
    {
      id: "jazz-voicings",
      group: chordListenGroup,
      title: getLocalizedMixModeLabel("jazz-voicings"),
      desc: tr("Höre Terz, Septime und Optionstöne in verschiedenen Lagen.", "Hear thirds, sevenths and tensions in different voicings."),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("jazz-voicings").levels.length }),
      isBeginner: false
    },
    {
      id: "chord-inversions",
      group: chordListenGroup,
      title: tr("Akkordumkehrungen", "Chord Inversions"),
      desc: tr("Erkenne, welcher Akkordton ganz unten im Bass liegt (Grundstellung, 1., 2. oder 3. Umkehrung)", "Identify which chord tone sits lowest in the bass (Root Position, 1st, 2nd or 3rd Inversion)"),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("chord-inversions").levels.length }),
      isBeginner: false
    },
    {
      id: "chord-type-inversion",
      group: chordListenGroup,
      title: tr("Akkordtyp + Stellung", "Chord Quality + Inversion"),
      desc: tr("Bestimme beides zugleich: Welcher Akkord erklingt – und in welcher Stellung?", "Name both at once: which chord quality – and in which inversion?"),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("chord-type-inversion").levels.length }),
      isBeginner: false
    },
    {
      id: "midi-chord",
      group: chordActiveGroup,
      title: typeof getMidiPlayModeTitle === "function" ? getMidiPlayModeTitle("midi-chord") : tr("Akkorde greifen", "Play Chords"),
      desc: tr(
        "Greife den angezeigten Akkord (inkl. Umkehrungen & Vierklängen) auf deinem Keyboard oder Digitalpiano – ohne Instrument auf der Bildschirm-Klaviatur.",
        "Play the shown chord (including inversions & 7th chords) on your keyboard or digital piano — or on the on-screen keyboard without one."
      ),
      meta: tr("4 Stufen • Keyboard oder Bildschirm", "4 Levels • Keyboard or screen"),
      isBeginner: false
    }
  ];

  const selectedChordType = activeSection ? CHORD_TYPE_ITEMS.find(t => t.id === activeSection) : null;
  if (!selectedChordType) {
    state.activeCategorySection = null;
    renderCategoryTypeMenu(container, categoryKey, CHORD_TYPE_ITEMS);
  } else if (selectedChordType.id === "jazz-voicings") {
    state.activeCategorySectionTitle = selectedChordType.title;
    renderJazzVoicingLevels(container, selectedChordType);
  } else if (selectedChordType.id === "midi-chord") {
    state.activeCategorySectionTitle = selectedChordType.title;
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${escapeHtml(selectedChordType.title)}</h3>
        <p class="subpage-section-desc">${selectedChordType.desc}</p>
        <div class="subpage-nodes-grid">
          <button class="subpage-node-btn" data-launch-chord="midi-chord" data-chord-lvl="1">
            <div class="node-circle circle-lilac">Δ/m</div>
            <span class="node-title">${tr("Stufe 1: Dur &amp; Moll", "Level 1: Major &amp; Minor")}</span>
            <span class="node-sub">${tr("Dur- &amp; Moll-Dreiklänge in leichten Tonarten", "Major &amp; minor triads in easy keys")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-chord="midi-chord" data-chord-lvl="2">
            <div class="node-circle circle-lilac">°/+</div>
            <span class="node-title">${tr("Stufe 2: Alle Dreiklänge", "Level 2: All Triads")}</span>
            <span class="node-sub">${tr("Dur, Moll, Vermindert &amp; Übermäßig in allen 12 Tonarten", "Major, minor, diminished &amp; augmented in all 12 keys")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-chord="midi-chord" data-chord-lvl="3">
            <div class="node-circle circle-lilac node-circle-compact node-circle-nowrap">1/3/5</div>
            <span class="node-title">${tr("Stufe 3: Umkehrungen", "Level 3: Inversions")}</span>
            <span class="node-sub">${tr("Grundstellung, 1. &amp; 2. Umkehrung – Basston wird geprüft!", "Root pos., 1st &amp; 2nd inversion — bass note is checked!")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-chord="midi-chord" data-chord-lvl="4">
            <div class="node-circle circle-lilac">7</div>
            <span class="node-title">${tr("Stufe 4: Vierklänge (Sept)", "Level 4: 7th Chords")}</span>
            <span class="node-sub">maj7, 7, m7 &amp; ø7</span>
          </button>
        </div>
      </div>
    `;
  } else if (selectedChordType.id === "chord-inversions") {
    state.activeCategorySectionTitle = selectedChordType.title;
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Akkordumkehrungen", "Chord Inversions")}</h3>
        <p class="subpage-section-desc">${tr("Erkenne, welcher Akkordton ganz unten im Bass liegt (Grundstellung, 1., 2. oder 3. Umkehrung)", "Identify which chord tone sits lowest in the bass (Root Position, 1st, 2nd or 3rd Inversion)")}</p>
        <div class="subpage-nodes-grid">
          <button class="subpage-node-btn" data-launch-chord="chord-inversions" data-chord-lvl="1">
            <div class="node-circle circle-sage">1/3/5</div>
            <span class="node-title">${tr("Stufe 1: Dur-Dreiklang", "Level 1: Major Triad")}</span>
            <span class="node-sub">${tr("Grundstellung, 1. &amp; 2. Umkehrung", "Root Pos., 1st &amp; 2nd Inversion")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-chord="chord-inversions" data-chord-lvl="2">
            <div class="node-circle circle-sage">${tr("D/m", "M/m")}</div>
            <span class="node-title">${tr("Stufe 2: Dur &amp; Moll", "Level 2: Major &amp; Minor")}</span>
            <span class="node-sub">${tr("Beide Dreiklangsfarben gemischt", "Major &amp; minor triads mixed")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-chord="chord-inversions" data-chord-lvl="3">
            <div class="node-circle circle-sage">1–7</div>
            <span class="node-title">${tr("Stufe 3: Septakkorde (4)", "Level 3: 7th Chords (4)")}</span>
            <span class="node-sub">${tr("Vierstimmig inkl. 3. Umkehrung (Bass: 7)", "Four-note chords incl. 3rd Inv. (Bass: 7)")}</span>
          </button>
        </div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Vermindert &amp; vierstimmiger Satz", "Diminished &amp; four-part voicing")}</h3>
        <p class="subpage-section-desc">${tr("Jetzt auch der verminderte Dreiklang – danach vierstimmig mit verdoppeltem Ton in enger und weiter Lage", "Now with the diminished triad too – then in four parts with a doubled note in close and open voicing")}</p>
        <div class="subpage-nodes-grid">
          <button class="subpage-node-btn" data-launch-chord="chord-inversions" data-chord-lvl="4" data-level-num="4">
            <div class="node-circle"></div>
            <span class="node-title">${tr("Stufe 4: Dur, Moll &amp; vermindert", "Level 4: Major, Minor &amp; Diminished")}</span>
            <span class="node-sub">${tr("Grundstellung, Sext- &amp; Quartsextakkord", "Root position, first &amp; second inversion")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-chord="chord-inversions" data-chord-lvl="5" data-level-num="5">
            <div class="node-circle"></div>
            <span class="node-title">${tr("Stufe 5: Vierstimmig, enge Lage", "Level 5: Four-Part, Close Voicing")}</span>
            <span class="node-sub">${tr("Oberstimmen eng beieinander, innerhalb einer Oktave", "Upper voices close together, within an octave")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-chord="chord-inversions" data-chord-lvl="6" data-level-num="6">
            <div class="node-circle"></div>
            <span class="node-title">${tr("Stufe 6: Vierstimmig, weite Lage", "Level 6: Four-Part, Open Voicing")}</span>
            <span class="node-sub">${tr("Oberstimmen über mehr als eine Oktave gespreizt", "Upper voices spread over more than an octave")}</span>
          </button>
        </div>
      </div>
    `;
  } else if (selectedChordType.id === "chord-type-inversion") {
    state.activeCategorySectionTitle = selectedChordType.title;
    const typeInvLevels = [
      { lvl: 1, title: tr("Stufe 1: Dreiklänge", "Level 1: Triads"), sub: tr("Dur, Moll &amp; vermindert × Grundstellung, 1. &amp; 2. Umkehrung", "Major, minor &amp; diminished × root position, 1st &amp; 2nd inversion") },
      { lvl: 2, title: tr("Stufe 2: Dreiklänge vierstimmig", "Level 2: Four-Part Triads"), sub: tr("Wie Stufe 1 – in enger und weiter Lage", "As level 1 – in close and open voicing") },
      { lvl: 3, title: tr("Stufe 3: Septakkorde", "Level 3: Seventh Chords"), sub: tr("D7, maj7, m7 &amp; ø7 inkl. 3. Umkehrung", "Dom7, maj7, m7 &amp; ø7 incl. 3rd inversion") },
      { lvl: 4, title: tr("Stufe 4: Drei- &amp; Vierklänge", "Level 4: Triads &amp; Sevenths"), sub: tr("Alle sieben Akkordtypen, enge &amp; weite Lage", "All seven chord qualities, close &amp; open voicing") }
    ];
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${escapeHtml(selectedChordType.title)}</h3>
        <p class="subpage-section-desc">${tr("Tippe zuerst den Akkordtyp, dann die Stellung (oder umgekehrt) – richtig ist es erst, wenn beides stimmt.", "Tap the chord quality, then the inversion (or the other way round) – it only counts when both are right.")}</p>
        <div class="subpage-nodes-grid">
          ${typeInvLevels.map(lv => `
            <button class="subpage-node-btn" data-launch-chord="chord-type-inversion" data-chord-lvl="${lv.lvl}" data-level-num="${lv.lvl}">
              <div class="node-circle"></div>
              <span class="node-title">${lv.title}</span>
              <span class="node-sub">${lv.sub}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
  } else {
    const sec = CHORD_QUALITY_SECTIONS.find(s => s.mode === selectedChordType.id);
    state.activeCategorySectionTitle = sec.title;
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${selectedChordType.titleHtml || sec.title}</h3>
        <p class="subpage-section-desc">${sec.desc}</p>
        <div class="subpage-nodes-grid">
          ${CHORD_QUALITY_LEVELS.map(lv => `
            <button class="subpage-node-btn" data-launch-chord="${sec.mode}" data-chord-lvl="${lv.lvl}">
              <div class="node-circle ${sec.circleClass}">${lv.badge}</div>
              <span class="node-title">${lv.title}</span>
              <span class="node-sub">${lv.sub}</span>
            </button>
          `).join("")}
        </div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Prüfungsnah", "Exam-style")}</h3>
        <p class="subpage-section-desc">${tr("Grundstellung, vierstimmig in enger Lage – das Akkordspektrum vieler Musikprüfungen", "Root position, four-part in close voicing – the chord range of many music exams")}</p>
        <div class="subpage-nodes-grid">
          ${CHORD_QUALITY_EXAM_LEVELS.map(lv => `
            <button class="subpage-node-btn" data-launch-chord="${sec.mode}" data-chord-lvl="${lv.lvl}" data-level-num="${lv.lvl}">
              <div class="node-circle"></div>
              <span class="node-title">${lv.title}</span>
              <span class="node-sub">${lv.sub}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
  }

  if (selectedChordType) {
    container.querySelectorAll("[data-launch-chord]").forEach(btn => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.launchChord;
        if (mode === "jazz-voicings") {
          applyModeAndLevelFromConfig({ mode, level: Number(btn.dataset.chordLvl) });
        } else {
          state.setMode(mode);
          if (mode === "chord-inversions") {
            state.setChordInversionDifficulty(btn.dataset.chordLvl);
          } else if (mode === "chord-type-inversion") {
            state.setChordTypeInversionDifficulty(btn.dataset.chordLvl);
          } else if (mode === "midi-chord") {
            state.setMidiPlayLevel("midi-chord", btn.dataset.chordLvl);
          } else {
            state.setChordDifficulty(btn.dataset.chordLvl);
          }
        }
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
  }

}

// ---------- MELODIEN: Tonart und Umfang als Umschalter über den sechs Stufen ----------
// Der Fortschritt zählt je Variante (melody:Tonraum:Tonart:Umfang:Stil). Was in den ausgeblendeten Varianten
// schon geübt ist, steht deshalb als Zeile an der Stufe (renderMelodyVariantNote).

function getMelodyVariants() {
  const octaveModes = isExplorerModeEnabled() ? ["single"] : ["single", "multi"];
  return octaveModes.flatMap(octaveMode => ["fixed", "random"].map(keyMode => ({ keyMode, octaveMode })));
}

/** Zuletzt gewählte Variante. Mehrere Oktaven gibt es im Entdecker-Modus nicht. */
function getSelectedMelodyVariant() {
  return {
    keyMode: state.settings.melodyKeyMode === "random" ? "random" : "fixed",
    octaveMode: state.settings.melodyOctaveMode === "multi" && !isExplorerModeEnabled() ? "multi" : "single"
  };
}

/** Ohne tonality für alle Stufen zugleich („C-Dur / c-Moll“) */
function getMelodyKeyModeLabel(keyMode, tonality = null) {
  if (keyMode === "random") return tr("Zufallstonarten", "Random keys");
  return (tonality ? [tonality] : ["major", "minor"]).map(t => getKeyDisplayName("C", t)).join(" / ");
}

function getMelodyOctaveModeLabel(octaveMode) {
  return octaveMode === "multi" ? tr("Mehrere Oktaven", "Multi-Octave") : tr("1 Oktave", "1 Octave");
}

function renderMelodyVariantToolbar(variant) {
  const renderRow = (label, attr, options, current) => `
    <div class="notation-key-quick-group">
      <span class="notation-key-quick-label" aria-hidden="true">${escapeHtml(label)}</span>
      <div class="notation-key-quick-row" role="group" aria-label="${escapeHtml(label)}">
        ${options.map(([id, text]) => `
          <button type="button" class="k-filter-pill${id === current ? " active" : ""}" ${attr}="${id}" aria-pressed="${id === current}">${escapeHtml(text)}</button>
        `).join("")}
      </div>
    </div>`;
  const variants = getMelodyVariants();
  const keyModes = [...new Set(variants.map(v => v.keyMode))];
  const octaveModes = [...new Set(variants.map(v => v.octaveMode))];
  return `
    <div class="notation-key-toolbar melody-variant-toolbar">
      ${renderRow(tr("Tonart", "Key"), "data-melody-key-mode", keyModes.map(id => [id, getMelodyKeyModeLabel(id)]), variant.keyMode)}
      ${octaveModes.length > 1
        ? renderRow(tr("Umfang", "Range"), "data-melody-octave-mode", octaveModes.map(id => [id, getMelodyOctaveModeLabel(id)]), variant.octaveMode)
        : ""}
    </div>`;
}

function bindMelodyVariantToolbar(container, categoryKey, sectionId) {
  const bindRow = (attr, apply) => {
    container.querySelectorAll(`[${attr}]`).forEach(btn => {
      btn.addEventListener("click", () => {
        const value = btn.getAttribute(attr);
        const { keyMode, octaveMode } = { ...getSelectedMelodyVariant(), ...apply(value) };
        state.setMelodyConfig(state.settings.melodyRange, keyMode, octaveMode);
        openCategoryPage(categoryKey, { sectionId, skipHistoryPush: true });
        container.querySelector(`[${attr}="${value}"]`)?.focus({ preventScroll: true });
      });
    });
  };
  bindRow("data-melody-key-mode", keyMode => ({ keyMode }));
  bindRow("data-melody-octave-mode", octaveMode => ({ octaveMode }));
}

/** Zeile „Auch geübt: …“ an einer Melodie-Stufe, leer ohne Fortschritt in einer anderen Variante */
function renderMelodyVariantNote(btn) {
  const { launchMelody: range, melodyKey, melodyOctave, melodyStyle } = btn?.dataset || {};
  if (!range) return "";
  const tonality = MELODY_RANGE_CONFIG[range]?.tonality || "major";
  const chips = getMelodyVariants()
    .filter(v => v.keyMode !== melodyKey || v.octaveMode !== melodyOctave)
    .map(v => ({ ...v, status: getPracticeNodeStatus(`melody:${range}:${v.keyMode}:${v.octaveMode}:${melodyStyle}`) }))
    .filter(v => v.status)
    .map(({ keyMode, octaveMode, status }) => {
      const label = `${getMelodyKeyModeLabel(keyMode, tonality)}, ${getMelodyOctaveModeLabel(octaveMode)}`;
      return status === "mastered"
        ? `<span class="node-variant-chip is-mastered">${NODE_MASTERED_CHECK_SVG}${escapeHtml(label)}<span class="visually-hidden"> (${escapeHtml(tr("Sitzt sicher", "Mastered"))})</span></span>`
        : `<span class="node-variant-chip">${escapeHtml(label)}</span>`;
    });
  if (!chips.length) return "";
  return `<span class="node-variant-note"><span class="visually-hidden">, </span>${escapeHtml(tr("Auch geübt:", "Also practiced:"))} ${chips.join(" ")}</span>`;
}

function renderMelodyCategoryPage(container, activeSection, categoryKey) {
  const levelsMeta = `${tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("melody").levels.length })} • ${tr("Dur & Moll", "Major & Minor")}`;
  const MELODY_TYPE_ITEMS = [
    {
      id: "steady",
      title: tr("Gleichmäßig (Basis)", "Steady (Basics)"),
      desc: tr("4–8 gleichlange halbe Noten – voller Fokus auf Tonhöhen & Solfège-Stufen", "4–8 steady half notes — full focus on pitch & Solfège degrees"),
      meta: levelsMeta,
      isBeginner: true
    },
    {
      id: "rhythmic",
      title: tr("Rhythmische Melodie", "Rhythmic Melody"),
      desc: tr("4–12 Töne in echten Phrasen (4/4, 3/4 & 6/8) – der Rhythmus ist sichtbar vorgegeben", "4–12 notes in musical phrases (4/4, 3/4 & 6/8) — rhythm is shown as a guide"),
      meta: levelsMeta,
      isBeginner: true
    },
    {
      id: "dictation",
      title: tr("Kombi-Diktat", "Full Dictation"),
      desc: tr("Tonhöhe UND Notenlänge (♪, ♩, ♩., 𝅗𝅥) gemeinsam nach Gehör heraushören", "Identify both pitch AND note duration (♪, ♩, ♩., 𝅗𝅥) together by ear")
        .replace("(♪, ♩, ♩., 𝅗𝅥)", '<span class="nowrap-group">(♪, ♩, ♩., 𝅗𝅥)</span>'),
      meta: levelsMeta,
      isBeginner: false
    },
    ...MELODY_LISTENING_MODES.map(id => ({
      id, title: getLocalizedMixModeLabel(id), desc: phraseHint(id),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec(id).levels.length })
    })),
    auralSection("aural-features"),
    auralSection("sing-voice"),
    {
      id: "voice-listening",
      title: getLocalizedMixModeLabel("voice-listening"),
      desc: tr(
        "Zwei- und dreistimmige Sätze hören und die angesagte Ober-, Unter- oder Mittelstimme aus drei Notenbeispielen auswählen.",
        "Listen to two- and three-part textures and pick the announced upper, lower, or middle voice from three notated choices."
      ),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("voice-listening").levels.length }),
      isBeginner: false
    },
    {
      id: "jazz-phrases",
      title: getLocalizedMixModeLabel("jazz-phrases"),
      desc: jazzPhrasesHint(),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("jazz-phrases").levels.length }),
      isBeginner: false
    },
    {
      id: "sing-melody",
      title: getSingMatchModeTitle("sing-melody"),
      desc: tr(
        "Lauscher spielt 3 bis 5 langsame Töne vor, du singst die Melodie nach – mit Rückmeldung pro Ton über das Mikrofon.",
        "Lauscher plays 3 to 5 slow notes, you sing the melody back — with note-by-note microphone feedback."
      ),
      meta: tr("5 Stufen • mit Mikrofon", "5 Levels • with microphone"),
      isBeginner: false
    }
  ];

  const getMelodyRangeDesc = (range, style) => {
    if (MELODY_RANGE_CONFIG[range]?.longPhrase) {
      return style === "steady"
        ? tr("6 oder 8 Halbe mit Dreiklangssprüngen", "6 or 8 half notes with triad leaps")
        : tr("6–12 Töne mit Dreiklangssprüngen in 2–4 Takten (3/4, 4/4 oder 6/8)", "6–12 notes with triad leaps across 2–4 bars (3/4, 4/4 or 6/8)");
    }
    if (range === "harmonic-minor") return `<span dir="ltr">${getHarmonicMinorSolfegeRow()} · ${getSolfegeSyllableName("Do", "minor")}</span>`;
    if (style === "steady") {
      if (range === "do-fa") return tr("4 halbe Noten aus Do, Re, Mi und Fa – ideal für den Einstieg", "4 half notes from Do, Re, Mi, and Fa — ideal for getting started");
      if (range === "sol-do") return tr("4 halbe Noten im oberen Spannungsraum (Sol, La, Ti, Do)", "4 half notes in the upper tetrachord (Sol, La, Ti, Do)");
      return tr("4 halbe Noten über alle sieben Solfège-Stufen (Do bis Do)", "4 half notes across all seven Solfège degrees (Do to Do)");
    }
    if (style === "dictation") {
      if (range === "do-fa") return tr("4–5 Töne (Do–Fa): Erkenne Tonstufe UND Notenlänge (♪, ♩, ♩., 𝅗𝅥)", "4–5 notes (Do–Fa): identify pitch AND note duration (♪, ♩, ♩., 𝅗𝅥)")
        .replace("(♪, ♩, ♩., 𝅗𝅥)", '<span class="nowrap-group">(♪, ♩, ♩., 𝅗𝅥)</span>');
      if (range === "sol-do") return tr("4–6 Töne (Sol–Do): Rhythmus und Tonhöhe gemeinsam im Puls erfassen", "4–6 notes (Sol–Do): capture rhythm and pitch together in pulse");
      return tr("4–6 Töne über die ganze Tonart – vollständiges Melodiediktat", "4–6 notes across the full scale — complete melody dictation");
    }
    if (range === "do-fa") return tr("Musikalische 4–5-Ton-Phrasen aus Do, Re, Mi und Fa (4/4 & 3/4)", "Musical 4–5 note phrases from Do, Re, Mi, and Fa (4/4 & 3/4)");
    if (range === "sol-do") return tr("Rhythmische 4–6-Ton-Phrasen im oberen Raum (Sol, La, Ti, Do)", "Rhythmic 4–6 note phrases in the upper tetrachord (Sol, La, Ti, Do)");
    return tr("Ausdrucksstarke 4–6-Ton-Melodien über alle Stufen (Do bis Do)", "Expressive 4–6 note melodies across all scale degrees (Do to Do)");
  };

  const MELODY_SECTIONS = [
    { range: "do-fa",  title: tr("Stufe 1: Do – Fa", "Level 1: Do – Fa") },
    { range: "sol-do", title: tr("Stufe 2: Sol – Do", "Level 2: Sol – Do") },
    { range: "full",   title: tr("Stufe 3: Ganze Tonart", "Level 3: Full Key") },
    { range: "harmonic-minor", title: `${formatLevelName(4)} · ${tr("Harmonisch Moll", "Harmonic Minor")}` },
    ...["long-major", "long-minor"].map((range, i) => ({
      range, title: `${formatLevelName(5 + i)} · ${getLocalizedMelodyRange(range).label}`
    }))
  ];

  const selectedMelType = activeSection ? MELODY_TYPE_ITEMS.find(t => t.id === activeSection) : null;
  if (!selectedMelType) {
    state.activeCategorySection = null;
    renderCategoryTypeMenu(container, categoryKey, MELODY_TYPE_ITEMS);
  } else {
    if (isPhraseListeningMode(activeSection)) {
      state.activeCategorySectionTitle = selectedMelType.title;
      renderPhraseLevels(container, activeSection);
      return;
    }
    if (activeSection === "aural-features" || activeSection === "sing-voice") return renderAuralLevels(container, activeSection);
    if (selectedMelType.id === "voice-listening") {
      state.activeCategorySectionTitle = selectedMelType.title;
      renderVoiceListeningCategoryLevels(container, selectedMelType.title, selectedMelType.desc);
      return;
    }
    if (selectedMelType.id === "jazz-phrases") {
      state.activeCategorySectionTitle = selectedMelType.title;
      renderJazzPhraseCategoryLevels(container, selectedMelType.title, selectedMelType.desc);
      return;
    }
    if (selectedMelType.id === "sing-melody") {
      state.activeCategorySectionTitle = selectedMelType.title;
      const singMelodyLevels = getExerciseModeSpec("sing-melody").levels;
      container.innerHTML = `
        <div class="subpage-section">
          <h3 class="subpage-section-title">${escapeHtml(selectedMelType.title)}</h3>
          <p class="subpage-section-desc">${escapeHtml(selectedMelType.desc)}</p>
          <div class="subpage-nodes-grid">
            ${singMelodyLevels.map(lvl => `
              <button class="subpage-node-btn" data-launch-sing-melody="${lvl}">
                <div class="node-circle"></div>
                <span class="node-title">${escapeHtml(`${formatLevelName(lvl)} · ${getSingMelodyLevelLabel(lvl)}`)}</span>
                <span class="node-sub">${escapeHtml(getSingMelodyLevelDesc(lvl))}</span>
              </button>
            `).join("")}
          </div>
        </div>
      `;
      container.querySelectorAll("[data-launch-sing-melody]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.setMode("sing-melody");
          state.setSingMatchLevel("sing-melody", btn.dataset.launchSingMelody);
          state.exerciseReturnView = "category";
          switchView("exercise");
        });
      });
      return;
    }
    state.settings.melodyStyle = selectedMelType.id;
    state.activeCategorySectionTitle = selectedMelType.title;
    const variant = getSelectedMelodyVariant();
    container.innerHTML = `
      ${renderMelodyVariantToolbar(variant)}
      <div class="subpage-section">
        <h3 class="subpage-section-title">${escapeHtml(selectedMelType.title)}</h3>
        <p class="subpage-section-desc">${selectedMelType.desc}</p>
        <div class="subpage-nodes-grid">
          ${MELODY_SECTIONS.map(sec => `
            <button class="subpage-node-btn"
              data-launch-melody="${sec.range}"
              data-melody-key="${variant.keyMode}"
              data-melody-octave="${variant.octaveMode}"
              data-melody-style="${selectedMelType.id}">
              <div class="node-circle"></div>
              <span class="node-title">${sec.title}</span>
              <span class="node-sub">${getMelodyRangeDesc(sec.range, selectedMelType.id)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
    bindMelodyVariantToolbar(container, categoryKey, activeSection);

    container.querySelectorAll("[data-launch-melody]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setMode("melody");
        state.setMelodyConfig(
          btn.dataset.launchMelody,
          btn.dataset.melodyKey,
          btn.dataset.melodyOctave,
          selectedMelType.id
        );
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
  }

}

function renderSolfegeCategoryPage(container, activeSection, categoryKey) {
  // Eigene Tonart (17) hat einen separaten Menüeintrag.
  const levelsMeta = `${tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("solfege").levels.length - 1 })} • ${tr("Dur & Moll", "Major & Minor")}`;
  const SOLFEGE_TYPE_ITEMS = [
    {
      id: "major",
      title: tr("Tonstufen hören", "Hear Scale Degrees"),
      headerTitle: tr("Solfège • Dur", "Solfège • Major"),
      desc: tr("Höre die Dur-Kadenz (I–vi–IV–V) und erkenne die gespielte Tonstufe auf der Klaviatur", "Hear the major cadence (I–vi–IV–V) and identify the target scale degree on the keyboard"),
      menuDesc: tr("Eine Kadenz stellt die Tonart ein – erkenne die Stufe, die danach erklingt. In Dur oder Moll.", "A cadence sets the key – identify the degree that follows. In major or minor."),
      meta: levelsMeta,
      isBeginner: true
    },
    {
      id: "minor",
      title: tr("Tonstufen hören", "Hear Scale Degrees"),
      headerTitle: tr("Solfège • Moll", "Solfège • Minor"),
      desc: tr("Höre die Moll-Kadenz (i–VI–iv–V) und erkenne die gespielte Tonstufe in Natürlich Moll", "Hear the minor cadence (i–VI–iv–V) and identify the target degree in Natural Minor"),
      menuDesc: tr("Eine Kadenz stellt die Tonart ein – erkenne die Stufe, die danach erklingt. In Dur oder Moll.", "A cadence sets the key – identify the degree that follows. In major or minor."),
      meta: levelsMeta,
      isBeginner: true
    },
    {
      id: "custom",
      title: tr("Eigene Tonart (Dur & Moll)", "Custom Key (Major & Minor)"),
      titleHtml: formatStackedParenTitle(tr("Eigene Tonart (Dur & Moll)", "Custom Key (Major & Minor)")),
      desc: tr("Wähle beliebige Dur- oder Moll-Tonart, Tonraum & Oktavlage frei – auch direkt in der Übung jederzeit anpassbar", "Choose any major or minor key, scale half & octave register freely — also adjustable anytime inside the exercise"),
      meta: tr("Frei wählbar • Dur & Moll", "Custom • Major & Minor"),
      isBeginner: false
    },
    {
      id: "sing-degree",
      title: getSingMatchModeTitle("sing-degree"),
      desc: tr(
        "Eine Kadenz stellt die Tonart ein, dann singst du die angezeigte Stufe – Lauscher hört über das Mikrofon zu.",
        "A cadence sets the key, then you sing the degree shown — Lauscher listens through the microphone."
      ),
      meta: tr("6 Stufen • mit Mikrofon", "6 Levels • with microphone"),
      isBeginner: false
    }
  ];

  const bindSolfegeLaunchButtons = (root) => {
    root.querySelectorAll("[data-launch-solfege]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setMode("solfege");
        state.setSolfegeDifficulty(btn.dataset.launchSolfege);
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
  };

  const selectedSolfType = activeSection ? SOLFEGE_TYPE_ITEMS.find(t => t.id === activeSection) : null;
  if (!selectedSolfType) {
    state.activeCategorySection = null;
    // Dur und Moll teilen sich einen Eintrag; die Segment-Leiste auf der Stufen-Seite wechselt
    const hearId = pickCategoryTonalitySectionId(categoryKey, t => t);
    const menuItems = SOLFEGE_TYPE_ITEMS
      .filter(item => item.id !== (hearId === "major" ? "minor" : "major"))
      .map(item => (item.menuDesc ? { ...item, desc: item.menuDesc } : item));
    renderCategoryTypeMenu(container, categoryKey, menuItems);
  } else if (selectedSolfType.id === "sing-degree") {
    state.activeCategorySectionTitle = selectedSolfType.title;
    const singDegreeCards = [
      { lvl: 1, title: tr("Stufe 1: Dreiklang", "Level 1: Triad") },
      { lvl: 2, title: tr("Stufe 2: Untere Hälfte", "Level 2: Lower Half") },
      { lvl: 3, title: tr("Stufe 3: Obere Hälfte", "Level 3: Upper Half") },
      { lvl: 4, title: tr("Stufe 4: Dur-Tonleiter", "Level 4: Major Scale") },
      { lvl: 5, title: tr("Stufe 5: Moll-Tonleiter", "Level 5: Minor Scale") },
      { lvl: 6, title: `${formatLevelName(6)} · ${tr("Harmonisch Moll", "Harmonic Minor")}` }
    ];
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${escapeHtml(selectedSolfType.title)}</h3>
        <p class="subpage-section-desc">${selectedSolfType.desc}</p>
        <div class="subpage-nodes-grid">
          ${singDegreeCards.map(card => `
            <button class="subpage-node-btn" data-launch-sing-degree="${card.lvl}">
              <div class="node-circle"></div>
              <span class="node-title">${card.title}</span>
              <span class="node-sub">${escapeHtml(card.lvl === 6 ? getHarmonicMinorSolfegeRow() : getSingDegreeLevelLabel(card.lvl))}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
    container.querySelectorAll("[data-launch-sing-degree]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setMode("sing-degree");
        state.setSingMatchLevel("sing-degree", btn.dataset.launchSingDegree);
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
  } else if (selectedSolfType.id === "major") {
    _categoryTonalityPref.solfege = "major";
    state.activeCategorySectionTitle = selectedSolfType.headerTitle;
    container.innerHTML = `
      ${renderCategoryTonalitySegment(categoryKey, "major", t => t)}
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Solfège • Dur", "Solfège • Major")}</h3>
        <p class="subpage-section-desc">${tr("Höre die Dur-Kadenz (I–vi–IV–V) und erkenne die gespielte Tonstufe auf der Klaviatur", "Hear the major cadence (I–vi–IV–V) and identify the target scale degree on the keyboard")}</p>
        <div class="subpage-nodes-grid">
          <button class="subpage-node-btn" data-launch-solfege="1">
            <div class="node-circle circle-sage node-circle-compact">${getSolfegeRangeName("do-fa")}</div>
            <span class="node-title">${tr("Stufe 1: Do–Fa (C-Dur)", "Level 1: Do–Fa (C Major)")}</span>
            <span class="node-sub">${tr("Untere Hälfte (4 Töne), feste Tonart C-Dur", "Lower half (4 notes), fixed key C Major")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="2">
            <div class="node-circle circle-sage node-circle-compact">${getSolfegeRangeName("sol-do")}</div>
            <span class="node-title">${tr("Stufe 2: Sol–Do (C-Dur)", "Level 2: Sol–Do (C Major)")}</span>
            <span class="node-sub">${tr("Obere Hälfte (4 Töne), feste Tonart C-Dur", "Upper half (4 notes), fixed key C Major")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="3">
            <div class="node-circle circle-sage">C • 1</div>
            <span class="node-title">${tr("Stufe 3: C-Dur (1 Oktave)", "Level 3: C Major (1 Octave)")}</span>
            <span class="node-sub">${tr("Ganze Tonleiter, mittlere Höhe, feste Tonart C-Dur", "Full scale, middle register, fixed key C Major")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="4">
            <div class="node-circle circle-sage">? • 1</div>
            <span class="node-title">${tr("Stufe 4: Zufällige Tonart (1 Okt.)", "Level 4: Random Key (1 Oct.)")}</span>
            <span class="node-sub">${tr("Nicht C-Dur, fest für diese Sitzung", "Non-C key, fixed for this session")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="5">
            <div class="node-circle circle-peach">C • ∞</div>
            <span class="node-title">${tr("Stufe 5: C-Dur (Mehrere Oktaven)", "Level 5: C Major (Multi-Octave)")}</span>
            <span class="node-sub">${tr("Feste Tonart C-Dur, wechselnde Oktaven", "Fixed key C Major, shifting octaves")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="6">
            <div class="node-circle circle-peach">? • ∞</div>
            <span class="node-title">${tr("Stufe 6: Zufällige Tonart (Mehrere Okt.)", "Level 6: Random Key (Multi-Oct.)")}</span>
            <span class="node-sub">${tr("Nicht C-Dur (fest), wechselnde Oktaven", "Non-C key (fixed), shifting octaves")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="7">
            <div class="node-circle circle-lilac">${REFRESH_ICON_SVG} • 1</div>
            <span class="node-title">${tr("Stufe 7: Tonartwechsel (1 Oktave)", "Level 7: Key Changes (1 Octave)")}</span>
            <span class="node-sub">${tr("Neue Tonart nach jeder Antwort, 1 Okt.", "New key after every answer, 1 oct.")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="8">
            <div class="node-circle circle-lilac">${REFRESH_ICON_SVG} • ∞</div>
            <span class="node-title">${tr("Stufe 8: Tonartwechsel (Mehrere Okt.)", "Level 8: Key Changes (Multi-Oct.)")}</span>
            <span class="node-sub">${tr("Neue Tonart & Oktave nach jeder Antwort", "New key & octave after every answer")}</span>
          </button>
        </div>
      </div>
    `;
    bindSolfegeLaunchButtons(container);
    bindCategoryTonalitySegment(container, categoryKey);
  } else if (selectedSolfType.id === "minor") {
    _categoryTonalityPref.solfege = "minor";
    state.activeCategorySectionTitle = selectedSolfType.headerTitle;
    container.innerHTML = `
      ${renderCategoryTonalitySegment(categoryKey, "minor", t => t)}
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Solfège • Moll", "Solfège • Minor")}</h3>
        <p class="subpage-section-desc">${tr("Höre die Moll-Kadenz (i–VI–iv–V) und erkenne die gespielte Tonstufe in Natürlich Moll", "Hear the minor cadence (i–VI–iv–V) and identify the target degree in Natural Minor")}</p>
        <div class="subpage-nodes-grid">
          <button class="subpage-node-btn" data-launch-solfege="9">
            <div class="node-circle circle-lilac node-circle-compact">${getSolfegeRangeName("do-fa", "minor")}</div>
            <span class="node-title">${tr("Moll 1: Do–Fa (c-Moll)", "Minor 1: Do–Fa (C Minor)")}</span>
            <span class="node-sub">${tr("Untere Hälfte (Do, Re, Me, Fa), feste Tonart c-Moll", "Lower half (Do, Re, Me, Fa), fixed key C Minor")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="10">
            <div class="node-circle circle-lilac node-circle-compact">${getSolfegeRangeName("sol-do", "minor")}</div>
            <span class="node-title">${tr("Moll 2: Sol–Do (c-Moll)", "Minor 2: Sol–Do (C Minor)")}</span>
            <span class="node-sub">${tr("Obere Hälfte (Sol, Le, Te, Do), feste Tonart c-Moll", "Upper half (Sol, Le, Te, Do), fixed key C Minor")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="11">
            <div class="node-circle circle-lilac">c • 1</div>
            <span class="node-title">${tr("Moll 3: c-Moll (1 Oktave)", "Minor 3: C Minor (1 Octave)")}</span>
            <span class="node-sub">${tr("Ganze Moll-Tonleiter, mittlere Höhe, feste Tonart c-Moll", "Full minor scale, middle register, fixed key C Minor")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="12">
            <div class="node-circle circle-lilac">? • 1</div>
            <span class="node-title">${tr("Moll 4: Zufällige Tonart (1 Okt.)", "Minor 4: Random Key (1 Oct.)")}</span>
            <span class="node-sub">${tr("Nicht c-Moll, fest für diese Sitzung", "Non-C minor key, fixed for this session")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="13">
            <div class="node-circle circle-peach">c • ∞</div>
            <span class="node-title">${tr("Moll 5: c-Moll (Mehrere Oktaven)", "Minor 5: C Minor (Multi-Octave)")}</span>
            <span class="node-sub">${tr("Feste Tonart c-Moll, wechselnde Oktaven", "Fixed key C Minor, shifting octaves")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="14">
            <div class="node-circle circle-peach">? • ∞</div>
            <span class="node-title">${tr("Moll 6: Zufällige Tonart (Mehrere Okt.)", "Minor 6: Random Key (Multi-Oct.)")}</span>
            <span class="node-sub">${tr("Nicht c-Moll (fest), wechselnde Oktaven", "Non-C minor key (fixed), shifting octaves")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="15">
            <div class="node-circle circle-sage">${REFRESH_ICON_SVG} • 1</div>
            <span class="node-title">${tr("Moll 7: Tonartwechsel (1 Oktave)", "Minor 7: Key Changes (1 Octave)")}</span>
            <span class="node-sub">${tr("Neue Moll-Tonart nach jeder Antwort, 1 Okt.", "New minor key after every answer, 1 oct.")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="16">
            <div class="node-circle circle-sage">${REFRESH_ICON_SVG} • ∞</div>
            <span class="node-title">${tr("Moll 8: Tonartwechsel (Mehrere Okt.)", "Minor 8: Key Changes (Multi-Oct.)")}</span>
            <span class="node-sub">${tr("Neue Moll-Tonart & Oktave nach jeder Antwort", "New minor key & octave after every answer")}</span>
          </button>
        </div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Harmonisch Moll", "Harmonic Minor")}</h3>
        <div class="subpage-nodes-grid">
          <button class="subpage-node-btn" data-launch-solfege="18">
            <div class="node-circle circle-lilac">c • 1</div>
            <span class="node-title">${tr("c-Moll, 1 Oktave", "C Minor, 1 Octave")}</span>
            <span class="node-sub" dir="ltr">${getHarmonicMinorSolfegeRow()}</span>
          </button>
        </div>
      </div>
    `;
    bindSolfegeLaunchButtons(container);
    bindCategoryTonalitySegment(container, categoryKey);
  } else {
    state.activeCategorySectionTitle = selectedSolfType.title;
    const renderSolfegeCustomSection = () => {
      const curTonality = state.settings.solfegeCustomTonality === "minor" ? "minor" : "major";
      const curKey = String(state.settings.solfegeCustomKey || "C");
      const curRange = ["do-fa", "sol-do", "full"].includes(state.settings.solfegeCustomRange)
        ? state.settings.solfegeCustomRange
        : "full";
      const curOct = state.settings.solfegeCustomOctave === "multi" ? "multi" : "single";
      const keyOrder = ["random", "C", "G", "D", "A", "E", "B", "F#", "Db", "Ab", "Eb", "Bb", "F"];
      const rangeDefs = [
        { id: "do-fa",  label: adaptSolfegeRangeText(tr("Do–Fa (Untere Hälfte)", "Do–Fa (Lower Half)"), curTonality) },
        { id: "sol-do", label: adaptSolfegeRangeText(tr("Sol–Do (Obere Hälfte)", "Sol–Do (Upper Half)"), curTonality) },
        { id: "full",   label: adaptSolfegeRangeText(tr("Ganze Tonart (Do–Do)", "Full Scale (Do–Do)"), curTonality) }
      ];
      const summaryKey = curKey === "random"
        ? `${tr("Zufall", "Random")} (${curTonality === "minor" ? tr("Moll", "Minor") : tr("Dur", "Major")})`
        : getKeyDisplayName(curKey, curTonality);
      const summaryRange = getSolfegeRangeName(curRange, curTonality);
      const summaryOct = curOct === "multi" ? tr("Mehrere Okt.", "Multi-Oct.") : tr("1 Oktave", "1 Octave");

      container.innerHTML = `
        <div class="subpage-section">
          <h3 class="subpage-section-title">${tr("Eigene Tonart (Dur & Moll)", "Custom Key (Major & Minor)")}</h3>
          <p class="subpage-section-desc">${tr("Wähle beliebige Dur- oder Moll-Tonart, Tonraum & Oktavlage frei – auch direkt in der Übung jederzeit anpassbar", "Choose any major or minor key, scale half & octave register freely — also adjustable anytime inside the exercise")}</p>
          <div class="notation-key-toolbar">
            <div class="notation-key-quick-group">
              <span class="notation-key-quick-label">${tr("1. Tongeschlecht:", "1. Tonality:")}</span>
              <div class="notation-key-quick-row">
                <button type="button" class="k-filter-pill${curTonality === "major" ? " active" : ""}" aria-pressed="${curTonality === "major"}" data-solf-custom-tonality="major">${tr("Dur", "Major")}</button>
                <button type="button" class="k-filter-pill${curTonality === "minor" ? " active" : ""}" aria-pressed="${curTonality === "minor"}" data-solf-custom-tonality="minor">${tr("Moll", "Minor")}</button>
              </div>
            </div>
            <div class="notation-key-quick-group">
              <span class="notation-key-quick-label">${tr("2. Tonart:", "2. Key:")}</span>
              <div class="notation-key-quick-row">
                ${keyOrder.map(k => {
                  const lbl = k === "random" ? tr("Zufall", "Random") : getKeyDisplayName(k, curTonality);
                  return `<button type="button" class="k-filter-pill${k === curKey ? " active" : ""}" aria-pressed="${k === curKey}" data-solf-custom-key="${k}">${escapeHtml(lbl)}</button>`;
                }).join("")}
              </div>
            </div>
            <div class="notation-key-quick-group">
              <span class="notation-key-quick-label">${tr("3. Tonraum:", "3. Scale Range:")}</span>
              <div class="notation-key-quick-row solfege-range-row">
                ${rangeDefs.map(r => `
                  <button type="button" class="k-filter-pill${r.id === curRange ? " active" : ""}" aria-pressed="${r.id === curRange}" data-solf-custom-range="${r.id}">${escapeHtml(r.label)}</button>
                `).join("")}
              </div>
            </div>
            <div class="notation-key-quick-group">
              <span class="notation-key-quick-label">${tr("4. Oktavlage:", "4. Octave Register:")}</span>
              <div class="notation-key-quick-row">
                <button type="button" class="k-filter-pill${curOct === "single" ? " active" : ""}" aria-pressed="${curOct === "single"}" data-solf-custom-oct="single">${tr("1 Oktave", "1 Octave")}</button>
                <button type="button" class="k-filter-pill${curOct === "multi" ? " active" : ""}" aria-pressed="${curOct === "multi"}" data-solf-custom-oct="multi">${tr("Mehrere Oktaven", "Multi-Octave")}</button>
              </div>
            </div>
          </div>

          <div class="subpage-nodes-grid" style="margin-top: 0.7rem;">
            <button class="subpage-node-btn" data-launch-solfege="17">
              <div class="node-circle circle-peach node-circle-compact">${tr("Frei", "Free")}</div>
              <span class="node-title">${tr("Solfège mit eigener Tonart starten", "Start Custom Key Solfège")}</span>
              <span class="node-sub">${escapeHtml(`${summaryKey} • ${summaryRange} • ${summaryOct}`)}</span>
            </button>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-solf-custom-tonality]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.settings.solfegeCustomTonality = btn.dataset.solfCustomTonality === "minor" ? "minor" : "major";
          renderSolfegeCustomSection();
        });
      });
      container.querySelectorAll("[data-solf-custom-key]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.settings.solfegeCustomKey = btn.dataset.solfCustomKey;
          renderSolfegeCustomSection();
        });
      });
      container.querySelectorAll("[data-solf-custom-range]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.settings.solfegeCustomRange = btn.dataset.solfCustomRange;
          renderSolfegeCustomSection();
        });
      });
      container.querySelectorAll("[data-solf-custom-oct]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.settings.solfegeCustomOctave = btn.dataset.solfCustomOct === "multi" ? "multi" : "single";
          renderSolfegeCustomSection();
        });
      });
      bindSolfegeLaunchButtons(container);
      markBeginnerExerciseNodes(container);
    };
    renderSolfegeCustomSection();
  }

}

function renderRhythmCategoryPage(container, activeSection, categoryKey) {
  const RHYTHM_SECTIONS = [
    {
      id: "rhythm-meter",
      title: tr("Taktart &amp; Metrum erkennen", "Time Signature &amp; Meter"),
      plainTitle: tr("Taktart & Metrum erkennen", "Time Signature & Meter"),
      desc: tr("Höre zwei Takte Percussion und erkenne den Grundschlag sowie die Takt-Betonung", "Hear two bars of percussion and identify the pulse and barline accent"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 3 }),
      isBeginner: true,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-meter" data-rhythm-lvl="1">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 1: Basis", "Level 1: Basics")}</span>
          <span class="node-sub">${tr("4/4-Takt vs. 3/4-Walzer", "4/4 Common Time vs. 3/4 Waltz")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-meter" data-rhythm-lvl="2">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 2: Unterteilung", "Level 2: Subdivisions")}</span>
          <span class="node-sub">${tr("2/4, 3/4, 4/4 &amp; 6/8-Wiegetakt", "2/4, 3/4, 4/4 &amp; compound 6/8")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-meter" data-rhythm-lvl="3">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 3: Ungerade Takte", "Level 3: Odd Meters")}</span>
          <span class="node-sub">${tr("Inklusive 5/4 (3+2) &amp; 7/8", "Including 5/4 (3+2) &amp; 7/8")}</span>
        </button>
      `
    },
    {
      id: "rhythm-dictation",
      title: tr("Rhythmus-Diktat", "Rhythm Dictation"),
      plainTitle: tr("Rhythmus-Diktat", "Rhythm Dictation"),
      desc: tr("Wähle erst einzelne Schläge, ab Stufe 5 ganze Takte nach Gehör.", "Identify individual beats by ear, then whole bars from level 5."),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("rhythm-dictation").levels.length }),
      isBeginner: true,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-dictation" data-rhythm-lvl="1">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 1: Puls &amp; Pausen", "Level 1: Pulse &amp; Rests")}</span>
          <span class="node-sub">${tr("Viertel, Achtelpaar &amp; Pause", "Quarters, eighth-note pairs &amp; rests")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-dictation" data-rhythm-lvl="2">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 2: Offbeat &amp; Triolen", "Level 2: Offbeats &amp; Triplets")}</span>
          <span class="node-sub">${tr("+ „und“-Offbeat &amp; Achteltriole", "+ “and” offbeats &amp; eighth triplets")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-dictation" data-rhythm-lvl="3">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 3: Sechzehntel", "Level 3: Sixteenth Notes")}</span>
          <span class="node-sub">${tr("Vierer-, Achtel- &amp; 16tel-Kombis", "Four-16ths, 8th &amp; 16th combinations")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-dictation" data-rhythm-lvl="4">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 4: Punkt. &amp; Synkopen", "Level 4: Dotted &amp; Syncopation")}</span>
          <span class="node-sub">${tr("Punktierte Achtel &amp; 16tel-Synkopen", "Dotted eighths &amp; 16th syncopations")}</span>
        </button>
        ${Object.keys(RHYTHM_BAR_LEVELS).map(level => `
          <button class="subpage-node-btn" data-launch-rhythm="rhythm-dictation" data-rhythm-lvl="${level}">
            <div class="node-circle"></div>
            <span class="node-title">${formatLevelName(level)} · ${getRhythmBarLevelLabel(level)}</span>
            <span class="node-sub">${getRhythmBarPrompt()}</span>
          </button>
        `).join("")}
      `
    },
    auralSection("aural-pulse"),
    {
      id: "rhythm-tap",
      title: tr("Rhythmus nachklopfen (Tap-Pad)", "Rhythm Tap-Back (Tap Pad)"),
      plainTitle: tr("Rhythmus nachklopfen (Tap-Pad)", "Rhythm Tap-Back (Tap Pad)"),
      desc: tr("1 Takt Vorzähler, 1 Takt Vorgabe – dann klopfst du den Rhythmus direkt auf dem Pad nach", "1 bar count-in, 1 bar prompt — then tap the rhythm back directly on the pad"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: true,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-tap" data-rhythm-lvl="1">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 1: Puls-Anker", "Level 1: Pulse Anchor")}</span>
          <span class="node-sub">${tr("Viertel &amp; Pausen im 4/4-Takt", "Quarter notes &amp; rests in 4/4 time")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-tap" data-rhythm-lvl="2">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 2: Achtel &amp; 3/4", "Level 2: Eighths &amp; 3/4")}</span>
          <span class="node-sub">${tr("Achtelpaare im 4/4 &amp; 3/4-Walzer", "Eighth pairs in 4/4 &amp; 3/4 waltz")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-tap" data-rhythm-lvl="3">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 3: Synkopen &amp; Triolen", "Level 3: Syncopation &amp; Triplets")}</span>
          <span class="node-sub">${tr("Präzises Timing mit Offbeats &amp; Triolen", "Tight timing with offbeats &amp; triplets")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-tap" data-rhythm-lvl="4">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 4: Blindflug", "Level 4: Blind Mode")}</span>
          <span class="node-sub">${tr("Klick verstummt während deiner Runde", "Metronome drops out during your turn")}</span>
        </button>
      `
    },
    {
      id: "rhythm-tap-read",
      title: tr("Rhythmus vom Blatt tappen", "Tap Rhythms from Notation"),
      plainTitle: tr("Rhythmus vom Blatt tappen", "Tap Rhythms from Notation"),
      desc: tr("Der Rhythmus steht im Notensystem – ohne Vorspielen. Nach 1 Takt Vorzähler tippst du ihn zum Metronom auf das Pad.", "The rhythm is written on the staff — no demo. After a 1-bar count-in, tap it on the pad along with the metronome."),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-tap" data-rhythm-read="1" data-rhythm-lvl="1">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 1: Viertel &amp; Pausen", "Level 1: Quarters &amp; Rests")}</span>
          <span class="node-sub">${tr("Vom Blatt im 4/4-Takt", "Sight-read in 4/4 time")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-tap" data-rhythm-read="1" data-rhythm-lvl="2">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 2: Achtel &amp; 3/4", "Level 2: Eighths &amp; 3/4")}</span>
          <span class="node-sub">${tr("Achtelpaare im 4/4 &amp; 3/4", "Eighth pairs in 4/4 &amp; 3/4")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-tap" data-rhythm-read="1" data-rhythm-lvl="3">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 3: Synkopen &amp; Triolen", "Level 3: Syncopation &amp; Triplets")}</span>
          <span class="node-sub">${tr("Offbeats &amp; Triolen lesen und tappen", "Read and tap offbeats &amp; triplets")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-tap" data-rhythm-read="1" data-rhythm-lvl="4">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 4: Ohne Metronom", "Level 4: No Metronome")}</span>
          <span class="node-sub">${tr("Nach dem Vorzähler hältst du das Tempo allein", "After the count-in you keep the tempo yourself")}</span>
        </button>
      `
    },
    {
      id: "rhythm-groove",
      title: tr("Groove, Akzente &amp; Mikro-Timing", "Groove, Accents &amp; Micro-Timing"),
      plainTitle: tr("Groove, Akzente & Mikro-Timing", "Groove, Accents & Micro-Timing"),
      desc: tr("Spüre Groove-Stile, Offbeat-Akzente und feinste Verschiebungen im Band-Kontext", "Feel groove styles, offbeat accents, and subtle timing shifts in a band context"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-groove" data-rhythm-lvl="1">
          <div class="node-circle circle-peach node-circle-compact">Groove</div>
          <span class="node-title">${tr("Stufe 1: Groove-Stile", "Level 1: Groove Styles")}</span>
          <span class="node-sub">${tr("Marsch, Backbeat, Swing &amp; 3 gegen 2", "March, Backbeat, Swing &amp; 3-against-2")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-groove" data-rhythm-lvl="2">
          <div class="node-circle circle-peach">1 + 2</div>
          <span class="node-title">${tr("Stufe 2: Offbeat-Spürsinn", "Level 2: Offbeat Radar")}</span>
          <span class="node-sub">${tr("Exakten Cowbell-Akzent lokalisieren", "Pinpoint the exact cowbell accent")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-groove" data-rhythm-lvl="3">
          <div class="node-circle circle-peach node-circle-stack"><span>±55</span><span class="node-stack-sub">ms</span></div>
          <span class="node-title">${tr("Stufe 3: Mikro-Timing", "Level 3: Micro-Timing")}</span>
          <span class="node-sub">${tr("Zu früh, exakt („Pocket“) oder zu spät?", "Ahead, in the pocket, or laid back?")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-groove" data-rhythm-lvl="4">
          <div class="node-circle circle-peach node-circle-stack"><span>±28</span><span class="node-stack-sub">ms</span></div>
          <span class="node-title">${tr("Stufe 4: Profi-Timing", "Level 4: Pro Timing")}</span>
          <span class="node-sub">${tr("Feinste Abweichungen sicher heraushören", "Hear the tiniest timing shifts cleanly")}</span>
        </button>
      `
    }
  ].map(item => ({ ...item, titleHtml: formatStackedParenTitle(item.title) }));

  const rhythmListenGroup = tr("Hören & Takt", "Listening & Meter", {
    fr: "Écoute & mesure", es: "Escucha y compás", it: "Ascolto e metro", nl: "Luisteren & Maat", da: "Lytning & takt", no: "Lytting & takt", pl: "Słuchanie i metrum", cs: "Poslech a takt",
    tr: "Dinleme ve ölçü", uk: "Слухання й такт", ur: "سننا اور تال", ar: "الاستماع والإيقاع", sv: "Lyssna och takt", el: "Ακρόαση και μέτρο", fi: "Kuuntelu ja tahti", pt: "Escuta e compasso", ja: "聴く・拍子", ko: "듣기와 박자", hu: "Hallgatás és ütem"
  });
  const rhythmTapGroup = tr("Aktiv klopfen", "Tap Along", {
    fr: "Frapper le rythme", es: "Marcar el ritmo", it: "Batti il ritmo", nl: "Actief meetikken", da: "Klap med", no: "Klapp med", pl: "Wystukiwanie", cs: "Aktivní ťukání",
    tr: "Ritim vurma", uk: "Відстукування", ur: "تالی / ٹیپ", ar: "النقر الإيقاعي", sv: "Tryck själv", el: "Χτύπα μαζί", fi: "Taputa mukana", pt: "Bater junto", ja: "叩いて返す", ko: "직접 치기", hu: "Kopogj te is"
  });
  if (activeSection === "aural-pulse") return renderAuralLevels(container, activeSection);
  const selectedRhythm = activeSection ? RHYTHM_SECTIONS.find(s => s.id === activeSection) : null;
  if (!selectedRhythm) {
    state.activeCategorySection = null;
    const listenIds = new Set(["rhythm-meter", "rhythm-dictation", "rhythm-groove"]);
    const groupedRhythm = [
      ...RHYTHM_SECTIONS.filter(s => listenIds.has(s.id)).map(s => ({ ...s, group: rhythmListenGroup })),
      ...RHYTHM_SECTIONS.filter(s => !listenIds.has(s.id)).map(s => ({ ...s, group: rhythmTapGroup }))
    ];
    renderCategoryTypeMenu(container, categoryKey, groupedRhythm);
  } else {
    state.activeCategorySectionTitle = selectedRhythm.plainTitle;
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${selectedRhythm.titleHtml || selectedRhythm.title}</h3>
        <p class="subpage-section-desc">${selectedRhythm.desc}</p>
        ${selectedRhythm.id === "rhythm-dictation" && !isExplorerModeEnabled() ? renderCategorySwitchCard({
          id: "rhythmGuidedDictation",
          title: tr("Geführtes Vorspielen", "Guided playback"),
          sub: tr("Ab Stufe 5 erst alles, dann Takt für Takt, dann wieder alles abspielen", "From level 5, play the whole phrase, then each bar, then the whole phrase again"),
          checked: Boolean(state.settings.rhythmDictationGuided),
          dataAttr: "data-guided-dictation"
        }) : ""}
        <div class="subpage-nodes-grid">${selectedRhythm.cardsHtml}</div>
      </div>
    `;

    bindCategorySwitchCard(container, "[data-guided-dictation]", next => {
      state.settings.rhythmDictationGuided = next;
      rememberPracticeProgress();
    });
    container.querySelectorAll("[data-launch-rhythm]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setRhythmLevel(btn.dataset.launchRhythm, btn.dataset.rhythmLvl, btn.dataset.rhythmRead === "1");
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
  }

}

function renderProductionCategoryPage(container, activeSection, categoryKey) {
  const safetyBannerHtml = `
    <div class="prod-safety-banner">
      <strong>${tr("Schone deine Ohren:", "Protect your ears:")}</strong> ${tr("Die App begrenzt die Lautstärke automatisch und blendet Töne sanft ein und aus. Stell dein Gerät trotzdem auf eine angenehme, nicht zu laute Stufe – am besten mit Kopfhörern.", "The app limits the volume automatically and fades sounds in and out gently. Still, keep your device at a comfortable, not-too-loud level – ideally with headphones.")}
    </div>
  `;
  const PROD_SECTIONS = [
    {
      id: "prod-tone",
      group: tr("Grundlagen", "Fundamentals"),
      title: tr("Frequenzen erkennen (Reinton / Sinus)", "Frequency Recognition (Sine Wave)"),
      plainTitle: tr("Frequenzen erkennen (Sinus)", "Frequency Recognition (Sine)"),
      desc: tr("Trainiere dein absolutes Frequenz-Gefühl vom Subbass (63 Hz) bis in die Air-Höhen (12 kHz)", "Train absolute frequency recall from sub-bass (63 Hz) up to the air band (12 kHz)"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 3 }),
      isBeginner: true,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-prod="prod-tone" data-prod-lvl="1">
          <div class="node-circle circle-sage node-circle-compact">5× Hz</div>
          <span class="node-title">${tr("Stufe 1: Basis", "Level 1: Basics")}</span>
          <span class="node-sub">125 Hz, 250 Hz, 1k, 2k, 4k</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-tone" data-prod-lvl="2">
          <div class="node-circle circle-sage node-circle-compact">${tr("8× Okt", "8× Oct")}</div>
          <span class="node-title">${tr("Stufe 2: Oktavbänder", "Level 2: Octave Bands")}</span>
          <span class="node-sub">${tr("63 Hz bis 8 kHz (Standard-EQ)", "63 Hz to 8 kHz (standard EQ)")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-tone" data-prod-lvl="3">
          <div class="node-circle circle-sage node-circle-compact">12× Hz</div>
          <span class="node-title">${tr("Stufe 3: Profi-Raster", "Level 3: Pro Grid")}</span>
          <span class="node-sub">${tr("12 Bänder inkl. 800 Hz, 1,6k &amp; 12k", "12 bands incl. 800 Hz, 1.6k &amp; 12k")}</span>
        </button>
      `
    },
    {
      id: "prod-eq-noise",
      group: tr("Grundlagen", "Fundamentals"),
      title: tr("EQ-Boost im Pink Noise (Fortgeschritten)", "EQ Boost in Pink Noise (Advanced)"),
      plainTitle: tr("EQ-Boost im Pink Noise", "EQ Boost in Pink Noise"),
      desc: tr("Erst erklingt neutrales Rauschen, dann hebt ein Equalizer genau eine Frequenz an", "First you hear neutral noise, then an equalizer boosts exactly one frequency"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 3 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-prod="prod-eq-noise" data-prod-lvl="1">
          <div class="node-circle circle-lilac node-circle-compact">+10 dB</div>
          <span class="node-title">${tr("Stufe 1: Breiter EQ", "Level 1: Wide EQ")}</span>
          <span class="node-sub">${tr("Q 1,6 • 6 zentrale Mix-Bänder", "Q 1.6 • 6 core mix bands")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-eq-noise" data-prod-lvl="2">
          <div class="node-circle circle-lilac node-circle-compact">${tr("+8,5 dB", "+8.5 dB")}</div>
          <span class="node-title">${tr("Stufe 2: Oktav-EQ", "Level 2: Octave EQ")}</span>
          <span class="node-sub">${tr("Q 2,6 • 8 Bänder (63 Hz – 8 kHz)", "Q 2.6 • 8 bands (63 Hz – 8 kHz)")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-eq-noise" data-prod-lvl="3">
          <div class="node-circle circle-lilac node-circle-compact">+7 dB</div>
          <span class="node-title">${tr("Stufe 3: Chirurgisch", "Level 3: Surgical")}</span>
          <span class="node-sub">${tr("Q 4,2 • 10 schmale Resonanzen", "Q 4.2 • 10 narrow resonances")}</span>
        </button>
      `
    },
    {
      id: "prod-soundstage",
      group: tr("Im Band-Mix", "In the Band Mix"),
      title: tr("Stereobild & Panorama", "Soundstage & Panorama"),
      plainTitle: tr("Stereobild & Panorama", "Soundstage & Panorama"),
      desc: tr("Orte einzelne Instrumente im nuancierten Panorama voller Studio-Mixes (am besten mit Kopfhörern)", "Pinpoint instruments across the nuanced stereo field of full studio mixes (best with headphones)"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: true,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-prod="prod-soundstage" data-prod-lvl="1">
          <div class="node-circle circle-peach node-circle-compact">5× L/R</div>
          <span class="node-title">${tr("Stufe 1: 5 Zonen", "Level 1: 5 Zones")}</span>
          <span class="node-sub">${tr("L 100 · L 50 · C · R 50 · R 100", "L 100 · L 50 · C · R 50 · R 100")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-soundstage" data-prod-lvl="2">
          <div class="node-circle circle-peach node-circle-compact">7× L/R</div>
          <span class="node-title">${tr("Stufe 2: 7 Nuancen", "Level 2: 7 Nuances")}</span>
          <span class="node-sub">${tr("L 100 · L 65 · L 30 · C · R 30 · R 65 · R 100", "L 100 · L 65 · L 30 · C · R 30 · R 65 · R 100")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-soundstage" data-prod-lvl="3">
          <div class="node-circle circle-peach node-circle-compact">±15%</div>
          <span class="node-title">${tr("Stufe 3: Stufenlos", "Level 3: Continuous")}</span>
          <span class="node-sub">${tr("Freier Stereo-Regler im vollen Mix", "Free stereo slider inside a full mix")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-soundstage" data-prod-lvl="4">
          <div class="node-circle circle-peach node-circle-compact">3× Mix</div>
          <span class="node-title">${tr("Stufe 4: Ganze Bühne", "Level 4: Full Stage")}</span>
          <span class="node-sub">${tr("3 Instrumente gleichzeitig einordnen", "Map 3 instruments simultaneously")}</span>
        </button>
      `
    },
    {
      id: "prod-eq-mix",
      group: tr("Im Band-Mix", "In the Band Mix"),
      title: tr("EQ im Band-Mix (Boost & Cut)", "EQ in Band Mix (Boost & Cut)"),
      plainTitle: tr("EQ im Band-Mix", "EQ in Band Mix"),
      desc: tr("Erkenne Anhebungen (+ Boost) und Absenkungen (− Cut) direkt in laufenden Band-Mixes mit Live-A/B-Vergleich", "Spot boosts (+ Boost) and cuts (− Cut) directly inside full band mixes with instant A/B comparison"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-prod="prod-eq-mix" data-prod-lvl="1">
          <div class="node-circle circle-lilac node-circle-compact">+8 dB</div>
          <span class="node-title">${tr("Stufe 1: Boost im Mix", "Level 1: Boost in Mix")}</span>
          <span class="node-sub">${tr("5 Hauptbänder • +8 dB Anhebung", "5 core bands • +8 dB boost")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-eq-mix" data-prod-lvl="2">
          <div class="node-circle circle-lilac node-circle-compact">±8 dB</div>
          <span class="node-title">${tr("Stufe 2: Boost oder Cut", "Level 2: Boost or Cut")}</span>
          <span class="node-sub">${tr("5 Hauptbänder • angehoben oder abgesenkt", "5 core bands • boosted or cut")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-eq-mix" data-prod-lvl="3">
          <div class="node-circle circle-lilac node-circle-compact">7× ±</div>
          <span class="node-title">${tr("Stufe 3: Fein im Mix", "Level 3: Fine in Mix")}</span>
          <span class="node-sub">${tr("7 Bänder (125 Hz – 8 kHz) • schmaleres Q", "7 bands (125 Hz – 8 kHz) • narrower Q")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-eq-mix" data-prod-lvl="4">
          <div class="node-circle circle-lilac node-circle-compact">Spur</div>
          <span class="node-title">${tr("Stufe 4: Einzelspur im Mix", "Level 4: Single Track in Mix")}</span>
          <span class="node-sub">${tr("EQ auf einem Instrument mitten in der Band", "EQ on one instrument inside the band")}</span>
        </button>
      `
    },
    {
      id: "prod-balance",
      group: tr("Im Band-Mix", "In the Band Mix"),
      title: tr("Lautstärke-Balance", "Volume Balance"),
      plainTitle: tr("Lautstärke-Balance", "Volume Balance"),
      desc: tr("Höre Pegelunterschiede in dB heraus und gleiche einzelne oder zwei Spuren live per Fader an die Referenz an", "Spot level shifts in dB and match one or two tracks live with faders against the reference"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-prod="prod-balance" data-prod-lvl="1">
          <div class="node-circle circle-sage node-circle-compact">±6 dB</div>
          <span class="node-title">${tr("Stufe 1: 5 Pegel-Zonen", "Level 1: 5 Level Zones")}</span>
          <span class="node-sub">${tr("−6 · −3 · 0 · +3 · +6 dB im Band-Mix", "−6 · −3 · 0 · +3 · +6 dB in band mix")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-balance" data-prod-lvl="2">
          <div class="node-circle circle-sage node-circle-compact">±1,5 dB</div>
          <span class="node-title">${tr("Stufe 2: 7 feine Stufen", "Level 2: 7 Fine Steps")}</span>
          <span class="node-sub">${tr("Feine Nuancen bis ±1,5 dB im A/B-Vergleich", "Fine nuances down to ±1.5 dB in A/B")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-balance" data-prod-lvl="3">
          <div class="node-circle circle-sage node-circle-compact">Fader</div>
          <span class="node-title">${tr("Stufe 3: Live-Fader", "Level 3: Live Fader")}</span>
          <span class="node-sub">${tr("1 Spur live auf Referenz abgleichen (±1,5 dB)", "Match 1 track live to reference (±1.5 dB)")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-balance" data-prod-lvl="4">
          <div class="node-circle circle-sage node-circle-compact">2× Mix</div>
          <span class="node-title">${tr("Stufe 4: 2-Spur-Fader", "Level 4: 2-Track Faders")}</span>
          <span class="node-sub">${tr("2 Instrumente gleichzeitig live einpegeln", "Balance 2 instruments live simultaneously")}</span>
        </button>
      `
    },
    {
      id: "prod-reverb",
      group: tr("Im Band-Mix", "In the Band Mix"),
      title: tr("Halltiefe & Raum", "Reverb Depth & Space"),
      plainTitle: tr("Halltiefe & Raum", "Reverb Depth & Space"),
      desc: tr("Höre die dritte Dimension im Mix: wie nah oder tief ein Instrument im Raum steht und wie groß die Hallfahne klingt", "Hear the third dimension in a mix: how close or far back an instrument sits and how large the room sounds"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-prod="prod-reverb" data-prod-lvl="1">
          <div class="node-circle circle-peach node-circle-compact">3× Tief</div>
          <span class="node-title">${tr("Stufe 1: 3 Tiefen-Ebenen", "Level 1: 3 Depth Layers")}</span>
          <span class="node-sub">${tr("Vorn (trocken) · Mitte · Hinten im Mix", "Close (dry) · Mid · Far back in mix")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-reverb" data-prod-lvl="2">
          <div class="node-circle circle-peach node-circle-compact">4× Tief</div>
          <span class="node-title">${tr("Stufe 2: 4 Tiefen-Stufen", "Level 2: 4 Depth Steps")}</span>
          <span class="node-sub">${tr("Klar gestaffelt von trocken bis weit hinten", "Clearly staged from Dry to Far Back")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-reverb" data-prod-lvl="3">
          <div class="node-circle circle-peach node-circle-compact">Raum</div>
          <span class="node-title">${tr("Stufe 3: Raumgröße", "Level 3: Room Size")}</span>
          <span class="node-sub">${tr("Trocken · Kleiner Raum · Platte · Großer Saal", "Dry · Small Room · Plate · Concert Hall")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-reverb" data-prod-lvl="4">
          <div class="node-circle circle-peach node-circle-compact">3× Mix</div>
          <span class="node-title">${tr("Stufe 4: Tiefen-Bühne", "Level 4: Depth Stage")}</span>
          <span class="node-sub">${tr("3 Instrumente nach Tiefe staffeln", "Arrange 3 instruments by depth")}</span>
        </button>
      `
    },
    {
      id: "prod-comp",
      group: tr("Im Band-Mix", "In the Band Mix"),
      title: tr("Kompression & Dynamik", "Compression & Dynamics"),
      plainTitle: tr("Kompression & Dynamik", "Compression & Dynamics"),
      desc: tr("Höre Dynamik ohne Lautheits-Trick: Verdichtung, Stärke, Attack-Zeit und Kompressor-Charakter im Band-Mix", "Hear dynamics without loudness tricks: compression, amount, attack time, and compressor character in the band mix"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-prod="prod-comp" data-prod-lvl="1">
          <div class="node-circle circle-lilac node-circle-compact">A / B</div>
          <span class="node-title">${tr("Stufe 1: A oder B?", "Level 1: A or B?")}</span>
          <span class="node-sub">${tr("Welcher Band-Mix ist komprimiert?", "Which band mix is compressed?")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-comp" data-prod-lvl="2">
          <div class="node-circle circle-lilac node-circle-compact">Ratio</div>
          <span class="node-title">${tr("Stufe 2: Stärke", "Level 2: Amount")}</span>
          <span class="node-sub">${tr("Aus · Deutlich · Stark verdichtet", "Off · Clear · Heavily compressed")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-comp" data-prod-lvl="3">
          <div class="node-circle circle-lilac node-circle-compact">Attack</div>
          <span class="node-title">${tr("Stufe 3: Attack-Zeit", "Level 3: Attack Time")}</span>
          <span class="node-sub">${tr("Schnell (weich) vs. Langsam (knackig)", "Fast (soft) vs. Slow (snappy)")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-comp" data-prod-lvl="4">
          <div class="node-circle circle-lilac node-circle-compact">Style</div>
          <span class="node-title">${tr("Stufe 4: Charakter", "Level 4: Character")}</span>
          <span class="node-sub">${tr("Punchy · Weich · Pumpend unterscheiden", "Distinguish Punchy · Smooth · Pumping")}</span>
        </button>
      `
    }
  ];

  const selectedProd = activeSection ? PROD_SECTIONS.find(s => s.id === activeSection) : null;
  if (!selectedProd) {
    state.activeCategorySection = null;
    renderCategoryTypeMenu(container, categoryKey, PROD_SECTIONS, { introHtml: safetyBannerHtml });
  } else {
    state.activeCategorySectionTitle = selectedProd.plainTitle;
    container.innerHTML = `
      ${safetyBannerHtml}
      <div class="subpage-section">
        <h3 class="subpage-section-title">${selectedProd.title}</h3>
        <p class="subpage-section-desc">${selectedProd.desc}</p>
        <div class="subpage-nodes-grid">${selectedProd.cardsHtml}</div>
      </div>
    `;

    container.querySelectorAll("[data-launch-prod]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setProdLevel(btn.dataset.launchProd, btn.dataset.prodLvl);
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
  }

}

function renderModesCategoryPage(container, activeSection, categoryKey) {
  const MODES_SECTIONS = [
    {
      id: "modes-scale",
      title: tr("1. Modus / Tonleiter erkennen", "1. Mode / Scale Recognition"),
      plainTitle: getLocalizedMixModeLabel("modes-scale"),
      desc: tr("Erst hörst du die neutrale Anker-Quinte (ohne Terz), dann die 8-tönige Tonleiter aufwärts", "First you hear a neutral open-fifth anchor (no 3rd), then the 8-note ascending scale"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 3 }),
      isBeginner: true,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-modes="modes-scale" data-modes-lvl="1">
          <div class="node-circle circle-peach">4× C</div>
          <span class="node-title">${tr("Stufe 1: Basis-Modi", "Level 1: Core Modes")}</span>
          <span class="node-sub">${tr("Ionisch, Äolisch, Dorisch &amp; Mixolydisch", "Ionian, Aeolian, Dorian &amp; Mixolydian")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-modes="modes-scale" data-modes-lvl="2">
          <div class="node-circle circle-peach">7× C</div>
          <span class="node-title">${tr("Stufe 2: Kirchentonarten", "Level 2: All 7 Modes")}</span>
          <span class="node-sub">${tr("Alle 7 Modi (+ Lydisch, Phrygisch, Lokrisch)", "All 7 modes (+ Lydian, Phrygian, Locrian)")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-modes="modes-scale" data-modes-lvl="3">
          <div class="node-circle circle-peach node-circle-stack"><span>7×</span><span class="node-stack-sub">Transp.</span></div>
          <span class="node-title">${tr("Stufe 3: Transponiert", "Level 3: Transposed")}</span>
          <span class="node-sub">${tr("Alle 7 Modi über wechselnde Grundtöne", "All 7 modes across changing roots")}</span>
        </button>
      `
    },
    {
      id: "modes-char",
      title: tr("2. Charakterton &amp; Klangfarbe", "2. Characteristic Note &amp; Color"),
      plainTitle: getLocalizedMixModeLabel("modes-char"),
      desc: tr("Erkenne den Modus direkt an seinem Charakterton (♯4, ♭7, ♮6, ♭2, ♭5 oder ♮7)", "Recognize each mode immediately by its color tone (♯4, ♭7, ♮6, ♭2, ♭5, or ♮7)"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 3 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-modes="modes-char" data-modes-lvl="1">
          <div class="node-circle circle-sage node-circle-compact node-circle-nowrap">♯4/♭7</div>
          <span class="node-title">${tr("Stufe 1: Dur-Modi", "Level 1: Major Modes")}</span>
          <span class="node-sub">${tr("Ionisch vs. Lydisch vs. Mixolydisch", "Ionian vs. Lydian vs. Mixolydian")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-modes="modes-char" data-modes-lvl="2">
          <div class="node-circle circle-sage node-circle-compact node-circle-nowrap">♮6/♭2</div>
          <span class="node-title">${tr("Stufe 2: Moll-Modi", "Level 2: Minor Modes")}</span>
          <span class="node-sub">${tr("Äolisch, Dorisch, Phrygisch &amp; Lokrisch", "Aeolian, Dorian, Phrygian &amp; Locrian")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-modes="modes-char" data-modes-lvl="3">
          <div class="node-circle circle-sage node-circle-compact node-circle-nowrap">+Harm</div>
          <span class="node-title">${tr("Stufe 3: Gesamt-Spektrum", "Level 3: Full Spectrum")}</span>
          <span class="node-sub">${tr("Alle 7 Modi + Harmonisch Moll", "All 7 modes + Harmonic Minor")}</span>
        </button>
      `
    },
    {
      id: "modes-cadence",
      title: tr("3. Modale Kadenzen &amp; Akkordpendel", "3. Modal Cadences &amp; Chord Loops"),
      plainTitle: getLocalizedMixModeLabel("modes-cadence"),
      desc: tr("Akkordpendel: Kurze Akkordfolgen machen die Farbe eines Modus hörbar (z. B. i–IV, I–♭VII, I–II oder i–♭II).", "Chord loops: short chord progressions reveal the color of a mode (e.g. i–IV, I–♭VII, I–II or i–♭II)."),
      meta: tf("{n} Stufen", "{n} Levels", { n: 2 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-modes="modes-cadence" data-modes-lvl="1">
          <div class="node-circle circle-lilac node-circle-stack"><span>4×</span><span class="node-stack-sub">${tr("Pendel", "Loop")}</span></div>
          <span class="node-title">${tr("Stufe 1: Standard-Akkordpendel", "Level 1: Standard Chord Loops")}</span>
          <span class="node-sub">${tr("Ionisch, Dorisch, Mixolydisch &amp; Äolisch", "Ionian, Dorian, Mixolydian &amp; Aeolian")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-modes="modes-cadence" data-modes-lvl="2">
          <div class="node-circle circle-lilac node-circle-stack"><span>6×</span><span class="node-stack-sub">${tr("Pendel", "Loop")}</span></div>
          <span class="node-title">${tr("Stufe 2: Alle 6 modalen Akkordpendel", "Level 2: All 6 Modal Chord Loops")}</span>
          <span class="node-sub">${tr("Inkl. Lydisch (I–II) &amp; Phrygisch (i–♭II)", "Incl. Lydian (I–II) &amp; Phrygian (i–♭II)")}</span>
        </button>
      `
    },
    {
      id: "midi-scale",
      title: `4. ${escapeHtml(getMidiPlayModeTitle("midi-scale"))}`,
      plainTitle: getMidiPlayModeTitle("midi-scale"),
      desc: tr(
        "Spiele die angezeigte Tonleiter oder Kirchentonart Schritt für Schritt aufwärts – auf deinem Keyboard, Digitalpiano oder der Bildschirm-Klaviatur.",
        "Play the shown scale or church mode step by step upward — on your keyboard, digital piano or the on-screen keyboard."
      ),
      meta: tr("3 Stufen • Keyboard oder Bildschirm", "3 Levels • Keyboard or screen"),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-modes="midi-scale" data-modes-lvl="1">
          <div class="node-circle circle-lilac">D/m</div>
          <span class="node-title">${tr("Stufe 1: Dur &amp; Moll", "Level 1: Major &amp; Minor")}</span>
          <span class="node-sub">${tr("Ionisch &amp; Äolisch über leichte Grundtöne", "Ionian &amp; Aeolian on easy roots")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-modes="midi-scale" data-modes-lvl="2">
          <div class="node-circle circle-lilac">7×</div>
          <span class="node-title">${tr("Stufe 2: 7 Kirchentonarten", "Level 2: All 7 Modes")}</span>
          <span class="node-sub">${tr("Ionisch, Dorisch, Phrygisch, Lydisch, Mixolydisch, Äolisch, Lokrisch", "Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, Locrian")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-modes="midi-scale" data-modes-lvl="3">
          <div class="node-circle circle-lilac">+5</div>
          <span class="node-title">${tr("Stufe 3: Erweitert &amp; alle 12 Tonarten", "Level 3: Extended &amp; All 12 Keys")}</span>
          <span class="node-sub">${tr("+ Harmonisch/Melodisch Moll &amp; Pentatonik", "+ Harmonic/Melodic Minor &amp; Pentatonic")}</span>
        </button>
      `
    }
  ];

  const selectedModes = activeSection ? MODES_SECTIONS.find(s => s.id === activeSection) : null;
  if (!selectedModes) {
    state.activeCategorySection = null;
    renderCategoryTypeMenu(container, categoryKey, MODES_SECTIONS);
  } else {
    state.activeCategorySectionTitle = selectedModes.plainTitle;
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${selectedModes.title}</h3>
        <p class="subpage-section-desc">${selectedModes.desc}</p>
        <div class="subpage-nodes-grid">${selectedModes.cardsHtml}</div>
      </div>
    `;

    container.querySelectorAll("[data-launch-modes]").forEach(btn => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.launchModes;
        if (mode === "midi-scale") {
          state.setMode("midi-scale");
          state.setMidiPlayLevel("midi-scale", btn.dataset.modesLvl);
        } else {
          state.setModesLevel(mode, btn.dataset.modesLvl);
        }
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
  }

}

// Beim Zurückkehren können sich Tonumfang und Tempo im Programm geändert haben.
function syncWarmupCategoryOptions(container) {
  container.querySelectorAll("[data-select-warmup-voice]").forEach(btn => {
    const selected = btn.dataset.selectWarmupVoice === state.warmup.voiceRange;
    btn.classList.toggle("active", selected);
    btn.setAttribute("aria-pressed", String(selected));
  });
  container.querySelectorAll("[data-launch-warmup]").forEach(btn => {
    const trail = btn.querySelector(".node-row-trail");
    if (!trail || typeof getWarmupRemainingSec !== "function") return;
    const duration = getWarmupRemainingSec({ presetId: btn.dataset.launchWarmup, bpm: state.warmup.bpm });
    const time = trail.querySelector("time") || document.createElement("time");
    time.className = "warmup-duration";
    time.dateTime = `PT${duration}S`;
    time.textContent = formatSessionMMSS(duration);
    if (!time.parentNode) trail.appendChild(time);
  });
}

/** Singübungen anderer Kategorien, die sich nach dem Einsingen anbieten */
const WARMUP_SING_LINKS = Object.freeze([
  { category: "interval", id: "sing-interval", desc: () => tr("Ausgangston hören, dann das Intervall singen", "Hear the starting note, then sing the interval") },
  { category: "solfege", id: "sing-degree", desc: () => tr("Tonart hören, dann die Stufe singen", "Hear the key, then sing the degree") },
  { category: "melody", id: "sing-melody", desc: () => tr("Kurze Melodie hören und nachsingen", "Hear a short melody and sing it back") },
  { category: "melody", id: "sing-voice", desc: () => tr("Eine Stimme aus dem Zusammenklang heraushören und singen", "Pick one voice out of the texture and sing it") },
  { category: "notation", id: "sing-sight", desc: () => tr("Noten sehen und ohne Vorspielen singen", "See the notes and sing them without hearing them first") }
]);

function renderWarmupSingLinksHtml() {
  const links = WARMUP_SING_LINKS.filter(link => filterExplorerCategoryItems(link.category, [link]).length > 0);
  if (links.length === 0) return "";
  return `
    <div class="subpage-section">
      <h3 class="subpage-section-title">${tr("Weiter mit Singübungen", "Continue with singing exercises")}</h3>
      <p class="subpage-section-desc">${tr("Lauscher hört über das Mikrofon zu und sagt dir, ob du triffst.", "Lauscher listens through the microphone and tells you whether you hit the note.")}</p>
      <div class="subpage-nodes-grid">
        ${links.map(link => `
          <button class="subpage-node-btn" type="button" data-warmup-sing-link="${link.id}">
            ${renderCategoryTypeTile(link.category, link.id)}
            <span class="node-title">${escapeHtml(getSingMatchModeTitle(link.id))}</span>
            <span class="node-sub">${escapeHtml(link.desc())}</span>
          </button>
        `).join("")}
      </div>
    </div>`;
}

function renderWarmupCategoryPage(container, activeSection, categoryKey) {
  if (typeof WARMUP_PRESETS === "undefined") {
    if (typeof ensureLazyModuleLoaded === "function") {
      ensureLazyModuleLoaded("warmup").then((ok) => {
        if (ok && state.currentView === "category" && state.activeCategory === "warmup" && container?.isConnected) {
          renderWarmupCategoryPage(container, activeSection, categoryKey);
          syncWarmupCategoryOptions(container);
        }
      });
    }
    return;
  }
  const voiceButtonsHtml = Object.values(WARMUP_VOICE_RANGES).map(vr => `
    <button class="warmup-range-btn ${vr.id === "mixed" ? "is-wide" : ""}" type="button" data-select-warmup-voice="${vr.id}">
      <span class="warmup-range-name">${tr(vr.de, vr.en)}</span>
      <span class="warmup-range-notes" dir="ltr">${tr(vr.subDe, vr.subEn)}</span>
    </button>
  `).join("");

  container.innerHTML = `
    <div class="subpage-section">
      <h3 id="warmupRangeTitle" class="subpage-section-title">${tr("1. Tonumfang wählen", "1. Choose Vocal Range")}</h3>
      <p class="subpage-section-desc">${tr("Passt Grundton und Modulationsbereich der Übungen an dich oder deinen Chor an", "Tailors starting pitch and modulation range to your voice or choir section")}</p>
      <div class="warmup-range-grid" role="group" aria-labelledby="warmupRangeTitle">${voiceButtonsHtml}</div>
    </div>

    <div class="subpage-section">
      <h3 class="subpage-section-title">${tr("2. Programm starten", "2. Start Routine")}</h3>
      <p class="subpage-section-desc">${tr("Geführtes Atem-, Sirenen- & Stimmtraining mit Live-Kurve, Klavier-/Chor-Begleitung und Halbton-Steuerung", "Guided breath, siren & vocal training with live curve, piano/choir accompaniment & semitone control")}</p>
      <div class="subpage-nodes-grid category-main-list">
        ${WARMUP_PRESETS.map(p => `
          <button class="subpage-node-btn" type="button" data-launch-warmup="${p.id}">
            ${renderCategoryTypeTile("warmup", p.id, `<div class="node-circle ${p.circle}">${p.badge}</div>`)}
            <span class="node-title">${getLocalizedWarmupPreset(p.id).title}</span>
            <span class="node-sub">${tr(p.descDe, p.descEn)}</span>
          </button>
        `).join("")}
      </div>
    </div>
    ${renderWarmupSingLinksHtml()}
  `;

  container.querySelectorAll("[data-select-warmup-voice]").forEach(btn => {
    btn.addEventListener("click", () => {
      const voiceId = btn.dataset.selectWarmupVoice;
      if (WARMUP_VOICE_RANGES[voiceId]) {
        state.warmup.voiceRange = voiceId;
        syncWarmupCategoryOptions(container);
      }
    });
  });

  container.querySelectorAll("[data-launch-warmup]").forEach(btn => {
    btn.addEventListener("click", () => {
      openWarmupView(btn.dataset.launchWarmup, { returnView: "category" });
    });
  });

  container.querySelectorAll("[data-warmup-sing-link]").forEach(btn => {
    btn.addEventListener("click", () => {
      const link = WARMUP_SING_LINKS.find(l => l.id === btn.dataset.warmupSingLink);
      openCategoryPage(link.category, { sectionId: link.id });
    });
  });
}

// Beschriftungen der Fußkarte, auch auf Unterseiten mit eigener Fußkarte (Intonation, Tabulatur)
function getHelpTheoryHeading() {
  return tr("Hilfe & Theorie", "Help & Theory", {
    fr: "Aide & théorie", es: "Ayuda y teoría", it: "Guida e teoria", nl: "Hulp & Theorie", da: "Hjælp & teori", no: "Hjelp & teori", pl: "Pomoc i teoria", cs: "Pomoc a teorie",
    tr: "Yardım ve teori", uk: "Довідка й теорія", ur: "مدد اور تھیوری", ar: "المساعدة والنظرية", sv: "Hjälp och teori", el: "Βοήθεια και θεωρία", fi: "Ohje ja teoria", pt: "Ajuda e teoria", ja: "ヘルプと理論", ko: "도움말과 이론", hu: "Súgó és elmélet"
  });
}

function getTheoryExamplesLabel() {
  return tr("Theorie & Hörbeispiele", "Theory & audio examples", {
    fr: "Théorie & exemples audio", es: "Teoría y ejemplos de audio", it: "Teoria ed esempi audio", nl: "Theorie & luistervoorbeelden", da: "Teori & lytteeksempler", no: "Teori & lytteeksempler",
    pl: "Teoria i przykłady audio",
    cs: "Teorie a zvukové ukázky", tr: "Teori ve ses örnekleri", uk: "Теорія та аудіоприклади",
    ur: "تھیوری اور آڈیو مثالیں", ar: "النظرية وأمثلة صوتية", sv: "Teori och ljudexempel", el: "Θεωρία και ηχητικά παραδείγματα", fi: "Teoria ja kuunteluesimerkit", pt: "Teoria e exemplos sonoros", ja: "理論と音の例", ko: "이론과 소리 예시", hu: "Elmélet és hangpéldák"
  });
}

function appendCategoryPageFooter(container, categoryKey) {
  if (typeof applyExplorerCategoryNodeFilter === "function") {
    applyExplorerCategoryNodeFilter(container, categoryKey);
  }

  const isCategoryMainPage = !state.activeCategorySection;
  const hasExam = Boolean(isCategoryMainPage && categoryKey !== "warmup" && EXAM_CATEGORY_LEVELS[categoryKey]);

  if (isCategoryMainPage) {
    const kRefInfo = getCategoryKnowledgeRefInfo(categoryKey);
    const footerHeading = hasExam
      ? tr("Prüfung & Wissen", "Exam & Theory", {
        fr: "Examen & théorie", es: "Examen y teoría", it: "Esame e teoria", nl: "Examen & Theorie", da: "Prøve & viden", no: "Prøve & kunnskap", pl: "Egzamin i teoria", cs: "Zkouška a znalosti",
        tr: "Sınav ve teori", uk: "Іспит і теорія", ur: "امتحان اور تھیوری", ar: "الاختبار والنظرية", sv: "Prov och kunskap", el: "Εξέταση και γνώσεις", fi: "Koe ja tietopankki", pt: "Prova e teoria", ja: "テストと理論", ko: "테스트와 지식", hu: "Vizsga és tudástár"
      })
      : getHelpTheoryHeading();

    let examRowHtml = "";
    if (hasExam) {
      const examCfg = EXAM_CATEGORY_LEVELS[categoryKey];
      const catBest = getCategoryBestExamPercent(categoryKey);
      const bestLabel = escapeHtml(tr("Bestwert", "Best"));
      const catBestHtml = catBest !== null
        ? `<span class="category-exam-score"><b>${escapeHtml(`${catBest} %`)}</b><small>${bestLabel}</small></span>`
        : "";
      const hasDueRefresh = typeof getDueExamRefreshLevels === "function" && getDueExamRefreshLevels(categoryKey).length > 0;
      const refreshHtml = hasDueRefresh
        ? `<span class="category-exam-refresh">${escapeHtml(tr("Lust auf eine Wiederholungsprüfung?", "Fancy a repeat exam?"))}</span>`
        : "";
      examRowHtml = `
        <button id="openCategoryExamBtn" class="category-footer-row category-exam-entry-card accent-${examCfg.accent || "sage"}" type="button">
          <span class="category-footer-tile t-${examCfg.accent || "sage"}" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
              <rect x="5" y="4.5" width="14" height="16.5" rx="2.6"/>
              <path d="M9.2 4.5V3.6c0-.6.5-1.1 1.1-1.1h3.4c.6 0 1.1.5 1.1 1.1v.9"/>
              <path d="M9 12.6l2.2 2.2 4-4.3"/>
              <path d="M9 18h6"/>
            </svg>
          </span>
          <span class="category-type-body">
            <span class="category-type-title">${escapeHtml(tr("Kategorie-Prüfung ablegen", "Take Category Exam"))}</span>
            <span class="category-type-desc">${escapeHtml(tr("1 Versuch pro Frage • verschiedene Stufen & Hör-Auswertung", "1 try per question • selectable levels & audio review"))}</span>
            ${refreshHtml}
          </span>
          ${catBestHtml}
          ${CATEGORY_CHEVRON_SVG}
        </button>`;
    }

    const theorySub = escapeHtml(getTheoryExamplesLabel());
    const knowledgeRefRowHtml = kRefInfo ? `
        <button id="openCategoryKnowledgeRefBtn" class="category-footer-row category-help-btn" type="button">
          <span class="category-footer-tile t-lilac" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
          </span>
          <span class="category-type-body">
            <span class="category-type-title">${kRefInfo.shortLabel}</span>
            <span class="category-type-desc">${theorySub}</span>
          </span>
          ${CATEGORY_CHEVRON_SVG}
        </button>` : "";

    container.insertAdjacentHTML("beforeend", `
      <section class="cat-group cat-footer-group">
        <div class="cat-sec-head"><h3>${escapeHtml(footerHeading)}</h3></div>
        <div class="category-types-list category-footer-card">
          ${examRowHtml}
          <button id="openCategoryHelpBtn" class="category-footer-row category-help-btn" type="button">
            <span class="category-footer-tile t-grey" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="9.5"/>
                <path d="M9.2 9.2a2.8 2.8 0 0 1 5.5 1c0 1.8-2.7 2.5-2.7 2.5"/>
                <line x1="12" y1="16.8" x2="12.01" y2="16.8"/>
              </svg>
            </span>
            <span class="category-type-body">
              <span class="category-type-title">${tr("So funktioniert’s", "How It Works")}</span>
            </span>
            ${CATEGORY_CHEVRON_SVG}
          </button>
          ${knowledgeRefRowHtml}
        </div>
      </section>
    `);

    document.getElementById("openCategoryExamBtn")?.addEventListener("click", () => {
      openExamSetupPage(categoryKey);
    });
    document.getElementById("openCategoryHelpBtn")?.addEventListener("click", () => {
      openCategoryHelpPage(categoryKey);
    });
    document.getElementById("openCategoryKnowledgeRefBtn")?.addEventListener("click", () => {
      if (kRefInfo && typeof openKnowledgeRef === "function") {
        openKnowledgeRef(kRefInfo.refKey, { returnView: "category" });
      }
    });
  }

  markBeginnerExerciseNodes(container);
}

const CATEGORY_PAGE_BUILDERS = {
  cadence: renderCadenceCategoryPage,
  interval: renderIntervalCategoryPage,
  chords: renderChordsCategoryPage,
  melody: renderMelodyCategoryPage,
  solfege: renderSolfegeCategoryPage,
  rhythm: renderRhythmCategoryPage,
  production: renderProductionCategoryPage,
  modes: renderModesCategoryPage,
  notation: renderNotationCategoryPage,
  warmup: renderWarmupCategoryPage
};

function openCategoryPage(categoryKey, options = {}) {
  const container = document.getElementById("categoryPageContent");
  if (!container) return;

  const wasSameView = state.currentView === "category";
  const prevCat = state.activeCategory;
  const prevSec = state.activeCategorySection || null;
  const activeSection = categoryKey === "warmup" ? null : (options.sectionId || null);

  state.activeCategory = categoryKey;
  state.activeCategorySection = activeSection;
  state.activeCategorySectionTitle = "";

  const builder = Object.prototype.hasOwnProperty.call(CATEGORY_PAGE_BUILDERS, categoryKey)
    ? CATEGORY_PAGE_BUILDERS[categoryKey]
    : null;
  if (builder) {
    builder(container, activeSection, categoryKey);
  }
  renderCategoryLevelTiles(container);
  // Die erste Übungsliste bleibt auch mit vorgeschalteter Tonart- oder Stimmlagenwahl die Hauptkarte.
  container.querySelector(".category-types-list:not(.category-footer-card), .subpage-nodes-grid")?.classList.add("category-main-list");

  appendCategoryPageFooter(container, categoryKey);
  syncCategoryDetailsUI();

  if (!options.refreshOnly) {
    if (wasSameView) {
      state.updateHeaderSubtext();
      const nextSec = state.activeCategorySection || null;
      if (!options.skipHistoryPush && !appHistoryState.isApplying && (prevCat !== categoryKey || prevSec !== nextSec)) {
        pushAppHistory(null);
      }
      const viewEl = document.getElementById("viewCategory");
      if (viewEl) viewEl.scrollTop = 0;
      window.scrollTo?.(0, 0);
    } else {
      switchView("category", { skipHistoryPush: Boolean(options.skipHistoryPush) });
    }
  } else {
    state.updateHeaderSubtext();
  }
  // Erst nach dem Einblenden der Ansicht messbar
  fitCategoryNodeCircleLabels(container);
  syncCategoryProgressResetButton(container);
}

/**
 * Ordnet jeder Übungskategorie ihr passendes Theorie-Wissensmodul zu (für direkte Querverweise).
 */
function getCategoryKnowledgeRefInfo(categoryKey) {
  const map = {
    interval: {
      refKey: "intervals",
      shortLabel: tr("Wissen: Intervalle", "Theory: Intervals", {
        fr: "Théorie : Intervalles", es: "Teoría: Intervalos", it: "Teoria: Intervalli", nl: "Theorie: Intervallen", da: "Teori: Intervaller", no: "Teori: Intervaller",
        pl: "Teoria: Interwały",
        cs: "Znalosti: Intervaly", tr: "Teori: Aralıklar", uk: "Теорія: Інтервали",
        ur: "تھیوری: انٹرولز", ar: "النظرية: المسافات", sv: "Kunskap: Intervall", el: "Γνώσεις: Διαστήματα", fi: "Tietopankki: Intervallit", pt: "Teoria: Intervalos", ja: "理論：音程", ko: "지식: 음정", hu: "Tudástár: hangközök"
      }),
      openLabel: tr("Wissensmodul: Intervalle öffnen →", "Open Intervals Reference →", {
        fr: "Ouvrir la fiche Intervalles →", es: "Abrir guía de Intervalos →", it: "Apri guida Intervalli →", nl: "Theoriemodule: Intervallen openen →", da: "Åbn vidensmodul: Intervaller →", no: "Åpne kunnskapsmodul: Intervaller →",
        pl: "Otwórz poradnik Interwały →",
        cs: "Otevřít modul znalostí: Intervaly →", tr: "Aralıklar rehberini aç →", uk: "Відкрити довідник «Інтервали» →",
        ur: "انٹرولز گائیڈ کھولیں ←", ar: "فتح مرجع المسافات ←", sv: "Öppna kunskapsdelen Intervall →", el: "Άνοιγμα γνώσεων: Διαστήματα →", fi: "Avaa tietopankki: Intervallit →", pt: "Abrir teoria: Intervalos →", ja: "音程の解説を開く →", ko: "음정 설명 열기 →", hu: "Tudástár megnyitása: hangközök →"
      })
    },
    chords: {
      refKey: "chords",
      shortLabel: tr("Wissen: Akkorde", "Theory: Chords", {
        fr: "Théorie : Accords", es: "Teoría: Acordes", it: "Teoria: Accordi", nl: "Theorie: Akkoorden", da: "Teori: Akkorder", no: "Teori: Akkorder",
        pl: "Teoria: Akordy",
        cs: "Znalosti: Akordy", tr: "Teori: Akorlar", uk: "Теорія: Акорди",
        ur: "تھیوری: کورڈز", ar: "النظرية: التآلفات", sv: "Kunskap: Ackord", el: "Γνώσεις: Συγχορδίες", fi: "Tietopankki: Soinnut", pt: "Teoria: Acordes", ja: "理論：コード", ko: "지식: 코드", hu: "Tudástár: akkordok"
      }),
      openLabel: tr("Wissensmodul: Akkorde öffnen →", "Open Chords Reference →", {
        fr: "Ouvrir la fiche Accords →", es: "Abrir guía de Acordes →", it: "Apri guida Accordi →", nl: "Theoriemodule: Akkoorden openen →", da: "Åbn vidensmodul: Akkorder →", no: "Åpne kunnskapsmodul: Akkorder →",
        pl: "Otwórz poradnik Akordy →",
        cs: "Otevřít modul znalostí: Akordy →", tr: "Akorlar rehberini aç →", uk: "Відкрити довідник «Акорди» →",
        ur: "کورڈز گائیڈ کھولیں ←", ar: "فتح مرجع التآلفات ←", sv: "Öppna kunskapsdelen Ackord →", el: "Άνοιγμα γνώσεων: Συγχορδίες →", fi: "Avaa tietopankki: Soinnut →", pt: "Abrir teoria: Acordes →", ja: "コードの解説を開く →", ko: "코드 설명 열기 →", hu: "Tudástár megnyitása: akkordok →"
      })
    },
    cadence: {
      refKey: "cadences",
      shortLabel: tr("Wissen: Kadenzen", "Theory: Cadences", {
        fr: "Théorie : Cadences", es: "Teoría: Cadencias", it: "Teoria: Cadenze", nl: "Theorie: Cadensen", da: "Teori: Kadencer", no: "Teori: Kadenser",
        pl: "Teoria: Kadencje",
        cs: "Znalosti: Kadence", tr: "Teori: Kadanslar", uk: "Теорія: Каданси",
        ur: "تھیوری: کیڈنسز", ar: "النظرية: القفلات", sv: "Kunskap: Kadenser", el: "Γνώσεις: Πτώσεις", fi: "Tietopankki: Kadenssit", pt: "Teoria: Cadências", ja: "理論：カデンツ", ko: "지식: 종지", hu: "Tudástár: kadenciák"
      }),
      openLabel: tr("Wissensmodul: Kadenzen öffnen →", "Open Cadences Reference →", {
        fr: "Ouvrir la fiche Cadences →", es: "Abrir guía de Cadencias →", it: "Apri guida Cadenze →", nl: "Theoriemodule: Cadensen openen →", da: "Åbn vidensmodul: Kadencer →", no: "Åpne kunnskapsmodul: Kadenser →",
        pl: "Otwórz poradnik Kadencje →",
        cs: "Otevřít modul znalostí: Kadence →", tr: "Kadanslar rehberini aç →", uk: "Відкрити довідник «Каданси» →",
        ur: "کیڈنسز گائیڈ کھولیں ←", ar: "فتح مرجع القفلات ←", sv: "Öppna kunskapsdelen Kadenser →", el: "Άνοιγμα γνώσεων: Πτώσεις →", fi: "Avaa tietopankki: Kadenssit →", pt: "Abrir teoria: Cadências →", ja: "カデンツの解説を開く →", ko: "종지 설명 열기 →", hu: "Tudástár megnyitása: kadenciák →"
      })
    },
    solfege: {
      refKey: "solfege",
      shortLabel: tr("Wissen: Solfège", "Theory: Solfège", {
        fr: "Théorie : Solfège", es: "Teoría: Solfeo", it: "Teoria: Solfeggio", nl: "Theorie: Solfège", da: "Teori: Solfège", no: "Teori: Solfège",
        pl: "Teoria: Solfeż",
        cs: "Znalosti: Solmizace", tr: "Teori: Solfej", uk: "Теорія: Сольфеджіо",
        ur: "تھیوری: سولفیج", ar: "النظرية: الصولفيج", sv: "Kunskap: Solfège", el: "Γνώσεις: Σολφέζ", fi: "Tietopankki: Solmisaatio", pt: "Teoria: Solfejo", ja: "理論：階名", ko: "지식: 계이름", hu: "Tudástár: szolmizáció"
      }),
      openLabel: tr("Wissensmodul: Solfège öffnen →", "Open Solfège Reference →", {
        fr: "Ouvrir la fiche Solfège →", es: "Abrir guía de Solfeo →", it: "Apri guida Solfeggio →", nl: "Theoriemodule: Solfège openen →", da: "Åbn vidensmodul: Solfège →", no: "Åpne kunnskapsmodul: Solfège →",
        pl: "Otwórz poradnik Solfeż →",
        cs: "Otevřít modul znalostí: Solmizace →", tr: "Solfej rehberini aç →", uk: "Відкрити довідник «Сольфеджіо» →",
        ur: "سولفیج گائیڈ کھولیں ←", ar: "فتح مرجع الصولفيج ←", sv: "Öppna kunskapsdelen Solfège →", el: "Άνοιγμα γνώσεων: Σολφέζ →", fi: "Avaa tietopankki: Solmisaatio →", pt: "Abrir teoria: Solfejo →", ja: "階名の解説を開く →", ko: "계이름 설명 열기 →", hu: "Tudástár megnyitása: szolmizáció →"
      })
    },
    modes: {
      refKey: "modes",
      shortLabel: tr("Wissen: Modi", "Theory: Modes", {
        fr: "Théorie : Modes", es: "Teoría: Modos", it: "Teoria: Modi", nl: "Theorie: Modi", da: "Teori: Kirketonearter", no: "Teori: Kirketonearter",
        pl: "Teoria: Skale i mody",
        cs: "Znalosti: Mody", tr: "Teori: Modlar", uk: "Теорія: Лади",
        ur: "تھیوری: موڈز", ar: "النظرية: الأنماط", sv: "Kunskap: Modus", el: "Γνώσεις: Τρόποι", fi: "Tietopankki: Moodit", pt: "Teoria: Modos", ja: "理論：モード", ko: "지식: 선법", hu: "Tudástár: móduszok"
      }),
      openLabel: tr("Wissensmodul: Modi öffnen →", "Open Modes Reference →", {
        fr: "Ouvrir la fiche Modes →", es: "Abrir guía de Modos →", it: "Apri guida Modi →", nl: "Theoriemodule: Modi openen →", da: "Åbn vidensmodul: Kirketonearter →", no: "Åpne kunnskapsmodul: Kirketonearter →",
        pl: "Otwórz poradnik Mody →",
        cs: "Otevřít modul znalostí: Mody →", tr: "Modlar rehberini aç →", uk: "Відкрити довідник «Лади» →",
        ur: "موڈز گائیڈ کھولیں ←", ar: "فتح مرجع الأنماط ←", sv: "Öppna kunskapsdelen Modus →", el: "Άνοιγμα γνώσεων: Τρόποι →", fi: "Avaa tietopankki: Moodit →", pt: "Abrir teoria: Modos →", ja: "モードの解説を開く →", ko: "선법 설명 열기 →", hu: "Tudástár megnyitása: móduszok →"
      })
    },
    melody: {
      refKey: "melody",
      shortLabel: tr("Wissen: Melodie", "Theory: Melody", {
        fr: "Théorie : Mélodie", es: "Teoría: Melodía", it: "Teoria: Melodia", nl: "Theorie: Melodie", da: "Teori: Melodi", no: "Teori: Melodi",
        pl: "Teoria: Melodia",
        cs: "Znalosti: Melodie", tr: "Teori: Melodi", uk: "Теорія: Мелодія",
        ur: "تھیوری: میلوڈی", ar: "النظرية: اللحن", sv: "Kunskap: Melodi", el: "Γνώσεις: Μελωδία", fi: "Tietopankki: Melodia", pt: "Teoria: Melodia", ja: "理論：メロディ", ko: "지식: 멜로디", hu: "Tudástár: dallam"
      }),
      openLabel: tr("Wissensmodul: Melodie & Songform öffnen →", "Open Melody & Song Form Reference →", {
        fr: "Ouvrir la fiche Mélodie & Forme →", es: "Abrir guía de Melodía y Forma →", it: "Apri guida Melodia e Forma →", nl: "Theoriemodule: Melodie & Songvorm openen →", da: "Åbn vidensmodul: Melodi & sangform →", no: "Åpne kunnskapsmodul: Melodi & sangform →",
        pl: "Otwórz poradnik Melodia i Forma →",
        cs: "Otevřít modul znalostí: Melodie a forma písně →", tr: "Melodi ve Form rehberini aç →", uk: "Відкрити довідник «Мелодія та Форма» →",
        ur: "میلوڈی اور ساخت گائیڈ کھولیں ←", ar: "فتح مرجع اللحن والصيغة ←", sv: "Öppna kunskapsdelen Melodi och låtform →", el: "Άνοιγμα γνώσεων: Μελωδία και μορφή τραγουδιού →", fi: "Avaa tietopankki: Melodia ja laulun muoto →", pt: "Abrir teoria: Melodia e forma da canção →", ja: "メロディと楽曲形式の解説を開く →", ko: "멜로디와 곡의 형식 설명 열기 →", hu: "Tudástár megnyitása: dallam és dalforma →"
      })
    },
    rhythm: {
      refKey: "rhythm",
      shortLabel: tr("Wissen: Rhythmus", "Theory: Rhythm", {
        fr: "Théorie : Rythme", es: "Teoría: Ritmo", it: "Teoria: Ritmo", nl: "Theorie: Ritme", da: "Teori: Rytme", no: "Teori: Rytme",
        pl: "Teoria: Rytm",
        cs: "Znalosti: Rytmus", tr: "Teori: Ritim", uk: "Теорія: Ритм",
        ur: "تھیوری: رِدھم", ar: "النظرية: الإيقاع", sv: "Kunskap: Rytm", el: "Γνώσεις: Ρυθμός", fi: "Tietopankki: Rytmi", pt: "Teoria: Ritmo", ja: "理論：リズム", ko: "지식: 리듬", hu: "Tudástár: ritmus"
      }),
      openLabel: tr("Wissensmodul: Rhythmus öffnen →", "Open Rhythm Reference →", {
        fr: "Ouvrir la fiche Rythme →", es: "Abrir guía de Ritmo →", it: "Apri guida Ritmo →", nl: "Theoriemodule: Ritme openen →", da: "Åbn vidensmodul: Rytme →", no: "Åpne kunnskapsmodul: Rytme →",
        pl: "Otwórz poradnik Rytm →",
        cs: "Otevřít modul znalostí: Rytmus →", tr: "Ritim rehberini aç →", uk: "Відкрити довідник «Ритм» →",
        ur: "رِدھم گائیڈ کھولیں ←", ar: "فتح مرجع الإيقاع ←", sv: "Öppna kunskapsdelen Rytm →", el: "Άνοιγμα γνώσεων: Ρυθμός →", fi: "Avaa tietopankki: Rytmi →", pt: "Abrir teoria: Ritmo →", ja: "リズムの解説を開く →", ko: "리듬 설명 열기 →", hu: "Tudástár megnyitása: ritmus →"
      })
    },
    notation: {
      refKey: "notation",
      shortLabel: tr("Wissen: Notation", "Theory: Notation", {
        fr: "Théorie : Notation", es: "Teoría: Notación", it: "Teoria: Notazione", nl: "Theorie: Notatie", da: "Teori: Notation", no: "Teori: Notasjon",
        pl: "Teoria: Notacja",
        cs: "Znalosti: Notace", tr: "Teori: Notasyon", uk: "Теорія: Нотація",
        ur: "تھیوری: نوٹیشن", ar: "النظرية: التدوين", sv: "Kunskap: Notation", el: "Γνώσεις: Σημειογραφία", fi: "Tietopankki: Nuotit", pt: "Teoria: Notação", ja: "理論：楽譜", ko: "지식: 악보", hu: "Tudástár: kotta"
      }),
      openLabel: tr("Wissensmodul: Notation öffnen →", "Open Notation Reference →", {
        fr: "Ouvrir la fiche Notation →", es: "Abrir guía de Notación →", it: "Apri guida Notazione →", nl: "Theoriemodule: Notatie openen →", da: "Åbn vidensmodul: Notation →", no: "Åpne kunnskapsmodul: Notasjon →",
        pl: "Otwórz poradnik Notacja →",
        cs: "Otevřít modul znalostí: Notace →", tr: "Notasyon rehberini aç →", uk: "Відкрити довідник «Нотація» →",
        ur: "نوٹیشن گائیڈ کھولیں ←", ar: "فتح مرجع التدوين ←", sv: "Öppna kunskapsdelen Notation →", el: "Άνοιγμα γνώσεων: Σημειογραφία →", fi: "Avaa tietopankki: Nuotit →", pt: "Abrir teoria: Notação →", ja: "楽譜の解説を開く →", ko: "악보 설명 열기 →", hu: "Tudástár megnyitása: kotta →"
      })
    },
    tablature: {
      refKey: "tablature",
      shortLabel: tr("Wissen: Tabulatur", "Theory: Tablature"),
      openLabel: tr("Wissensmodul: Tabulatur öffnen →", "Open Tablature Reference →")
    },
    warmup: {
      refKey: "vocals",
      shortLabel: tr("Wissen: Stimme", "Theory: Voice", {
        fr: "Théorie : Voix", es: "Teoría: Voz", it: "Teoria: Voce", nl: "Theorie: Stem", da: "Teori: Stemme", no: "Teori: Stemme",
        pl: "Teoria: Głos",
        cs: "Znalosti: Hlas", tr: "Teori: Ses", uk: "Теорія: Голос",
        ur: "تھیوری: آواز", ar: "النظرية: الصوت البشري", sv: "Kunskap: Röst", el: "Γνώσεις: Φωνή", fi: "Tietopankki: Ääni", pt: "Teoria: Voz", ja: "理論：声", ko: "지식: 목소리", hu: "Tudástár: énekhang"
      }),
      openLabel: tr("Wissensmodul: Gesang & Stimme öffnen →", "Open Voice & Singing Reference →", {
        fr: "Ouvrir la fiche Voix & Chant →", es: "Abrir guía de Voz y Canto →", it: "Apri guida Voce e Canto →", nl: "Kennismodule: Zang & stem openen →", da: "Åbn vidensmodul: Sang & stemme →", no: "Åpne kunnskapsmodul: Sang & stemme →",
        pl: "Otwórz poradnik Głos i Śpiew →",
        cs: "Otevřít modul znalostí: Zpěv a hlas →", tr: "Ses ve Şan rehberini aç →", uk: "Відкрити довідник «Голос і спів» →",
        ur: "آواز اور گلوکاری گائیڈ کھولیں ←", ar: "فتح مرجع الغناء والصوت ←", sv: "Öppna kunskapsdelen Sång och röst →", el: "Άνοιγμα γνώσεων: Φωνή και τραγούδι →", fi: "Avaa tietopankki: Laulu ja ääni →", pt: "Abrir teoria: Canto e voz →", ja: "声と歌の解説を開く →", ko: "노래와 목소리 설명 열기 →", hu: "Tudástár megnyitása: ének és hangképzés →"
      })
    },
    production: {
      refKey: "production",
      shortLabel: tr("Wissen: Produktion", "Theory: Production", {
        fr: "Théorie : Production", es: "Teoría: Producción", it: "Teoria: Produzione", nl: "Theorie: Productie", da: "Teori: Produktion", no: "Teori: Produksjon",
        pl: "Teoria: Produkcja",
        cs: "Znalosti: Produkce", tr: "Teori: Prodüksiyon", uk: "Теорія: Продакшн",
        ur: "تھیوری: پروڈکشن", ar: "النظرية: الإنتاج", sv: "Kunskap: Produktion", el: "Γνώσεις: Παραγωγή", fi: "Tietopankki: Tuotanto", pt: "Teoria: Produção", ja: "理論：音楽制作", ko: "지식: 프로덕션", hu: "Tudástár: produkció"
      }),
      openLabel: tr("Wissensmodul: Produktion & Mixing öffnen →", "Open Production & Mixing Reference →", {
        fr: "Ouvrir la fiche Production & Mixage →", es: "Abrir guía de Producción y Mezcla →", it: "Apri guida Produzione e Mixing →", nl: "Kennismodule: Productie & mixen openen →", da: "Åbn vidensmodul: Produktion & mixning →", no: "Åpne kunnskapsmodul: Produksjon & miksing →",
        pl: "Otwórz poradnik Produkcja i Miks →",
        cs: "Otevřít modul znalostí: Produkce a mix →", tr: "Prodüksiyon ve Miks rehberini aç →", uk: "Відкрити довідник «Продакшн і Міксування» →",
        ur: "پروڈکشن اور مکسنگ گائیڈ کھولیں ←", ar: "فتح مرجع الإنتاج والمكساج ←", sv: "Öppna kunskapsdelen Produktion och mixning →", el: "Άνοιγμα γνώσεων: Παραγωγή και μίξη →", fi: "Avaa tietopankki: Tuotanto ja miksaus →", pt: "Abrir teoria: Produção e mixagem →", ja: "音楽制作とミックスの解説を開く →", ko: "프로덕션과 믹싱 설명 열기 →", hu: "Tudástár megnyitása: produkció és keverés →"
      })
    }
  };
  return map[categoryKey] || null;
}

// Anleitungen mit Grafiken (js/guide-figures.js) und ihr Skript. Die übrigen zeigen ihre sections aus knowledge/guides/.
const GUIDE_FIGURE_MODULES = Object.freeze({
  interval: "guide-figures-harmony", cadence: "guide-figures-harmony", chords: "guide-figures-chords",
  solfege: "guide-figures-scales", modes: "guide-figures-scales", tablature: "guide-figures-tablature",
  melody: "guide-figures-rhythm", rhythm: "guide-figures-rhythm", warmup: "guide-figures-warmup",
  "tablature-ear": "guide-figures-tab-exercises", "tablature-symbols": "guide-figures-tab-exercises", "tablature-chords": "guide-figures-tab-exercises",
  "tablature-place": "guide-figures-tab-exercises", "tablature-dictation": "guide-figures-tab-exercises", notation: "guide-figures-notation"
});

/**
 * Baut die dedizierte Erklärseite („So funktioniert’s“) für die aktive Übungskategorie auf.
 * Die Tabulatur-Seite hat als einzige Unterseite eigene Anleitungen, je eine je Übung.
 */
function openCategoryHelpPage(categoryKey, options = {}) {
  const container = document.getElementById("categoryHelpContent");
  if (!container) return;
  if (typeof isKnowledgeBaseLoaded === "function" && !isKnowledgeBaseLoaded() && typeof ensureKnowledgeLanguageLoaded === "function") {
    state.activeCategory = categoryKey;
    ensureKnowledgeLanguageLoaded(state?.settings?.language || "de", () => {
      openCategoryHelpPage(categoryKey, options);
    });
    return;
  }
  const isTablature = state.activeCategorySection === "tab-read";
  const tablatureGuides = { "tab-read": "tablature", "tab-ear": "tablature-ear", "tab-symbols": "tablature-symbols", "tab-chords": "tablature-chords", "tab-place": "tablature-place", "tab-dictation": "tablature-dictation" };
  const guideKey = isTablature ? tablatureGuides[getTablaturePageMode()] : categoryKey;
  const figureModule = GUIDE_FIGURE_MODULES[guideKey];
  if (figureModule && !options.figuresTried && !isLazyModuleLoaded(figureModule)) {
    const gen = options.refreshOnly ? _lazyViewLoadGen : ++_lazyViewLoadGen;
    ensureLazyModuleLoaded(figureModule).then(() => {
      if (_lazyViewLoadGen === gen) openCategoryHelpPage(categoryKey, { ...options, figuresTried: true });
    });
    return;
  }
  const guide = typeof getLocalizedCategoryHelpGuide === "function"
    ? getLocalizedCategoryHelpGuide(guideKey)
    : (typeof CATEGORY_HELP_GUIDES !== "undefined" ? CATEGORY_HELP_GUIDES[guideKey] : null);
  if (!container || !guide) return;

  state.activeCategory = categoryKey;
  const kRefInfo = getCategoryKnowledgeRefInfo(isTablature ? "tablature" : categoryKey);
  const knowledgeRefBtnHtml = kRefInfo ? `
      <button id="openCategoryRefFromHelpBtn" class="category-help-btn" type="button">
        <span>${kRefInfo.openLabel}</span>
      </button>` : "";
  container.innerHTML = `
    <div class="article-body">
      <span class="k-card-tag ${guide.tagClass}">${guide.tag}</span>
      <h2>${guide.title}</h2>
      <p class="article-lead">${guide.lead}</p>
      ${figureModule && isLazyModuleLoaded(figureModule) ? renderGuideBodyHTML(guideKey) : guide.sections || ""}
    </div>
    <div class="category-help-footer">
      <button id="closeCategoryHelpBtn" class="category-help-btn" type="button">
        <span>${tr("← Zurück zur Übungsauswahl", "← Back to Exercises")}</span>
      </button>${knowledgeRefBtnHtml}
    </div>
  `;

  if (figureModule && typeof bindKnowledgeFigures === "function") bindKnowledgeFigures(container);

  // Zeilen für das andere Instrument weglassen, etwa die Saiten der Gitarre beim Bass
  if (isTablature) container.querySelectorAll(`[data-tab-instrument]:not([data-tab-instrument="${getTabInstrument()}"])`).forEach(el => el.remove());

  document.getElementById("closeCategoryHelpBtn")?.addEventListener("click", () => {
    navigateBackFromUI();
  });
  document.getElementById("openCategoryRefFromHelpBtn")?.addEventListener("click", () => {
    if (kRefInfo && typeof openKnowledgeRef === "function") {
      openKnowledgeRef(kRefInfo.refKey, { returnView: "category" });
    }
  });

  if (!options.refreshOnly) {
    switchView("category-help");
    window.scrollTo?.({ top: 0, behavior: "auto" });
  }
}
