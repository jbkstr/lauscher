/**
 * Lauscher • Eigene Auswahlmenüs (Single-, Feld- & Mehrfach-Dropdowns)
 *
 * Enthält Tastatur-, Fokus- und Outside-Click-Steuerung für die barrierefreien
 * Auswahlmenüs im Konto, in den Einstellungen, im Mix-Editor, in Prüfungen und
 * Werkzeugen. Wird direkt vor js/profile.js geladen.
 */

"use strict";

let _openProfileDropdownKey = null;
let _profileDropdownOutsideBound = false;
let _profileDropdownKeyboardBound = false;
let _profileDropdownPendingOptionFocus = null;

function renderProfileSingleDropdown({
  containerEl,
  key,
  options,
  selectedKey,
  ariaLabelledBy = "",
  onToggle = null,
  onSelect
}) {
  if (!containerEl || typeof document === "undefined" || typeof document.createElement !== "function") return;
  bindProfileDropdownOutsideCloser();
  bindProfileDropdownKeyboard();
  const focusSnapshot = captureProfileDropdownFocus(containerEl, key);
  containerEl.dataset.profileDropdownHost = key;
  containerEl.innerHTML = "";

  const isOpen = _openProfileDropdownKey === key;
  const activeKey = String(selectedKey ?? "");
  const selectedOpt = options.find(opt => String(opt.key) === activeKey) || options[0] || null;

  const wrap = document.createElement("div");
  wrap.className = "multi-dropdown-wrap";

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = `account-select multi-dropdown-trigger${isOpen ? " is-open" : ""}`;
  trigger.dataset.dropdownTrigger = key;
  trigger.setAttribute?.("aria-haspopup", "listbox");
  trigger.setAttribute?.("aria-expanded", String(isOpen));
  const valueId = `${key}DropdownValue`;
  if (ariaLabelledBy) trigger.setAttribute?.("aria-labelledby", `${ariaLabelledBy} ${valueId}`);
  trigger.innerHTML = `<span id="${escapeHtml(valueId)}" class="multi-dropdown-summary">${escapeHtml(selectedOpt ? selectedOpt.label : "")}</span><span class="multi-dropdown-meta">${buildDropdownChevronSVG()}</span>`;
  trigger.addEventListener("click", (e) => {
    e?.stopPropagation?.();
    _openProfileDropdownKey = isOpen ? null : key;
    markProfileDropdownKeyboardOpen(e, key, !isOpen);
    if (typeof onToggle === "function") {
      onToggle(_openProfileDropdownKey === key);
    } else {
      renderProfileAccountView();
    }
    if (_openProfileDropdownKey === key) {
      const openedMenu = containerEl.querySelector(".multi-dropdown-menu");
      openedMenu?.scrollIntoView?.({ behavior: getScrollBehavior(), block: "nearest" });
      const activeEl = containerEl.querySelector(".multi-dropdown-option.is-selected");
      activeEl?.scrollIntoView?.({ block: "nearest" });
    }
  });
  wrap.appendChild(trigger);

  const menu = document.createElement("div");
  menu.className = `multi-dropdown-menu${isOpen ? "" : " hidden"}`;
  menu.setAttribute?.("role", "listbox");
  if (ariaLabelledBy) menu.setAttribute?.("aria-labelledby", ariaLabelledBy);

  options.forEach(opt => {
    const isSel = selectedOpt && String(opt.key) === String(selectedOpt.key);
    const isDisabled = Boolean(opt.disabled);
    const optBtn = document.createElement("button");
    optBtn.type = "button";
    optBtn.className = `multi-dropdown-option${isSel ? " is-selected" : ""}${isDisabled ? " is-disabled" : ""}`;
    optBtn.dataset.dropdownOption = String(opt.key);
    optBtn.setAttribute?.("role", "option");
    optBtn.setAttribute?.("tabindex", "-1");
    optBtn.setAttribute?.("aria-selected", String(Boolean(isSel)));
    if (isDisabled) {
      optBtn.disabled = true;
      optBtn.setAttribute?.("aria-disabled", "true");
    }
    const hintHtml = opt.hint ? `<span class="multi-dropdown-opt-hint">${escapeHtml(opt.hint)}</span>` : "";
    const tagHtml = opt.metaTag ? `<span class="multi-dropdown-opt-tag">${escapeHtml(opt.metaTag)}</span>` : "";
    optBtn.innerHTML = `<span class="multi-dropdown-check" aria-hidden="true">${isSel ? "✓" : ""}</span><span class="multi-dropdown-opt-text"><span>${escapeHtml(opt.label)}</span>${hintHtml}</span>${tagHtml}`;
    optBtn.addEventListener("click", (e) => {
      e?.stopPropagation?.();
      if (isDisabled) return;
      _openProfileDropdownKey = null;
      if (typeof onSelect === "function") onSelect(opt.key);
    });
    menu.appendChild(optBtn);
  });

  wrap.appendChild(menu);
  containerEl.appendChild(wrap);
  restoreProfileDropdownFocus(containerEl, key, focusSnapshot);
}

