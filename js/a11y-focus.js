// =====================================================
// FOKUS, SEITENTITEL & LISTENTASTEN (js/a11y-focus.js)
// =====================================================
// Bedienung mit Tastatur, Bildschirmleser und Sprachsteuerung über die ganze App (WCAG 2.1.1, 2.1.4, 2.4.1–2.4.3):
// - Seitenwechsel: Fenstertitel, Name der Ansicht und Fokus an deren Anfang (syncPageIdentity)
// - Neuaufbau: Werkzeuge, Wissen und Konto zeichnen sich nach fast jedem Tipp neu, der Fokus bleibt trotzdem am Knopf
// - Aufklapplisten: ↑/↓, Pos1, Ende, Escape; Weitertabben schließt sie
// - Sprunglink „Zum Inhalt“ und abschaltbare Einzeltasten
// - Namen und Zustände: setToggleActive, nameWithVisibleText (WCAG 2.5.3, 4.1.2)
"use strict";

// ---------- Namen & Zustände ----------
// Farbe und Ansage eines Umschalters gehören zusammen: nie nur die Klasse active setzen
function setToggleActive(btn, isActive) {
  btn?.classList?.toggle("active", Boolean(isActive));
  btn?.setAttribute?.("aria-pressed", String(Boolean(isActive)));
}

// Sprachsteuerung findet einen Knopf nur über das, was auf ihm steht. Weicht der ausführliche Name davon ab, kommt der
// sichtbare Text nach vorn („Dom. 7: Dominantseptakkord“).
function nameWithVisibleText(visible, name) {
  const plain = text => String(text || "").toLocaleLowerCase().replace(/[^\p{L}\p{N}♭♯]+/gu, " ").trim();
  const shown = String(visible || "").replace(/\s+/g, " ").trim();
  if (!plain(shown) || plain(name).includes(plain(shown))) return name;
  return name ? `${shown}: ${name}` : shown;
}

// ---------- Seitenwechsel ----------
let _currentPageKey = null;
let _pageFocusTimer = null;

// Eine „Seite“ ist die Ansicht samt Inhalt: Kategorie-Unterseiten und Querverweise im Wissen bleiben in derselben Ansicht
function getPageKey() {
  const view = state.currentView;
  const detail = state.activeKnowledgeDetail;
  const content = {
    category: [state.activeCategory, state.activeCategorySection],
    "category-help": [state.activeCategory],
    "exam-setup": [state.examSetupCategory],
    "path-detail": [state.learningPathViewId, getShownPathCheckResult() ? "check" : ""],
    "knowledge-detail": [detail?.kind, detail?.id || detail?.key]
  }[view] || [];
  return [view, ...content].join("|");
}

// Beim Wechsel mit Animation ist die alte Ansicht noch kurz zu sehen
function getActiveViewElement() {
  return document.querySelector("main:not(.hidden):not(.view-leaving)");
}

function getPageTitle() {
  if (state.currentView === "home") return "";
  const isArticle = state.currentView === "knowledge-detail" && state.activeKnowledgeDetail?.kind === "article";
  return (isArticle && state.knowledgeSub) || document.getElementById("headerMainTitle")?.textContent || "";
}

// Aufgerufen von state.updateHeaderSubtext(): Der Titel der Kopfzeile ist zugleich der Name der Ansicht
function syncPageIdentity() {
  const title = getPageTitle();
  document.title = title ? `${title} • Lauscher` : (getStaticI18nText("app.title") || "Lauscher");
  getActiveViewElement()?.setAttribute?.("aria-labelledby", "headerMainTitle subHeaderInfo");

  const pageKey = getPageKey();
  if (pageKey === _currentPageKey) return;
  const isStart = _currentPageKey === null;
  _currentPageKey = pageKey;
  if (isStart) return;
  // Den Fokusring nur nach Tastaturbedienung zeigen; danach ist der auslösende Knopf schon ausgeblendet
  const showRing = Boolean(document.activeElement?.matches?.(":focus-visible"));
  clearTimeout(_pageFocusTimer);
  _pageFocusTimer = setTimeout(() => settlePageFocus({ showRing, title }), 0);
}