// ---------- Auswahlfelder außerhalb des Kontos (Griffbrett, Prüfungen, Farbdesigner) ----------
// Gleiche Liste wie im Konto, aber schwebend über dem Inhalt (.field-dropdown-host). Schlüssel beginnen mit "field-".
const _fieldDropdowns = new Map(); // Schlüssel → letzte Angaben, damit sich jedes Feld selbst neu zeichnen kann

/** options: [{ key, label, hint? }]; onSelect läuft nur, wenn sich die Auswahl ändert. */
function renderFieldDropdown(config) {
  const { containerEl, key, onSelect } = config;
  if (!containerEl) return;
  _fieldDropdowns.set(key, config);
  renderProfileSingleDropdown({
    ...config,
    onToggle: renderFieldDropdowns,
    onSelect: (nextKey) => {
      const changed = String(nextKey) !== String(config.selectedKey);
      renderFieldDropdown({ ...config, selectedKey: nextKey });
      if (changed) onSelect?.(nextKey);
    }
  });
  if (_openProfileDropdownKey === key) placeFieldDropdownMenu(containerEl);
}

function renderFieldDropdowns() {
  _fieldDropdowns.forEach((config, key) => {
    if (config.containerEl.isConnected === false) _fieldDropdowns.delete(key);
    else renderFieldDropdown(config);
  });
}

function isFieldDropdownKey(key) {
  return String(key || "").startsWith("field-");
}

/** true = es war eine Liste offen */
function closeFieldDropdown() {
  if (!isFieldDropdownKey(_openProfileDropdownKey)) return false;
  _openProfileDropdownKey = null;
  renderFieldDropdowns();
  return true;
}

// Sichtbarer Bereich für die Liste: Bildschirm, begrenzt durch Eltern, die abschneiden oder scrollen
function getFieldDropdownBounds(host) {
  const bounds = { top: 0, left: 0, right: window.innerWidth, bottom: window.innerHeight };
  for (let el = host.parentElement; el && el !== document.body; el = el.parentElement) {
    if (!/auto|scroll|hidden|clip/.test(getComputedStyle(el).overflowY)) continue;
    const rect = el.getBoundingClientRect();
    bounds.top = Math.max(bounds.top, rect.top);
    bounds.left = Math.max(bounds.left, rect.left);
    bounds.right = Math.min(bounds.right, rect.right);
    bounds.bottom = Math.min(bounds.bottom, rect.bottom);
  }
  return bounds;
}

// Die Liste klappt nach unten auf, bei zu wenig Platz nach oben, und scrollt innen statt über den Rand zu ragen
function placeFieldDropdownMenu(host) {
  const menu = host.querySelector(".multi-dropdown-menu");
  const trigger = host.querySelector(".multi-dropdown-trigger");
  if (!menu?.getBoundingClientRect || !trigger?.getBoundingClientRect || typeof getComputedStyle !== "function") return;
  const gap = 14; // Abstand zum Feld und Luft zum Rand
  const bounds = getFieldDropdownBounds(host);
  const field = trigger.getBoundingClientRect();
  const below = bounds.bottom - field.bottom - gap;
  const above = field.top - bounds.top - gap;
  const wanted = Math.min(menu.scrollHeight + 2, 320);
  const opensUp = below < wanted && above > below;
  menu.classList.toggle("is-up", opensUp);
  menu.style.maxHeight = `${Math.round(Math.max(132, Math.min(320, opensUp ? above : below)))}px`;
  const rect = menu.getBoundingClientRect();
  menu.classList.toggle("is-end", rect.left < bounds.left || rect.right > bounds.right);
}

function renderSettingsLanguageDropdown(lang = state?.settings?.language || "de") {
  const host = document.getElementById("settingsLanguageDropdown");
  const active = typeof normalizeAppLanguage === "function" ? normalizeAppLanguage(lang) : "de";
  const ordered = typeof getOrderedDropdownLanguages === "function"
    ? getOrderedDropdownLanguages(active)
    : [{ code: active, nativeName: active === "en" ? "English" : "Deutsch", disabled: false }];
  const soonTag = typeof getLanguageSoonLabel === "function" ? getLanguageSoonLabel(active) : "demnächst";

  const activeItem = ordered.find(item => item.code === active);
  const rowValEl = document.getElementById("settingsLanguageRowVal");
  if (rowValEl) {
    rowValEl.textContent = activeItem?.nativeName || activeItem?.label || active;
  }
  if (!host) return;

  host.innerHTML = ordered.map(item => {
    const isSel = item.code === active && !item.disabled;
    const label = escapeHtml(item.nativeName || item.label || item.code);
    const meta = item.disabled ? `<span class="settings-row-val settings-lang-soon">${escapeHtml(soonTag)}</span>` : "";
    const check = !item.disabled
      ? `<span class="settings-radio-check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></span>`
      : "";
    return `
      <button type="button" class="settings-row settings-row-compact settings-row-btn settings-radio-row${isSel ? " active" : ""}${item.disabled ? " is-disabled" : ""}" role="option" aria-selected="${String(isSel)}" tabindex="${isSel ? 0 : -1}" data-lang-choice="${escapeHtml(item.code)}"${item.disabled ? " disabled" : ""}>
        <div class="settings-row-txt"><b>${label}</b></div>
        ${meta}${check}
      </button>
    `;
  }).join("");

  host.querySelectorAll("[data-lang-choice]").forEach(btn => {
    btn.addEventListener("click", () => {
      const nextLang = btn.dataset.langChoice;
      if (typeof isLanguageAvailable === "function" && !isLanguageAvailable(nextLang)) return;
      setLanguagePreference(nextLang);
    });
  });
}

const MIX_BPM_OPTION_SPECS = [
  { key: "0",   i18nKey: "space.mixBpmDefault", fallback: "Standardtempo" },
  { key: "70",  i18nKey: "space.mixBpm70",      fallback: "70 BPM (Ruhig)" },
  { key: "85",  i18nKey: "space.mixBpm85",      fallback: "85 BPM (Entspannt)" },
  { key: "95",  i18nKey: "space.mixBpm95",      fallback: "95 BPM (Mittel)" },
  { key: "110", i18nKey: "space.mixBpm110",     fallback: "110 BPM (Flott)" },
  { key: "125", i18nKey: "space.mixBpm125",     fallback: "125 BPM (Sportlich)" }
];

function renderMixCreatorDropdowns() {
  const modeSel = document.getElementById("mixModeSelect");
  const lvlSel = document.getElementById("mixLevelSelect");
  const bpmSel = document.getElementById("mixBpmSelect");
  const modeHost = document.getElementById("mixModeDropdown");
  const lvlHost = document.getElementById("mixLevelDropdown");
  const bpmHost = document.getElementById("mixBpmDropdown");
  if (!modeSel || !lvlSel || !bpmSel) return;

  const allowedModeKeys = Object.keys(MIX_MODE_CATALOG).filter(k =>
    typeof isModeAllowedInExplorerMix !== "function" || isModeAllowedInExplorerMix(k)
  );
  const chosenMode = allowedModeKeys.includes(modeSel.value) ? modeSel.value : (allowedModeKeys[0] || "cadence");
  if (modeHost) {
    const modeOptions = allowedModeKeys.map(k => ({
      key: k,
      label: getMixModeOptionLabel(k)
    }));
    renderProfileSingleDropdown({
      containerEl: modeHost,
      key: "mix-mode",
      options: modeOptions,
      selectedKey: chosenMode,
      ariaLabelledBy: "mixModeLabel",
      onSelect: (nextMode) => {
        modeSel.value = nextMode;
        populateMixCreatorControls();
      }
    });
  }

  if (lvlHost) {
    const rawLevels = MIX_MODE_CATALOG[chosenMode].levels || [];
    const levels = typeof getExplorerAllowedLevelsForMix === "function"
      ? getExplorerAllowedLevelsForMix(chosenMode, rawLevels)
      : rawLevels;
    const levelOptions = levels.map(l => ({
      key: String(l),
      label: getLevelDisplayForMix(chosenMode, l)
    }));
    const currentLvl = levelOptions.some(o => o.key === String(lvlSel.value))
      ? String(lvlSel.value)
      : (levelOptions[0]?.key || "1");
    if (lvlSel.value !== currentLvl) lvlSel.value = currentLvl;
    renderProfileSingleDropdown({
      containerEl: lvlHost,
      key: "mix-level",
      options: levelOptions,
      selectedKey: currentLvl,
      ariaLabelledBy: "mixLevelLabel",
      onSelect: (nextLevel) => {
        lvlSel.value = String(nextLevel);
        renderMixCreatorDropdowns();
      }
    });
  }

  if (bpmHost) {
    const bpmOptions = MIX_BPM_OPTION_SPECS.map(spec => {
      const localized = typeof getStaticI18nText === "function" ? getStaticI18nText(spec.i18nKey) : null;
      return { key: spec.key, label: localized || spec.fallback };
    });
    const currentBpm = bpmOptions.some(o => o.key === String(bpmSel.value)) ? String(bpmSel.value) : "0";
    if (bpmSel.value !== currentBpm) bpmSel.value = currentBpm;
    renderProfileSingleDropdown({
      containerEl: bpmHost,
      key: "mix-bpm",
      options: bpmOptions,
      selectedKey: currentBpm,
      ariaLabelledBy: "mixBpmLabel",
      onSelect: (nextBpm) => {
        bpmSel.value = String(nextBpm);
        renderMixCreatorDropdowns();
      }
    });
  }
}