// Ist der auslösende Knopf mit der alten Seite verschwunden, beginnt der Fokus am Anfang der neuen. Bleibt er stehen
// (Fußleiste, „Zurück“), wird die Seite nur angesagt. Wer selbst einen Fokus setzt (Prüfung, Fenster), hat Vorrang.
function settlePageFocus({ showRing = false, title = "" } = {}) {
  const view = getActiveViewElement();
  const active = document.activeElement;
  const isLost = isControlFocusLost(active) || Boolean(active.closest?.(".hidden, .modal-hidden, .view-leaving"));
  if (isLost) focusViewStart(view, { showRing });
  else if (view && view.id !== "viewExercise" && !view.contains(active) && !active.closest?.('[role="dialog"]')) announceForScreenReader(title);
}

// Die Ansicht selbst ist nur für diesen Moment fokussierbar, sonst bekäme sie bei jedem Tipp ins Leere den Fokus
function focusViewStart(view = getActiveViewElement(), { showRing = false } = {}) {
  if (!view) return;
  view.setAttribute("tabindex", "-1");
  view.addEventListener("blur", () => view.removeAttribute("tabindex"), { once: true });
  view.focus(showRing ? { preventScroll: true } : { preventScroll: true, focusVisible: false });
}

// ---------- Neuaufbau nach einem Tipp ----------
const VIEW_FOCUS_GUARD_SCOPE = 'main, [role="dialog"]';
// Übungen, Hörvergleich, Hörhilfe, inneres Hören und Schlussfrage steuern ihren Fokus selbst (rememberControlFocus bzw. eigene Regeln)
const VIEW_FOCUS_GUARD_EXEMPT = "#viewExercise, #hearingComparisonBackdrop, #listeningAidBackdrop, #innerHearingBackdrop, #endingQuizPane";
const VIEW_FOCUS_GUARD_KEYS = new Set(["Enter", " ", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"]);
// Sofort nach dem Neuaufbau und noch einmal, falls er auf Ton, Mikrofon oder eine Animation gewartet hat
const VIEW_FOCUS_GUARD_CHECKS_MS = [0, 350];
let _focusMovedByGuard = false;

function getControlSelector(el) {
  if (el?.id) return `#${CSS.escape(el.id)}`;
  const attr = Array.from(el?.attributes || []).find(a => a.name.startsWith("data-"));
  return attr ? `[${attr.name}="${CSS.escape(attr.value)}"]` : null;
}

function guardViewFocus(e) {
  const isPress = e.key === "Enter" || e.key === " ";
  if (e.type === "keydown") {
    // Der Knopf ist weg und der Fokus beim Nachbarn: Gehaltenes Enter darf dort nicht weiterlöschen
    if (_focusMovedByGuard && e.repeat && isPress) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if (!e.repeat) _focusMovedByGuard = false;
    if (!VIEW_FOCUS_GUARD_KEYS.has(e.key)) return;
  }
  const active = document.activeElement;
  const scope = active?.closest?.(VIEW_FOCUS_GUARD_SCOPE);
  if (!scope || active === scope || active.closest(VIEW_FOCUS_GUARD_EXEMPT)) return;
  // Textfelder geben ihren Fokus mit Enter bewusst ab
  if (/^(INPUT|SELECT|TEXTAREA)$/.test(active.tagName)) return;

  const popup = getPopupList(active);
  const triggerSelector = popup.menu?.contains(active) ? getControlSelector(popup.trigger) : null;
  const restoreFocus = rememberControlFocus(scope, { fallback: triggerSelector ? [triggerSelector] : [] });
  const pageKey = _currentPageKey;
  const selector = getControlSelector(active);
  VIEW_FOCUS_GUARD_CHECKS_MS.forEach(delay => setTimeout(() => {
    if (_currentPageKey !== pageKey || !scope.getClientRects().length || !restoreFocus()) return;
    _focusMovedByGuard = !selector || !document.activeElement?.matches(selector);
  }, delay));
}

// ---------- Aufklapplisten & Menüs ----------
// Muster: Auslöser mit aria-haspopup="listbox" | "menu" und aria-expanded, daneben im selben Rahmen die Liste
// (role="listbox" | "menu") mit Einträgen tabindex="-1". Listen ohne Auslöser (Sprachen) stehen immer offen.
const POPUP_LIST_SELECTOR = '[role="listbox"], [role="menu"]';
const POPUP_TRIGGER_SELECTOR = '[aria-haspopup="listbox"], [aria-haspopup="menu"]';

function getPopupList(el) {
  const ownMenu = el?.closest?.(POPUP_LIST_SELECTOR) || null;
  const ownTrigger = ownMenu ? null : el?.closest?.(POPUP_TRIGGER_SELECTOR) || null;
  const frame = (ownMenu || ownTrigger)?.parentElement;
  return {
    menu: ownMenu || frame?.querySelector?.(POPUP_LIST_SELECTOR) || null,
    trigger: ownTrigger || frame?.querySelector?.(POPUP_TRIGGER_SELECTOR) || null
  };
}

function getPopupOptions(menu) {
  return Array.from(menu?.querySelectorAll('[role="option"], [role^="menuitem"]') || [])
    .filter(opt => !opt.disabled && opt.getClientRects().length > 0);
}

function focusPopupOption(menu, { last = false } = {}) {
  const options = getPopupOptions(menu);
  const target = last ? options[options.length - 1] : options.find(opt => opt.getAttribute("aria-selected") === "true") || options[0];
  target?.focus({ preventScroll: true });
  target?.scrollIntoView?.({ block: "nearest" });
}

// Der Klick zeichnet Auslöser und Liste neu, deshalb danach am Merkmal wiederfinden
function openPopupList(trigger, options) {
  const selector = getControlSelector(trigger);
  if (trigger.getAttribute("aria-expanded") !== "true") trigger.click();
  const opened = trigger.isConnected ? trigger : (selector && document.querySelector(selector));
  focusPopupOption(getPopupList(opened).menu, options);
}

function closePopupList(trigger, { focusTrigger = false } = {}) {
  const selector = getControlSelector(trigger);
  if (trigger.getAttribute("aria-expanded") === "true") trigger.click();
  if (focusTrigger) (trigger.isConnected ? trigger : (selector && document.querySelector(selector)))?.focus({ preventScroll: true });
}

function handlePopupListKeys(e) {
  if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
  const { menu, trigger } = getPopupList(e.target);
  if (e.key === "Tab") {
    if (trigger) closePopupListAfterTab(trigger);
    return;
  }
  // Die Dropdowns in Konto und Zurücksetzen-Fenster bringen ihre Tasten selbst mit (bindProfileDropdownKeyboard)
  if ((!menu && !trigger) || e.target.closest("[data-profile-dropdown-host]")) return;
  const isOpen = !trigger || trigger.getAttribute("aria-expanded") === "true";
  const stop = () => { e.preventDefault(); e.stopPropagation(); };

  if (e.key === "Escape") {
    if (!trigger || !isOpen) return;
    stop();
    closePopupList(trigger, { focusTrigger: true });
    return;
  }
  if (trigger?.contains(e.target)) {
    const opensByPress = !isOpen && !e.repeat && (e.key === "Enter" || e.key === " ");
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && !opensByPress) return;
    stop();
    openPopupList(trigger, { last: e.key === "ArrowUp" });
    return;
  }
  const options = getPopupOptions(menu);
  const idx = options.indexOf(e.target.closest('[role="option"], [role^="menuitem"]'));
  const step = { ArrowDown: idx + 1, ArrowUp: idx - 1, Home: 0, End: options.length - 1 }[e.key];
  if (idx < 0 || step === undefined) return;
  stop();
  options[Math.max(0, Math.min(options.length - 1, step))]?.focus();
}

// Wer aus einer offenen Liste hinaustabbt, lässt sie nicht offen über dem Inhalt stehen
function closePopupListAfterTab(trigger) {
  setTimeout(() => {
    const active = document.activeElement;
    if (!trigger.isConnected || trigger.getAttribute("aria-expanded") !== "true" || trigger.parentElement?.contains(active)) return;
    const restoreFocus = rememberControlFocus(active?.closest?.(VIEW_FOCUS_GUARD_SCOPE));
    closePopupList(trigger);
    restoreFocus();
  }, 0);
}

// ---------- Einzeltasten ----------
// Buchstaben und Ziffern ohne Strg/Alt lösen auch Sprachsteuerung aus (WCAG 2.1.4) – deshalb abschaltbar.
// Betrifft das Klavier im Freien Spiel und die Antworttasten in „Stimmen heraushören“.
const KEY_SHORTCUTS_STORAGE_KEY = "lauschebaer_key_shortcuts_v1";
let _keyShortcutsEnabled = true;

function areKeyShortcutsEnabled() {
  return _keyShortcutsEnabled;
}

function setKeyShortcutsEnabled(enabled) {
  _keyShortcutsEnabled = Boolean(enabled);
  document.getElementById("keyShortcutsSwitch")?.setAttribute("aria-checked", String(_keyShortcutsEnabled));
  try {
    if (_keyShortcutsEnabled) localStorage.removeItem(KEY_SHORTCUTS_STORAGE_KEY);
    else localStorage.setItem(KEY_SHORTCUTS_STORAGE_KEY, "0");
  } catch (_) {}
}

/** Maus oder Trackpad sprechen für eine Tastatur. Am Handy verweist kein Text auf die Leertaste. */
function hasLikelyKeyboard() {
  return Boolean(window.matchMedia?.("(any-pointer: fine)")?.matches);
}

function getTapStartHint() {
  return hasLikelyKeyboard()
    ? tr("Tippe „▶ Abspielen“ oder drücke die Leertaste", "Tap “▶ Play” or press Spacebar")
    : tr("Tippe auf „▶ Abspielen“", "Tap “▶ Play”");
}

function getTapPadHint() {
  return hasLikelyKeyboard()
    ? tr("Tippe auf das Pad oder die Leertaste", "Tap the pad or press Spacebar")
    : tr("Tippe auf das Pad", "Tap the pad");
}

function initKeyShortcutsSetting() {
  try {
    _keyShortcutsEnabled = localStorage.getItem(KEY_SHORTCUTS_STORAGE_KEY) !== "0";
  } catch (_) {}
  const btn = document.getElementById("keyShortcutsSwitch");
  btn?.setAttribute("aria-checked", String(_keyShortcutsEnabled));
  btn?.addEventListener("click", () => setKeyShortcutsEnabled(!_keyShortcutsEnabled));
  // Am Handy ohne Maus oder Tastatur wäre der Schalter nur im Weg
  const showRow = () => document.getElementById("keyShortcutsRow")?.classList.remove("hidden");
  if (!_keyShortcutsEnabled || hasLikelyKeyboard()) showRow();
  else document.addEventListener("keydown", showRow, { once: true });
}

function initA11yFocus() {
  document.addEventListener("keydown", guardViewFocus, true);
  document.addEventListener("click", guardViewFocus, true);
  document.addEventListener("keydown", handlePopupListKeys, true);
  document.getElementById("skipToContentBtn")?.addEventListener("click", () => focusViewStart(undefined, { showRing: true }));
  initKeyShortcutsSetting();
}