// Barrierefreiheit: Dropdowns werden bei jeder Änderung neu gezeichnet – Fokus auf das gleiche Element zurücksetzen
function captureProfileDropdownFocus(containerEl, key) {
  const active = typeof document !== "undefined" ? document.activeElement : null;
  if (!active || !containerEl?.contains?.(active)) return null;
  if (active.dataset?.dropdownTrigger) return { kind: "trigger" };
  if (active.dataset?.dropdownOption != null) return { kind: "option", value: active.dataset.dropdownOption };
  if (active.dataset?.dropdownRemove != null) return { kind: "trigger" };
  return { kind: "trigger" };
}

function restoreProfileDropdownFocus(containerEl, key, snapshot) {
  if (!containerEl || typeof containerEl.querySelector !== "function") return;
  const menu = containerEl.querySelector(".multi-dropdown-menu");
  const menuOpen = Boolean(menu && !menu.classList.contains("hidden"));
  const trigger = containerEl.querySelector("[data-dropdown-trigger]");
  const focusEl = (el) => {
    if (!el || typeof el.focus !== "function") return;
    try { el.focus({ preventScroll: true }); } catch (_) { el.focus(); }
  };
  if (_profileDropdownPendingOptionFocus === key) {
    _profileDropdownPendingOptionFocus = null;
    if (menuOpen) {
      const target = menu.querySelector(".multi-dropdown-option.is-selected:not(:disabled)") ||
        menu.querySelector(".multi-dropdown-option:not(:disabled)");
      if (target) {
        focusEl(target);
        return;
      }
    }
  }
  if (!snapshot) return;
  if (snapshot.kind === "option" && menuOpen) {
    const match = Array.from(menu.querySelectorAll("[data-dropdown-option]"))
      .find(el => el.dataset.dropdownOption === snapshot.value && !el.disabled);
    if (match) {
      focusEl(match);
      return;
    }
  }
  focusEl(trigger);
}

// Per Tastatur geöffnet (click ohne Mauszeiger, detail = 0) → nach dem Neuzeichnen in die Liste springen
function markProfileDropdownKeyboardOpen(e, key, opening) {
  _profileDropdownPendingOptionFocus = opening && e && e.detail === 0 ? key : null;
}

function bindProfileDropdownKeyboard() {
  if (_profileDropdownKeyboardBound || typeof document === "undefined" || typeof document.addEventListener !== "function") {
    return;
  }
  _profileDropdownKeyboardBound = true;
  document.addEventListener("keydown", (e) => {
    const target = e.target;
    if (!target || typeof target.closest !== "function") return;
    const wrap = target.closest(".multi-dropdown-wrap");
    if (!wrap || !wrap.closest("[data-profile-dropdown-host]")) return;
    const trigger = wrap.querySelector("[data-dropdown-trigger]");
    const menu = wrap.querySelector(".multi-dropdown-menu");
    if (!trigger || !menu) return;
    const isOpen = !menu.classList.contains("hidden");
    const opts = Array.from(menu.querySelectorAll(".multi-dropdown-option:not(:disabled)"));

    if (e.key === "Escape") {
      if (!isOpen) return;
      e.preventDefault();
      e.stopPropagation();
      trigger.click();
      return;
    }

    if (target === trigger) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      if (!isOpen) {
        _profileDropdownPendingOptionFocus = trigger.dataset.dropdownTrigger;
        trigger.click();
        return;
      }
      (e.key === "ArrowUp" ? opts[opts.length - 1] : opts[0])?.focus();
      return;
    }

    const current = target.closest(".multi-dropdown-option");
    if (!current || !menu.contains(current)) return;
    const idx = opts.indexOf(current);
    let next = null;
    if (e.key === "ArrowDown") next = opts[Math.min(opts.length - 1, idx + 1)];
    else if (e.key === "ArrowUp") next = idx <= 0 ? trigger : opts[idx - 1];
    else if (e.key === "Home") next = opts[0];
    else if (e.key === "End") next = opts[opts.length - 1];
    else return;
    e.preventDefault();
    next?.focus();
  }, true);
}

function bindProfileDropdownOutsideCloser() {
  if (_profileDropdownOutsideBound || typeof document === "undefined" || typeof document.addEventListener !== "function") {
    return;
  }
  _profileDropdownOutsideBound = true;
  bindOutsideDismiss({
    isOpen: () => Boolean(_openProfileDropdownKey),
    isInside: (e) => {
      const host = typeof e?.target?.closest === "function"
        ? e.target.closest("[data-profile-dropdown-host]")
        : null;
      return Boolean(host && host.dataset?.profileDropdownHost === _openProfileDropdownKey);
    },
    onDismiss: () => {
      const prevKey = _openProfileDropdownKey;
      _openProfileDropdownKey = null;
      if (prevKey === "settings-language") {
        if (typeof renderSettingsLanguageDropdown === "function") renderSettingsLanguageDropdown();
      } else if (prevKey === "settings-midi-device") {
        if (typeof renderMidiDeviceDropdown === "function") renderMidiDeviceDropdown();
      } else if (prevKey === "category-progress-reset") {
        if (typeof renderCategoryProgressResetDropdown === "function") renderCategoryProgressResetDropdown();
      } else if (isFieldDropdownKey(prevKey)) {
        renderFieldDropdowns();
      } else {
        renderProfileAccountView();
      }
    }
  });
}

function buildDropdownChevronSVG() {
  return `<svg class="multi-dropdown-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`;
}

function formatMultiDropdownSummary(selectedItems, placeholderText) {
  if (!selectedItems || selectedItems.length === 0) {
    return { text: placeholderText, isPlaceholder: true };
  }
  if (selectedItems.length <= 2) {
    return { text: selectedItems.map(it => it.label).join(", "), isPlaceholder: false };
  }
  return {
    text: `${selectedItems[0].label}, ${selectedItems[1].label} (+${selectedItems.length - 2})`,
    isPlaceholder: false
  };
}

function renderProfileMultiDropdown({
  containerEl,
  key,
  options,
  selectedKeys,
  placeholderText,
  emptyTagsText,
  resetOption = null,
  onToggle,
  onReset = null
}) {
  if (!containerEl || typeof document === "undefined") return;
  bindProfileDropdownOutsideCloser();
  bindProfileDropdownKeyboard();
  const focusSnapshot = captureProfileDropdownFocus(containerEl, key);
  containerEl.dataset.profileDropdownHost = key;
  containerEl.innerHTML = "";

  const isOpen = _openProfileDropdownKey === key;
  const selectedSet = new Set(selectedKeys || []);
  const selectedOptions = options.filter(opt => selectedSet.has(opt.key));
  const summaryInfo = formatMultiDropdownSummary(selectedOptions, placeholderText);

  if (typeof document.createElement !== "function") return;

  const wrap = document.createElement("div");
  wrap.className = "multi-dropdown-wrap";

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = `account-select multi-dropdown-trigger${isOpen ? " is-open" : ""}`;
  trigger.dataset.dropdownTrigger = key;
  trigger.setAttribute?.("aria-haspopup", "listbox");
  trigger.setAttribute?.("aria-expanded", String(isOpen));
  const badgeHtml = selectedOptions.length > 0
    ? `<span class="multi-dropdown-count" title="${escapeHtml(tf("{n} ausgewählt", "{n} selected", { n: selectedOptions.length }))}">${selectedOptions.length}</span>`
    : "";
  trigger.innerHTML = `<span class="multi-dropdown-summary${summaryInfo.isPlaceholder ? " is-placeholder" : ""}">${escapeHtml(summaryInfo.text)}</span><span class="multi-dropdown-meta">${badgeHtml}${buildDropdownChevronSVG()}</span>`;
  trigger.addEventListener("click", (e) => {
    e?.stopPropagation?.();
    _openProfileDropdownKey = isOpen ? null : key;
    markProfileDropdownKeyboardOpen(e, key, !isOpen);
    renderProfileAccountView();
  });
  wrap.appendChild(trigger);

  const menu = document.createElement("div");
  menu.className = `multi-dropdown-menu${isOpen ? "" : " hidden"}`;
  menu.setAttribute?.("role", "listbox");
  menu.setAttribute?.("aria-multiselectable", "true");

  if (resetOption && typeof onReset === "function") {
    const isResetActive = Boolean(resetOption.isActive);
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = `multi-dropdown-option multi-dropdown-option-divider${isResetActive ? " is-selected" : ""}`;
    resetBtn.dataset.dropdownOption = resetOption.key;
    resetBtn.setAttribute?.("role", "option");
    resetBtn.setAttribute?.("tabindex", "-1");
    resetBtn.setAttribute?.("aria-selected", String(isResetActive));
    resetBtn.innerHTML = `<span class="multi-dropdown-check" aria-hidden="true">${isResetActive ? "✓" : ""}</span><span class="multi-dropdown-opt-text"><span>${escapeHtml(resetOption.label)}</span></span>`;
    resetBtn.addEventListener("click", (e) => {
      e?.stopPropagation?.();
      onReset();
    });
    menu.appendChild(resetBtn);
  }

  options.forEach(opt => {
    const isSel = selectedSet.has(opt.key);
    const optBtn = document.createElement("button");
    optBtn.type = "button";
    optBtn.className = `multi-dropdown-option${isSel ? " is-selected" : ""}`;
    optBtn.dataset.dropdownOption = opt.key;
    optBtn.setAttribute?.("role", "option");
    optBtn.setAttribute?.("tabindex", "-1");
    optBtn.setAttribute?.("aria-selected", String(isSel));
    const hintHtml = opt.hint ? `<span class="multi-dropdown-opt-hint">${escapeHtml(opt.hint)}</span>` : "";
    optBtn.innerHTML = `<span class="multi-dropdown-check" aria-hidden="true">${isSel ? "✓" : ""}</span><span class="multi-dropdown-opt-text"><span>${escapeHtml(opt.label)}</span>${hintHtml}</span>`;
    optBtn.addEventListener("click", (e) => {
      e?.stopPropagation?.();
      onToggle(opt.key);
    });
    menu.appendChild(optBtn);
  });

  wrap.appendChild(menu);
  containerEl.appendChild(wrap);

  const tagsRow = document.createElement("div");
  tagsRow.className = "multi-selected-tags";
  if (selectedOptions.length === 0) {
    const emptyEl = document.createElement("span");
    emptyEl.className = "multi-empty-note";
    emptyEl.textContent = emptyTagsText;
    tagsRow.appendChild(emptyEl);
  } else {
    selectedOptions.forEach(opt => {
      if (opt.fixed) {
        const fixedEl = document.createElement("span");
        fixedEl.className = "multi-selected-tag is-fixed";
        fixedEl.dataset.selectedBadge = opt.key;
        fixedEl.textContent = opt.label;
        tagsRow.appendChild(fixedEl);
        return;
      }
      const chipBtn = document.createElement("button");
      chipBtn.type = "button";
      chipBtn.className = "multi-selected-tag";
      chipBtn.dataset.dropdownRemove = opt.key;
      chipBtn.setAttribute?.("aria-label", tf("{item} entfernen", "Remove {item}", { item: opt.label }));
      chipBtn.innerHTML = `<span>${escapeHtml(opt.label)}</span><span class="multi-selected-remove" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg></span>`;
      chipBtn.addEventListener("click", (e) => {
        e?.stopPropagation?.();
        onToggle(opt.key);
      });
      tagsRow.appendChild(chipBtn);
    });
  }
  containerEl.appendChild(tagsRow);
  restoreProfileDropdownFocus(containerEl, key, focusSnapshot);
}

const PROFILE_EDIT_DROPDOWN_KEYS = new Set([
  "profile-role",
  "instruments",
  "focus",
  "profile-title"
]);
