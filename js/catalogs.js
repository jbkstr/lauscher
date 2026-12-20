/**
 * Lauscher • Themes, Custom-Theme-Persistenz, Profil-Defaults & Musik-Kataloge
 * (Startseiten-Zitate `LAUSCHEBAER_QUOTES` liegen ko-lokalisiert in i18n/quotes.js.)
 */

"use strict";

const _mascotRotationState = {
  bags: {},
  lastIdx: {},
  slots: {},
  lastMetalMode: null,
  ambientTimerId: null
};

function isMetalMascotThemeActive() {
  if (typeof document !== "undefined" && document.documentElement) {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr) return attr === "metal";
  }
  if (typeof state !== "undefined" && state?.settings?.theme) {
    return state.settings.theme === "metal";
  }
  return false;
}

function normalizeMascotMoodKey(mood = "idle") {
  if (mood === "logo") return "logo";
  if (mood === "happy" || mood === "listening" || mood === "awaiting" || mood === "question" || mood === "thinking" || mood === "break") {
    return mood;
  }
  return "idle";
}

function getMascotVariantsForMood(mood = "idle") {
  const key = normalizeMascotMoodKey(mood);
  if (isMetalMascotThemeActive()) {
    const metalMap = (typeof LAUSCHER_MASCOT_METAL_VARIANTS !== "undefined" && LAUSCHER_MASCOT_METAL_VARIANTS)
      ? LAUSCHER_MASCOT_METAL_VARIANTS
      : null;
    if (metalMap) {
      const lookupKey = key === "logo" ? "listening" : key;
      const metalList = Array.isArray(metalMap[lookupKey]) ? metalMap[lookupKey].filter(Boolean) : [];
      if (metalList.length > 0) return metalList;
      const metalFallback = Array.isArray(metalMap.idle) ? metalMap.idle.filter(Boolean) : [];
      if (metalFallback.length > 0) return metalFallback;
    }
  }
  const map = (typeof LAUSCHER_MASCOT_DATA_URIS !== "undefined" && LAUSCHER_MASCOT_DATA_URIS) ? LAUSCHER_MASCOT_DATA_URIS : null;
  const variantsMap = (typeof LAUSCHER_MASCOT_VARIANTS !== "undefined" && LAUSCHER_MASCOT_VARIANTS) ? LAUSCHER_MASCOT_VARIANTS : null;
  if (key === "logo") {
    const logoUri = map?.logo || map?.listening || map?.idle || "";
    return logoUri ? [logoUri] : [];
  }
  const list = variantsMap && Array.isArray(variantsMap[key]) ? variantsMap[key].filter(Boolean) : [];
  if (list.length > 0) return list;
  if (!map) return [];
  const fallback = map[key]
    || (key === "awaiting" ? map.thinking : "")
    || (key === "thinking" ? map.awaiting : "")
    || (key === "listening" ? map.logo : "")
    || map.idle
    || map.question
    || "";
  return fallback ? [fallback] : [];
}

// HD-Posen (samples/mascot-hd-bundle.js, 384 px aus den Gemini-Originalen) für große Anzeigen.
// Die kleinen 168-px-Posen reichen bis ~56 CSS-px auf 3×-Displays (Tutorial);
// diese Slots (inkl. Übungsbühnen-Sticker „stage“ & Einsing-Bühne „warmup“) ziehen ihre Posen
// aus dem HD-Pool, sobald er geladen ist und die Stimmung dort vorkommt.
const MASCOT_HD_SLOTS = new Set(["hero", "space", "stage", "warmup", "break", "welcomeGreet", "dailyRound", "homework"]);
let _mascotHdBundleLoad = null;
let _mascotMetalBundleLoad = null;

function isMascotMetalBundleReady() {
  return typeof LAUSCHER_MASCOT_METAL_VARIANTS !== "undefined" && Boolean(LAUSCHER_MASCOT_METAL_VARIANTS);
}

// Lädt das Metal-Maskottchen-Bundle erst, wenn das Metal-Theme aktiv ist oder gewählt wird
// (im Mobile-Bundle ist es bereits eingebettet). Bis dahin dienen Standard-Posen als sofortiger Fallback.
function loadMascotMetalBundle() {
  if (isMascotMetalBundleReady()) return Promise.resolve(true);
  if (_mascotMetalBundleLoad) return _mascotMetalBundleLoad;
  const placeholder = typeof document !== "undefined"
    ? document.querySelector('script[data-lazy-mascot="metal"][data-lazy-src]')
    : null;
  if (!placeholder) return Promise.resolve(false);
  _mascotMetalBundleLoad = new Promise(resolve => {
    const script = document.createElement("script");
    script.src = placeholder.getAttribute("data-lazy-src");
    script.async = true;
    script.onload = () => {
      const ok = isMascotMetalBundleReady();
      if (!ok) _mascotMetalBundleLoad = null;
      if (ok && isMetalMascotThemeActive()) {
        refreshAllVisibleMascotsForTheme(true);
      }
      resolve(ok);
    };
    script.onerror = () => {
      _mascotMetalBundleLoad = null;
      resolve(false);
    };
    document.head.appendChild(script);
  });
  return _mascotMetalBundleLoad;
}

function isMascotHdBundleReady() {
  return typeof LAUSCHER_MASCOT_HD_VARIANTS !== "undefined";
}

function getMascotHdVariantsForMood(key) {
  if (key === "logo" || !isMascotHdBundleReady()) return [];
  const map = isMetalMascotThemeActive()
    ? (typeof LAUSCHER_MASCOT_METAL_HD_VARIANTS !== "undefined" ? LAUSCHER_MASCOT_METAL_HD_VARIANTS : null)
    : LAUSCHER_MASCOT_HD_VARIANTS;
  return map && Array.isArray(map[key]) ? map[key].filter(Boolean) : [];
}

function wantsMascotHd(options) {
  return Boolean(options?.hd || (options?.slot && MASCOT_HD_SLOTS.has(options.slot)));
}

// Lädt das HD-Bundle im Hintergrund nach (im Mobile-Bundle ist es schon eingebettet) und tauscht danach
// die sichtbaren großen Maskottchen gegen HD-Posen derselben Stimmung.
function loadMascotHdBundle() {
  if (isMascotHdBundleReady()) return Promise.resolve(true);
  if (_mascotHdBundleLoad) return _mascotHdBundleLoad;
  const placeholder = typeof document !== "undefined"
    ? document.querySelector('script[data-lazy-mascot="hd"][data-lazy-src]')
    : null;
  if (!placeholder) return Promise.resolve(false);
  _mascotHdBundleLoad = new Promise(resolve => {
    const script = document.createElement("script");
    script.src = placeholder.getAttribute("data-lazy-src");
    script.async = true;
    script.onload = () => {
      const ok = isMascotHdBundleReady();
      if (!ok) _mascotHdBundleLoad = null;
      if (ok) refreshVisibleHdMascots();
      resolve(ok);
    };
    script.onerror = () => {
      _mascotHdBundleLoad = null;
      resolve(false);
    };
    document.head.appendChild(script);
  });
  return _mascotHdBundleLoad;
}

function refreshVisibleHdMascots() {
  if (typeof document === "undefined") return;
  const specs = [
    { id: "heroMascotSvg", slot: "hero", mood: "idle" },
    { id: "spaceMascotSvg", slot: "space", mood: "idle" },
    { id: "stageMascotWrap", slot: "stage", mood: "idle" },
    { id: "warmupMascotWrap", slot: "warmup", mood: "idle" },
    { id: "breakReminderMascot", slot: "break", mood: "break" },
    { id: "welcomeGreetMascot", slot: "welcomeGreet", mood: "happy" },
    { id: "dailyRoundMascot", slot: "dailyRound", mood: "idle" },
    { id: "homeworkStartMascot", slot: "homework", mood: "happy" }
  ];
  specs.forEach(({ id, slot, mood }) => {
    const el = document.getElementById(id);
    if (!el || !el.innerHTML.trim()) return;
    const curMood = el.querySelector?.("svg[data-mascot-mood]")?.getAttribute("data-mascot-mood") || mood;
    rotateMascotSlot(el, curMood, { slot, forceRotate: true, animate: true });
  });
}

function pickNextMascotVariantIndex(bagKey, count) {
  if (count <= 1) return 0;
  let bag = _mascotRotationState.bags[bagKey];
  if (!Array.isArray(bag) || bag.length === 0) {
    bag = [];
    for (let i = 0; i < count; i++) bag.push(i);
    // Fisher-Yates-Shuffle für gleichmäßige Abwechslung ohne Wiederholungs-Cluster
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = bag[i];
      bag[i] = bag[j];
      bag[j] = tmp;
    }
    const prev = _mascotRotationState.lastIdx[bagKey];
    if (Number.isInteger(prev) && bag[bag.length - 1] === prev && bag.length > 1) {
      const swapIdx = Math.floor(Math.random() * (bag.length - 1));
      const tmp = bag[bag.length - 1];
      bag[bag.length - 1] = bag[swapIdx];
      bag[swapIdx] = tmp;
    }
    _mascotRotationState.bags[bagKey] = bag;
  }
  const picked = bag.pop();
  _mascotRotationState.lastIdx[bagKey] = picked;
  return picked;
}

function resetMascotSlot(slotName) {
  if (slotName && _mascotRotationState.slots[slotName]) {
    delete _mascotRotationState.slots[slotName];
  }
}

function getMascotAssetUri(mood = "idle", options = null) {
  const key = normalizeMascotMoodKey(mood);
  const useMetal = isMetalMascotThemeActive();
  const hdVariants = wantsMascotHd(options) ? getMascotHdVariantsForMood(key) : [];
  const useHd = hdVariants.length > 0;
  const variants = useHd ? hdVariants : getMascotVariantsForMood(key);
  const effectiveMetal = useMetal && (useHd
    ? (typeof LAUSCHER_MASCOT_METAL_HD_VARIANTS !== "undefined" && Boolean(LAUSCHER_MASCOT_METAL_HD_VARIANTS))
    : isMascotMetalBundleReady());
  if (variants.length === 0) return "";
  if (variants.length === 1) {
    if (options?.slot) {
      _mascotRotationState.slots[options.slot] = { mood: key, uri: variants[0], idx: 0, isMetal: effectiveMetal, isHd: useHd };
    }
    return variants[0];
  }

  const slotName = options?.slot || null;
  const keepIfSameMood = Boolean(options?.keepIfSameMood);
  const forceRotate = Boolean(options?.forceRotate);

  if (slotName && keepIfSameMood && !forceRotate) {
    const existing = _mascotRotationState.slots[slotName];
    if (existing && existing.mood === key && existing.isMetal === effectiveMetal && existing.isHd === useHd && existing.uri) {
      return existing.uri;
    }
  }

  const bagKey = (useHd ? "hd:" : "") + (effectiveMetal ? "metal:" : "std:") + key;
  const idx = pickNextMascotVariantIndex(bagKey, variants.length);
  const uri = variants[idx] || variants[0];
  if (slotName) {
    _mascotRotationState.slots[slotName] = { mood: key, uri, idx, isMetal: effectiveMetal, isHd: useHd };
  }
  return uri;
}

function refreshAllVisibleMascotsForTheme(force = false) {
  const nextMetal = isMetalMascotThemeActive();
  if (nextMetal && !isMascotMetalBundleReady()) {
    loadMascotMetalBundle();
  }
  if (!force && _mascotRotationState.lastMetalMode === nextMetal) return;
  _mascotRotationState.lastMetalMode = nextMetal;
  _mascotRotationState.slots = {};
  if (typeof document === "undefined") return;

  const slotSpecs = [
    { id: "heroMascotSvg", slot: "hero", defaultMood: "idle" },
    { id: "spaceMascotSvg", slot: "space", defaultMood: "idle" },
    { id: "stageMascotWrap", slot: "stage", defaultMood: "idle" },
    { id: "warmupMascotWrap", slot: "warmup", defaultMood: "idle" },
    { id: "breakReminderMascot", slot: "break", defaultMood: "break" },
    { id: "welcomeGreetMascot", slot: "welcomeGreet", defaultMood: "happy" },
    { id: "dailyRoundMascot", slot: "dailyRound", defaultMood: "idle" },
    { id: "homeworkStartMascot", slot: "homework", defaultMood: "happy" }
  ];

  slotSpecs.forEach(({ id, slot, defaultMood }) => {
    const el = document.getElementById(id);
    if (!el || !el.innerHTML.trim()) return;
    const curSvg = typeof el.querySelector === "function" ? el.querySelector("svg[data-mascot-mood]") : null;
    const mood = curSvg?.getAttribute("data-mascot-mood") || defaultMood;
    rotateMascotSlot(el, mood, { slot, forceRotate: true, animate: true });
  });

  // Großer Lauschebär auf der ersten Seite des Willkommens-Assistenten (Startbildschirm-Posen)
  const welcomeLang = document.getElementById("welcomeLangMascot");
  if (welcomeLang && welcomeLang.innerHTML.trim()) renderSplashMascotInto(welcomeLang);
}

// Größe der Maskottchen-Slots, falls sie beim Einsetzen noch nicht gelayoutet sind (Ansicht noch verborgen)
const MASCOT_FX_FALLBACK_SIZES = Object.freeze({ hero: 92, stage: 64, warmup: 64 });

function rotateMascotSlot(elOrId, mood = "idle", options = null) {
  const el = typeof elOrId === "string" ? document.getElementById(elOrId) : elOrId;
  if (!el) return false;
  const slotName = options?.slot || (typeof elOrId === "string" ? elOrId : null);
  const prevUri = slotName ? _mascotRotationState.slots[slotName]?.uri : null;
  const html = getMascotSVG(mood, { ...(options || {}), slot: slotName });
  const nextUri = slotName ? _mascotRotationState.slots[slotName]?.uri : null;
  const changed = !prevUri || prevUri !== nextUri || !el.innerHTML;
  if (changed) {
    el.innerHTML = html;
    if (options?.animate !== false) {
      el.classList?.remove("mascot-pose-swap");
      void el.offsetWidth;
      el.classList?.add("mascot-pose-swap");
    }
    // Gezeichnete Zeichen: Startseite = Notenfaden ins Ohr, Bühnen-Sticker = Tuschebögen; Frage = Haken
    if (nextUri) {
      renderMascotFx(el, normalizeMascotMoodKey(mood), nextUri, {
        variant: slotName === "hero" ? "notes" : "arcs",
        size: MASCOT_FX_FALLBACK_SIZES[slotName] || 0
      });
    }
  }
  return changed;
}

function startMascotAmbientRotation() {
  if (_mascotRotationState.ambientTimerId !== null) return;
  _mascotRotationState.ambientTimerId = setInterval(() => {
    if (typeof document === "undefined" || document.hidden) return;
    if (typeof state === "undefined") return;

    const breakModal = document.getElementById("breakReminderBackdrop");
    if (breakModal && !breakModal.classList.contains("modal-hidden")) {
      rotateMascotSlot("breakReminderMascot", "break", { slot: "break", forceRotate: true });
      return;
    }

    const welcomeEl = document.getElementById("welcomeOnboarding");
    if (welcomeEl && !welcomeEl.classList.contains("hidden")) return;

    if (state.currentView === "home") {
      const homeMood = Math.random() < 0.22 ? (Math.random() < 0.5 ? "listening" : "happy") : "idle";
      rotateMascotSlot("heroMascotSvg", homeMood, { slot: "hero", forceRotate: true });
    } else if (state.currentView === "space") {
      rotateMascotSlot("spaceMascotSvg", "idle", { slot: "space", forceRotate: true });
    }
  }, 15000);
}

// Großer, freigestellter Lauschebär wie im Startbildschirm: lauschende Posen in 576 px aus
// samples/mascot-splash-bundle.js (lädt früh, ist also schon beim Erststart scharf), mit Notenfaden ins Ohr (js/mascot-fx.js).
// Genutzt von der ersten Seite des Willkommens-Assistenten (#welcomeLangMascot); den Startbildschirm selbst
// füllt das Inline-Skript in index.html, bevor dieses Skript lädt. Die Pose bleibt je Look fest, damit sie
// beim Zurückblättern nicht wechselt. Ohne Datei springt eine kleine lauschende Pose ein (.is-lowres).
const _splashMascotPoseIndex = {};

function getSplashMascotPose() {
  const bundle = typeof LAUSCHER_MASCOT_SPLASH !== "undefined" ? LAUSCHER_MASCOT_SPLASH : null;
  if (!bundle) return null;
  const look = isMetalMascotThemeActive() && Array.isArray(bundle.metal) && bundle.metal.length > 0 ? "metal" : "standard";
  const pool = Array.isArray(bundle[look]) ? bundle[look].filter(p => p && p.src) : [];
  if (pool.length === 0) return null;
  if (!Number.isInteger(_splashMascotPoseIndex[look]) || !pool[_splashMascotPoseIndex[look]]) {
    _splashMascotPoseIndex[look] = Math.floor(Math.random() * pool.length);
  }
  return pool[_splashMascotPoseIndex[look]];
}

function renderSplashMascotInto(host) {
  if (!host) return false;
  const pose = getSplashMascotPose();
  if (!pose) {
    const uri = getMascotAssetUri("listening");
    if (!uri) return false;
    host.classList.add("is-lowres");
    host.innerHTML = `<img class="splash-mascot-img" src="${uri}" alt="" draggable="false">`;
    return true;
  }
  host.classList.remove("is-lowres");
  host.innerHTML = `<img class="splash-mascot-img" src="${pose.src}" alt="" draggable="false">`;
  renderSplashMascotFx(host, pose.wave);
  return true;
}

function hydrateMascotStaticSlots() {
  // index.html setzt die HD-Pose aus samples/mascot-splash-bundle.js schon direkt nach dem Splash ein.
  // Fehlt sie (Datei nicht geladen), springt hier eine kleine lauschende Pose in reduzierter Größe ein.
  const splashMascot = document.querySelector("#startupSplash .splash-mascot");
  const listenUri = splashMascot && !splashMascot.querySelector("img") ? getMascotAssetUri("listening") : "";
  if (splashMascot && listenUri) {
    splashMascot.classList.add("is-lowres");
    splashMascot.innerHTML = `<img class="splash-mascot-img" src="${listenUri}" alt="" draggable="false">`;
  }
}

function getMascotSVG(mood = "idle", options = null) {
  const artUri = getMascotAssetUri(mood, options);

  // Stimmungszeichen (Bögen, Frage-Haken) liegen nicht im Bild, sondern in einer eigenen Ebene
  // darüber (renderMascotFx in js/mascot-fx.js, aufgerufen von rotateMascotSlot) – ohne Sticker-Stanzkante.
  if (artUri) {
    return `
      <svg width="58" height="58" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" data-mascot-mood="${escapeHtml(mood)}">
        <image href="${artUri}" x="2" y="2" width="60" height="60" preserveAspectRatio="xMidYMid meet"/>
      </svg>
    `;
  }

  // Fallback-Vektorgrafik falls mascot-bundle.js im isolierten Test nicht geladen wurde
  const earLeftRotate = mood === "question"
    ? "rotate(-10 16.5 16)"
    : (mood === "listening" || mood === "happy" ? "rotate(-5 16.5 16)" : (mood === "awaiting" ? "rotate(-8 16.5 16)" : ""));
  const earRightRotate = mood === "listening"
    ? "rotate(9 47.5 16)"
    : (mood === "awaiting" || mood === "happy" ? "rotate(5 47.5 16)" : "");

  return `
    <svg width="58" height="58" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" data-mascot-mood="${escapeHtml(mood)}">
      <g transform="${earLeftRotate}">
        <path d="M10.5 20.5 C7.5 14.5, 11.2 8.2, 17.5 8.8 C21.5 9.2, 24.5 12.2, 24.2 16.5 Z" fill="#41495E"/>
        <circle cx="16.4" cy="15.6" r="4.1" fill="#FFAA84"/>
      </g>
      <g transform="${earRightRotate}">
        <path d="M39.8 16.5 C39.5 12.2, 42.5 9.2, 46.5 8.8 C52.8 8.2, 56.5 14.5, 53.5 20.5 Z" fill="#41495E"/>
        <circle cx="47.6" cy="15.6" r="4.1" fill="#FFAA84"/>
      </g>
      <ellipse cx="32" cy="31" rx="20" ry="16" fill="#BAC6BE"/>
      <ellipse cx="22.4" cy="30.6" rx="7.2" ry="5.5" transform="rotate(-10 22.4 30.6)" fill="#41495E"/>
      <ellipse cx="41.6" cy="30.6" rx="7.2" ry="5.5" transform="rotate(10 41.6 30.6)" fill="#41495E"/>
      <ellipse cx="32" cy="37.4" rx="6.4" ry="5.0" fill="#F6F4EE"/>
      <ellipse cx="32" cy="34.6" rx="2.7" ry="1.95" fill="#1E2536"/>
    </svg>
  `;
}

const VISUAL_PREFS_STORAGE_KEY = "lauschebaer_visual_prefs_v1";
const CUSTOM_THEMES_STORAGE_KEY = "lauschebaer_custom_themes_v1";
const VALID_APPEARANCES = ["light", "dark", "system"];
const VALID_THEMES = ["waldlichtung", "morgentau", "abenddaemmerung", "ambient", "metal", "konzertsaal", "mitternacht", "analogstudio", "klangkosmos"];
const CUSTOM_THEME_SLOT_IDS = ["custom_1", "custom_2", "custom_3"];
const ALL_VALID_THEMES = [...VALID_THEMES, ...CUSTOM_THEME_SLOT_IDS];

const CUSTOM_THEME_COLOR_FIELDS = [
  { key: "bgBase",       de: "Hintergrund",       en: "Background",       def: "#FAF7F2" },
  { key: "surfaceWhite", de: "Karten & Felder",   en: "Cards & Panels",   def: "#FFFFFF" },
  { key: "surfaceWarm",  de: "Nebenfläche",       en: "Secondary Fill",   def: "#F3EFE6" },
  { key: "surfaceHover", de: "Hover-Fläche",      en: "Hover Surface",    def: "#EAE4D7" },
  { key: "raccoonDark",  de: "Haupttext & Icons", en: "Main Text & Icons", def: "#3D405B" },
  { key: "raccoonMid",   de: "Nebentext",         en: "Secondary Text",   def: "#5E6278" },
  { key: "sage",         de: "Salbei (Fläche)",   en: "Sage (Fill)",      def: "#B8E0C8" },
  { key: "sageStrong",   de: "Salbei (Schrift)",  en: "Sage (Text)",      def: "#2E6F4E" },
  { key: "peach",        de: "Pfirsich (Fläche)", en: "Peach (Fill)",     def: "#FFD6BA" },
  { key: "peachStrong",  de: "Pfirsich (Schrift)", en: "Peach (Text)",    def: "#9C4A1A" },
  { key: "lilac",        de: "Flieder (Fläche)",  en: "Lilac (Fill)",     def: "#DCD3FF" },
  { key: "lilacStrong",  de: "Flieder (Schrift)", en: "Lilac (Text)",     def: "#4A3B8C" },
  { key: "statusOk",     de: "Status Richtig",    en: "Status Correct",   def: "#48A878" },
  { key: "statusWarn",   de: "Status Warnung",    en: "Status Warning",   def: "#E58C3A" },
  { key: "statusErr",    de: "Status Fehler",     en: "Status Error",     def: "#D96B6B" },
  { key: "borderStrong", de: "Rahmen & Linien",   en: "Borders & Lines",  def: "rgba(61, 64, 91, 0.22)" }
];

const CUSTOM_THEME_MANAGED_CSS_VARS = [
  "--bg-base", "--surface-white", "--surface-card", "--surface-warm", "--surface-soft", "--surface-hover",
  "--sage", "--sage-soft", "--sage-strong",
  "--peach", "--peach-soft", "--peach-strong",
  "--lilac", "--lilac-soft", "--lilac-strong",
  "--icon-ink", "--raccoon-dark", "--raccoon-mid", "--raccoon-muted", "--text-muted",
  "--border-soft", "--border-strong", "--tint-subtle", "--tint-subtle-soft",
  "--btn-primary-bg", "--btn-primary-fg", "--on-strong-accent", "--on-error-accent",
  "--mute-bg", "--mute-border", "--dot-idle-bg",
  "--piano-white-active-bg", "--piano-white-active-ink",
  "--piano-black-bg-top", "--piano-black-bg-bottom", "--piano-black-border",
  "--piano-black-out-bg", "--piano-black-out-border", "--piano-black-solfege-bg", "--piano-black-solfege-ink",
  "--key-wrong-bg", "--key-wrong-ink", "--backdrop-scrim",
  "--status-ok", "--status-warn", "--status-err",
  "--status-ok-text", "--status-warn-text", "--status-err-text",
  "--shadow-card", "--shadow-float"
];

const CUSTOM_THEME_TEMPLATES = {
  "waldlichtung-light": {
    bgBase: "#FAF7F2", surfaceWhite: "#FFFFFF", surfaceWarm: "#F3EFE6", surfaceHover: "#EAE4D7",
    raccoonDark: "#3D405B", raccoonMid: "#5E6278",
    sage: "#B8E0C8", sageStrong: "#2E6F4E",
    peach: "#FFD6BA", peachStrong: "#9C4A1A",
    lilac: "#DCD3FF", lilacStrong: "#4A3B8C",
    statusOk: "#48A878", statusWarn: "#E58C3A", statusErr: "#D96B6B",
    borderStrong: "rgba(61, 64, 91, 0.22)"
  },
  "waldlichtung-dark": {
    bgBase: "#212329", surfaceWhite: "#2B2E36", surfaceWarm: "#343842", surfaceHover: "#3F4451",
    raccoonDark: "#ECEDF3", raccoonMid: "#B8BDCB",
    sage: "#385E4C", sageStrong: "#8FD7B0",
    peach: "#6B4737", peachStrong: "#FFC099",
    lilac: "#4B4173", lilacStrong: "#CABEFF",
    statusOk: "#5EC290", statusWarn: "#F09C52", statusErr: "#E67E7E",
    borderStrong: "rgba(236, 237, 243, 0.22)"
  },
  "morgentau-light": {
    bgBase: "#F3F8FA", surfaceWhite: "#FFFFFF", surfaceWarm: "#E7F0F4", surfaceHover: "#DCE8EE",
    raccoonDark: "#2E3B4E", raccoonMid: "#536378",
    sage: "#B5DCE8", sageStrong: "#1F6074",
    peach: "#F9DFC6", peachStrong: "#944F1E",
    lilac: "#C8D3F5", lilacStrong: "#39488E",
    statusOk: "#3B98AE", statusWarn: "#DC8541", statusErr: "#D6666D",
    borderStrong: "rgba(46, 59, 78, 0.22)"
  },
  "morgentau-dark": {
    bgBase: "#1E232A", surfaceWhite: "#272E37", surfaceWarm: "#303844", surfaceHover: "#3B4452",
    raccoonDark: "#E8EEF4", raccoonMid: "#B4C0CE",
    sage: "#315663", sageStrong: "#87D4E6",
    peach: "#684B39", peachStrong: "#F7C79E",
    lilac: "#424B74", lilacStrong: "#B8C6FF",
    statusOk: "#59B9CE", statusWarn: "#EC9854", statusErr: "#E47B82",
    borderStrong: "rgba(232, 238, 244, 0.22)"
  },
  "abenddaemmerung-light": {
    bgBase: "#F7F4F8", surfaceWhite: "#FFFFFF", surfaceWarm: "#EFEAF2", surfaceHover: "#E5DDE9",
    raccoonDark: "#3E354F", raccoonMid: "#635875",
    sage: "#BFE0D4", sageStrong: "#276852",
    peach: "#F5CDC4", peachStrong: "#933E30",
    lilac: "#D8C7F5", lilacStrong: "#533688",
    statusOk: "#3F9E78", statusWarn: "#DF7B57", statusErr: "#D5636E",
    borderStrong: "rgba(62, 53, 79, 0.22)"
  },
  "abenddaemmerung-dark": {
    bgBase: "#22202A", surfaceWhite: "#2C2936", surfaceWarm: "#353141", surfaceHover: "#403C4E",
    raccoonDark: "#ECE9F4", raccoonMid: "#BCB6CB",
    sage: "#355B4E", sageStrong: "#8ED4BA",
    peach: "#6B423B", peachStrong: "#F9B8AC",
    lilac: "#4E3E73", lilacStrong: "#CDB8FF",
    statusOk: "#5EC09B", statusWarn: "#ED8D69", statusErr: "#E67984",
    borderStrong: "rgba(236, 233, 244, 0.22)"
  },
  "ambient-light": {
    bgBase: "#F4F5F7", surfaceWhite: "#FFFFFF", surfaceWarm: "#EBEDF1", surfaceHover: "#E0E3E9",
    raccoonDark: "#23272F", raccoonMid: "#4A505C",
    sage: "#CFE0D8", sageStrong: "#2F6150",
    peach: "#EADBC8", peachStrong: "#85501F",
    lilac: "#CED8E8", lilacStrong: "#34527E",
    statusOk: "#3F9A72", statusWarn: "#D98A3D", statusErr: "#D06868",
    borderStrong: "rgba(35, 39, 47, 0.22)"
  },
  "ambient-dark": {
    bgBase: "#16181C", surfaceWhite: "#1F2228", surfaceWarm: "#282C33", surfaceHover: "#323740",
    raccoonDark: "#E3E6EB", raccoonMid: "#B2B8C2",
    sage: "#2F4A40", sageStrong: "#92CDB4",
    peach: "#5A4634", peachStrong: "#E7C39C",
    lilac: "#34445E", lilacStrong: "#A9C3E6",
    statusOk: "#5FBF94", statusWarn: "#E69A55", statusErr: "#E17C7C",
    borderStrong: "rgba(227, 230, 235, 0.22)"
  },
  "metal-dark": {
    bgBase: "#090A0D", surfaceWhite: "#121419", surfaceWarm: "#191C22", surfaceHover: "#232730",
    raccoonDark: "#ECEFF4", raccoonMid: "#A3ABB8",
    sage: "#1D3B54", sageStrong: "#6BB4EA",
    peach: "#4D1922", peachStrong: "#EB6A78",
    lilac: "#232733", lilacStrong: "#A6B0C2",
    statusOk: "#46B884", statusWarn: "#E58C45", statusErr: "#E65A68",
    borderStrong: "rgba(255, 255, 255, 0.24)"
  }
};

function clampByte(n) {
  return Math.max(0, Math.min(255, Math.round(Number(n) || 0)));
}

function clampAlpha(a) {
  const num = Number(a);
  if (!Number.isFinite(num)) return 1;
  return Math.max(0, Math.min(1, Math.round(num * 100) / 100));
}

function parseCssColorToRgba(input, fallback = "#FAF7F2") {
  const raw = String(input || "").trim();
  const shortHex = raw.match(/^#([0-9a-f]{3})$/i);
  if (shortHex) {
    const h = shortHex[1];
    return {
      r: parseInt(h[0] + h[0], 16),
      g: parseInt(h[1] + h[1], 16),
      b: parseInt(h[2] + h[2], 16),
      a: 1
    };
  }
  const hex6 = raw.match(/^#([0-9a-f]{6})$/i);
  if (hex6) {
    const h = hex6[1];
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16),
      a: 1
    };
  }
  const hex8 = raw.match(/^#([0-9a-f]{8})$/i);
  if (hex8) {
    const h = hex8[1];
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16),
      a: clampAlpha(parseInt(h.slice(6, 8), 16) / 255)
    };
  }
  const rgbMatch = raw.match(/^rgba?\(\s*([+-]?\d+(?:\.\d+)?)\s*,\s*([+-]?\d+(?:\.\d+)?)\s*,\s*([+-]?\d+(?:\.\d+)?)(?:\s*,\s*([+-]?\d*(?:\.\d+)?%?))?\s*\)$/i);
  if (rgbMatch) {
    let a = 1;
    if (rgbMatch[4] !== undefined) {
      a = rgbMatch[4].endsWith("%") ? parseFloat(rgbMatch[4]) / 100 : parseFloat(rgbMatch[4]);
    }
    return {
      r: clampByte(rgbMatch[1]),
      g: clampByte(rgbMatch[2]),
      b: clampByte(rgbMatch[3]),
      a: clampAlpha(a)
    };
  }
  if (raw !== fallback && fallback) {
    return parseCssColorToRgba(fallback, "#FAF7F2");
  }
  return { r: 250, g: 247, b: 242, a: 1 };
}

function rgbaToExplicitString(rgba) {
  const r = clampByte(rgba?.r);
  const g = clampByte(rgba?.g);
  const b = clampByte(rgba?.b);
  const a = clampAlpha(rgba?.a);
  return `rgba(${r}, ${g}, ${b}, ${a.toFixed(2)})`;
}

function rgbaToCssString(rgba) {
  const r = clampByte(rgba?.r);
  const g = clampByte(rgba?.g);
  const b = clampByte(rgba?.b);
  const a = clampAlpha(rgba?.a);
  if (a >= 0.995) {
    return rgbaToHex({ r, g, b, a: 1 }, false);
  }
  return `rgba(${r}, ${g}, ${b}, ${Number(a.toFixed(2))})`;
}

function rgbaToHex(rgba, includeAlpha = false) {
  const toHex = (v) => clampByte(v).toString(16).toUpperCase().padStart(2, "0");
  const base = `#${toHex(rgba?.r)}${toHex(rgba?.g)}${toHex(rgba?.b)}`;
  if (!includeAlpha) return base;
  return base + toHex(Math.round(clampAlpha(rgba?.a) * 255));
}

function rgbToHsv(rgba) {
  const r = clampByte(rgba?.r) / 255;
  const g = clampByte(rgba?.g) / 255;
  const b = clampByte(rgba?.b) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d > 0.00001) {
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  const s = max === 0 ? 0 : d / max;
  const v = max;
  return {
    h: Math.round(h * 360) % 360,
    s: Math.round(s * 100),
    v: Math.round(v * 100)
  };
}

function hsvToRgb(hsv) {
  const h = (((Number(hsv?.h) || 0) % 360) + 360) % 360;
  const s = Math.max(0, Math.min(100, Number(hsv?.s) || 0)) / 100;
  const v = Math.max(0, Math.min(100, Number(hsv?.v) || 0)) / 100;
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let rp = 0, gp = 0, bp = 0;
  if (h < 60) { rp = c; gp = x; }
  else if (h < 120) { rp = x; gp = c; }
  else if (h < 180) { gp = c; bp = x; }
  else if (h < 240) { gp = x; bp = c; }
  else if (h < 300) { rp = x; bp = c; }
  else { rp = c; bp = x; }
  return {
    r: Math.round((rp + m) * 255),
    g: Math.round((gp + m) * 255),
    b: Math.round((bp + m) * 255)
  };
}

function mixRgba(fg, bg, weight = 0.5) {
  const w = Math.max(0, Math.min(1, Number(weight)));
  const a = clampAlpha((fg.a * w) + (bg.a * (1 - w)));
  return {
    r: Math.round(fg.r * w + bg.r * (1 - w)),
    g: Math.round(fg.g * w + bg.g * (1 - w)),
    b: Math.round(fg.b * w + bg.b * (1 - w)),
    a: a
  };
}

function relativeLuminance(rgb) {
  const lin = (c) => {
    const s = clampByte(c) / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin(rgb.r) + 0.7152 * lin(rgb.g) + 0.0722 * lin(rgb.b);
}

// ── Kontrastschutz für eigene Themes (WCAG 2.x) ──────────────────────────────
// Gewählte Farben bleiben als Fläche & Icon unverändert. Nur die abgeleiteten Schrift-Tokens
// werden so weit Richtung Schwarz bzw. Weiß verschoben, bis sie auf allen Untergründen lesbar sind.
const CUSTOM_THEME_DARK_INK = "#1B1E24";
const CUSTOM_THEME_MIN_TEXT_CONTRAST = 4.5;
// Kleiner Puffer beim Nachschieben, damit Rundung & andere Prüfwerkzeuge nicht knapp darunter landen
const CUSTOM_THEME_CONTRAST_MARGIN = 0.05;

function toContrastRgba(color) {
  if (color && typeof color === "object") return color;
  return parseCssColorToRgba(color, "#000000");
}

// Deckende Farbe: fg über (deckendem) bg; ohne bg über Weiß
function compositeRgbaOver(fg, bg) {
  const top = toContrastRgba(fg);
  const base = bg ? toContrastRgba(bg) : { r: 255, g: 255, b: 255, a: 1 };
  const solidBase = clampAlpha(base.a) >= 0.995 ? base : compositeRgbaOver(base, null);
  const a = clampAlpha(top.a);
  return {
    r: Math.round(top.r * a + solidBase.r * (1 - a)),
    g: Math.round(top.g * a + solidBase.g * (1 - a)),
    b: Math.round(top.b * a + solidBase.b * (1 - a)),
    a: 1
  };
}

function contrastRatio(fg, bg) {
  const solidBg = compositeRgbaOver(bg, null);
  const solidFg = compositeRgbaOver(fg, solidBg);
  const l1 = relativeLuminance(solidFg) + 0.05;
  const l2 = relativeLuminance(solidBg) + 0.05;
  return Math.max(l1, l2) / Math.min(l1, l2);
}

function minContrastOn(fg, bgs) {
  const list = Array.isArray(bgs) && bgs.length ? bgs : [null];
  return Math.min(...list.map(bg => contrastRatio(fg, bg)));
}

// Weiß oder dunkle Tinte – je nachdem, was auf der Fläche mehr Kontrast hat. Auf mittleren
// Tönen, wo beides unter 4,5:1 bleibt, reines Schwarz (Weiß oder Schwarz erreicht immer ≥ 4,58:1).
function pickReadableInk(bg, darkInk = CUSTOM_THEME_DARK_INK) {
  const onWhite = contrastRatio("#FFFFFF", bg);
  const onDark = contrastRatio(darkInk, bg);
  if (Math.max(onWhite, onDark) >= CUSTOM_THEME_MIN_TEXT_CONTRAST) return onWhite >= onDark ? "#FFFFFF" : darkInk;
  return onWhite >= contrastRatio("#000000", bg) ? "#FFFFFF" : "#000000";
}

// Schrift so wenig wie möglich Richtung Schwarz/Weiß verschieben, bis sie auf allen
// Untergründen minRatio erreicht. Gibt { rgba, adjusted } zurück; unverändert bleibt auch die Deckkraft.
function ensureReadableOn(fg, bgs, minRatio = CUSTOM_THEME_MIN_TEXT_CONTRAST) {
  const src = toContrastRgba(fg);
  const list = (Array.isArray(bgs) && bgs.length ? bgs : [null]).map(bg => compositeRgbaOver(bg, null));
  if (minContrastOn(src, list) >= minRatio) return { rgba: src, adjusted: false };
  const base = compositeRgbaOver(src, list[0]);
  const black = { r: 0, g: 0, b: 0, a: 1 };
  const white = { r: 255, g: 255, b: 255, a: 1 };
  const target = minContrastOn(black, list) >= minContrastOn(white, list) ? black : white;
  const goal = minRatio + CUSTOM_THEME_CONTRAST_MARGIN;
  if (minContrastOn(target, list) < goal) return { rgba: target, adjusted: true };
  // Kleinste Mischung mit Schwarz/Weiß suchen, die das Ziel erreicht (hi erfüllt es immer)
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 18; i++) {
    const mid = (lo + hi) / 2;
    if (minContrastOn(mixRgba(target, base, mid), list) >= goal) hi = mid;
    else lo = mid;
  }
  const out = mixRgba(target, base, hi);
  return { rgba: { r: out.r, g: out.g, b: out.b, a: 1 }, adjusted: true };
}

function sanitizeCustomThemeColors(rawColors) {
  const base = CUSTOM_THEME_TEMPLATES["waldlichtung-light"];
  const out = {};
  CUSTOM_THEME_COLOR_FIELDS.forEach(f => {
    const val = rawColors && typeof rawColors === "object" ? rawColors[f.key] : undefined;
    out[f.key] = rgbaToCssString(parseCssColorToRgba(val || base[f.key], base[f.key]));
  });
  return out;
}

function buildDerivedCustomThemeVars(rawColors) {
  const colors = sanitizeCustomThemeColors(rawColors);
  const c = {};
  CUSTOM_THEME_COLOR_FIELDS.forEach(f => {
    c[f.key] = parseCssColorToRgba(colors[f.key], f.def);
  });

  // Alpha über neutraler Fläche mischen, damit Hell/Dunkel-Erkennung stabil bleibt
  const bgComposited = mixRgba(c.bgBase, { r: 255, g: 255, b: 255, a: 1 }, c.bgBase.a);
  const isDark = relativeLuminance(bgComposited) < 0.44;
  const mutedRgba = mixRgba(c.raccoonMid, c.bgBase, 0.72);
  const sageSoftRgba = mixRgba(c.sage, c.surfaceWhite, 0.34);
  const peachSoftRgba = mixRgba(c.peach, c.surfaceWhite, 0.34);
  const lilacSoftRgba = mixRgba(c.lilac, c.surfaceWhite, 0.34);
  const wrongBgRgba = mixRgba(c.statusErr, c.surfaceWhite, isDark ? 0.32 : 0.25);
  const dotIdleRgba = mixRgba(c.raccoonMid, c.surfaceWarm, 0.36);

  const iconInkBaseRgba = isDark
    ? mixRgba({ r: 255, g: 255, b: 255, a: 1 }, c.raccoonDark, 0.22)
    : mixRgba({ r: 0, g: 0, b: 0, a: 1 }, c.raccoonDark, 0.28);

  // Kontrastschutz: deckende Untergründe, auf denen die Schrift-Tokens stehen
  const bgSolid = compositeRgbaOver(c.bgBase, null);
  const surfaceSolid = compositeRgbaOver(c.surfaceWhite, bgSolid);
  const warmSolid = compositeRgbaOver(c.surfaceWarm, bgSolid);
  const textSurfaces = [surfaceSolid, warmSolid, bgSolid];
  const withTint = (rgba) => [...textSurfaces, mixRgba(compositeRgbaOver(rgba, surfaceSolid), surfaceSolid, 0.14)];
  const readable = (rgba, original, bgs) => {
    const res = ensureReadableOn(rgba, bgs);
    return {
      css: res.adjusted ? rgbaToCssString(res.rgba) : (original || rgbaToCssString(rgba)),
      rgba: res.rgba,
      adjusted: res.adjusted
    };
  };
  const accentSurfaces = (fill, soft) => [compositeRgbaOver(fill, surfaceSolid), compositeRgbaOver(soft, surfaceSolid), surfaceSolid, bgSolid];

  const secondaryText = readable(c.raccoonMid, colors.raccoonMid, textSurfaces);
  const mutedText = readable(mutedRgba, null, textSurfaces);
  const statusOkText = readable(c.statusOk, colors.statusOk, withTint(c.statusOk));
  const statusWarnText = readable(c.statusWarn, colors.statusWarn, withTint(c.statusWarn));
  const statusErrText = readable(c.statusErr, colors.statusErr, withTint(c.statusErr));
  const sageText = readable(c.sageStrong, colors.sageStrong, accentSurfaces(c.sage, sageSoftRgba));
  const peachText = readable(c.peachStrong, colors.peachStrong, accentSurfaces(c.peach, peachSoftRgba));
  const lilacText = readable(c.lilacStrong, colors.lilacStrong, accentSurfaces(c.lilac, lilacSoftRgba));
  // --icon-ink trägt auch Badge-Schrift auf den Pastellflächen
  const iconInk = readable(iconInkBaseRgba, null, [c.sage, c.peach, c.lilac].map(f => compositeRgbaOver(f, surfaceSolid)));
  const wrongBgSolid = compositeRgbaOver(wrongBgRgba, surfaceSolid);
  const wrongInk = isDark
    ? readable(parseCssColorToRgba("#FFE2E2"), "#FFE2E2", [wrongBgSolid])
    : readable(c.raccoonDark, colors.raccoonDark, [wrongBgSolid]);
  const statusErrTextSolid = compositeRgbaOver(statusErrText.rgba, surfaceSolid);

  const contrastReport = {
    mainText: {
      ratio: minContrastOn(c.raccoonDark, textSurfaces),
      adjusted: false
    },
    secondaryText: {
      ratio: Math.min(minContrastOn(secondaryText.rgba, textSurfaces), minContrastOn(mutedText.rgba, textSurfaces)),
      adjusted: secondaryText.adjusted || mutedText.adjusted
    },
    statusText: {
      ratio: Math.min(
        minContrastOn(statusOkText.rgba, textSurfaces),
        minContrastOn(statusWarnText.rgba, textSurfaces),
        minContrastOn(statusErrText.rgba, textSurfaces)
      ),
      adjusted: statusOkText.adjusted || statusWarnText.adjusted || statusErrText.adjusted
    }
  };

  const cssVars = {
    "--bg-base": colors.bgBase,
    "--surface-white": colors.surfaceWhite,
    "--surface-card": colors.surfaceWhite,
    "--surface-warm": colors.surfaceWarm,
    "--surface-soft": colors.surfaceWarm,
    "--surface-hover": colors.surfaceHover,
    "--sage": colors.sage,
    "--sage-soft": rgbaToCssString(sageSoftRgba),
    "--sage-strong": sageText.css,
    "--peach": colors.peach,
    "--peach-soft": rgbaToCssString(peachSoftRgba),
    "--peach-strong": peachText.css,
    "--lilac": colors.lilac,
    "--lilac-soft": rgbaToCssString(lilacSoftRgba),
    "--lilac-strong": lilacText.css,
    "--icon-ink": iconInk.css,
    "--raccoon-dark": colors.raccoonDark,
    "--raccoon-mid": secondaryText.css,
    "--raccoon-muted": mutedText.css,
    "--text-muted": mutedText.css,
    "--border-soft": `rgba(${c.borderStrong.r}, ${c.borderStrong.g}, ${c.borderStrong.b}, ${clampAlpha(c.borderStrong.a * 0.52)})`,
    "--border-strong": colors.borderStrong,
    "--tint-subtle": `rgba(${c.raccoonDark.r}, ${c.raccoonDark.g}, ${c.raccoonDark.b}, 0.08)`,
    "--tint-subtle-soft": `rgba(${c.raccoonDark.r}, ${c.raccoonDark.g}, ${c.raccoonDark.b}, 0.06)`,
    "--btn-primary-bg": colors.raccoonDark,
    // Knopf-Schrift nach echtem Kontrastvergleich statt fester Helligkeitsschwelle
    "--btn-primary-fg": pickReadableInk(compositeRgbaOver(c.raccoonDark, surfaceSolid)),
    "--on-strong-accent": pickReadableInk(compositeRgbaOver(sageText.rgba, surfaceSolid)),
    // Gefahr-Knöpfe liegen auf --status-err-text (Paket 1). Die kontrastreichere Tinte wählen.
    "--on-error-accent": pickReadableInk(statusErrTextSolid, "#000000"),
    "--mute-bg": `rgba(${c.statusErr.r}, ${c.statusErr.g}, ${c.statusErr.b}, 0.16)`,
    "--mute-border": `rgba(${c.statusErr.r}, ${c.statusErr.g}, ${c.statusErr.b}, 0.36)`,
    "--dot-idle-bg": rgbaToCssString(dotIdleRgba),
    "--piano-white-active-bg": isDark ? "#DCE0E8" : colors.surfaceWhite,
    "--piano-white-active-ink": isDark ? "#22252F" : colors.raccoonDark,
    "--piano-black-bg-top": isDark ? "#1E212B" : "#3D405B",
    "--piano-black-bg-bottom": isDark ? "#15171E" : "#242639",
    "--piano-black-border": isDark ? "#0F1117" : "#1C1E2E",
    "--piano-black-out-bg": isDark ? "#5E6376" : "#8E91A2",
    "--piano-black-out-border": isDark ? "#323644" : "#66697A",
    "--piano-black-solfege-bg": colors.bgBase,
    "--piano-black-solfege-ink": colors.raccoonDark,
    "--key-wrong-bg": rgbaToCssString(wrongBgRgba),
    "--key-wrong-ink": wrongInk.css,
    "--backdrop-scrim": isDark
      ? "rgba(16, 18, 24, 0.68)"
      : `rgba(${c.raccoonDark.r}, ${c.raccoonDark.g}, ${c.raccoonDark.b}, 0.45)`,
    "--status-ok": colors.statusOk,
    "--status-warn": colors.statusWarn,
    "--status-err": colors.statusErr,
    // Schrift in Statusfarbe: gewählte Farbe, nur bei zu wenig Kontrast (< 4,5:1 auf Karten,
    // Seitengrund & Status-Tönung) Richtung Schwarz/Weiß verschoben
    "--status-ok-text": statusOkText.css,
    "--status-warn-text": statusWarnText.css,
    "--status-err-text": statusErrText.css,
    "--shadow-card": isDark
      ? "0 4px 16px rgba(10, 12, 16, 0.28)"
      : `0 4px 16px rgba(${c.raccoonDark.r}, ${c.raccoonDark.g}, ${c.raccoonDark.b}, 0.06)`,
    "--shadow-float": isDark
      ? "0 12px 30px rgba(8, 10, 14, 0.42)"
      : `0 10px 28px rgba(${c.raccoonDark.r}, ${c.raccoonDark.g}, ${c.raccoonDark.b}, 0.14)`
  };

  const metaBg = rgbaToHex(bgComposited, false);
  const paletteMeta = {
    bg: metaBg,
    swatches: [colors.bgBase, colors.sage, colors.peach, colors.lilac],
    grid: `rgba(${c.raccoonDark.r}, ${c.raccoonDark.g}, ${c.raccoonDark.b}, 0.22)`,
    zeroLine: `rgba(${c.raccoonDark.r}, ${c.raccoonDark.g}, ${c.raccoonDark.b}, 0.12)`,
    track1Label: sageText.css,
    track2Label: peachText.css,
    track3Label: colors.raccoonDark,
    wave1: colors.statusOk,
    wave2: colors.statusWarn,
    wave3: colors.raccoonDark
  };

  return { colors, cssVars, isDark, metaBg, paletteMeta, contrastReport };
}

function sanitizeCustomThemeEntry(raw, slotIndex) {
  if (!raw || typeof raw !== "object") return null;
  const idx = Math.max(0, Math.min(2, Number(slotIndex) || 0));
  const id = CUSTOM_THEME_SLOT_IDS[idx];
  const fallbackName = `Eigenes Theme ${idx + 1}`;
  const name = truncateUserText(raw.name || "", 28) || fallbackName;
  const built = buildDerivedCustomThemeVars(raw.colors || raw);
  return {
    id,
    slotIndex: idx,
    name,
    colors: built.colors,
    cssVars: built.cssVars,
    isDark: built.isDark,
    metaBg: built.metaBg,
    paletteMeta: built.paletteMeta,
    updatedAt: Number(raw.updatedAt) || Date.now()
  };
}

function sanitizeCustomThemesArray(rawList) {
  const result = [null, null, null];
  if (!Array.isArray(rawList)) return result;
  for (let i = 0; i < 3; i++) {
    const candidate = rawList[i] || rawList.find(item => item && item.id === CUSTOM_THEME_SLOT_IDS[i]);
    result[i] = sanitizeCustomThemeEntry(candidate, i);
  }
  return result;
}

function isCustomThemeStorageWritable() {
  try {
    if (typeof localStorage === "undefined") return false;
    const probeKey = "__lb_theme_probe__";
    localStorage.setItem(probeKey, "1");
    localStorage.removeItem(probeKey);
    return true;
  } catch (_err) {
    return false;
  }
}

// Eigene Themes: Einzige Quelle ist das Profil (profile.customThemes mit den Grundfarben).
// lauschebaer_custom_themes_v1 ist nur ein abgeleiteter Darstellungs-Cache für das Inline-Skript im
// <head> (fertige CSS-Variablen, damit beim Start nichts aufblitzt) und wird beim Laden nie gelesen.
// Ältere Versionen (Profil-Schema 1) speicherten dort vollständige Einträge mit Farben; die liest nur
// noch die Migration (loadLegacyCustomThemesFromStorage).
function loadLegacyCustomThemesFromStorage() {
  try {
    if (typeof localStorage === "undefined") return [null, null, null];
    const raw = localStorage.getItem(CUSTOM_THEMES_STORAGE_KEY);
    if (!raw) return [null, null, null];
    const list = JSON.parse(raw);
    if (!Array.isArray(list)) return [null, null, null];
    // Nur echte Alt-Einträge mit Grundfarben – reine Cache-Einträge lassen sich nicht zurückrechnen
    const withColors = list.map(item => (item && typeof item === "object" && item.colors && typeof item.colors === "object") ? item : null);
    return sanitizeCustomThemesArray(withColors);
  } catch (_err) {
    return [null, null, null];
  }
}

// Speichern fehlgeschlagen (Speicher voll, privater Modus, blockierte WebView):
// einmal pro Sitzung sichtbar warnen, statt Einstellungen still zu verlieren.
let _storageSaveWarningShown = false;
function notifyStorageSaveFailed() {
  if (_storageSaveWarningShown) return;
  if (typeof document === "undefined" || !document.getElementById("appToast") || typeof showAppToast !== "function") return;
  _storageSaveWarningShown = true;
  showAppToast(tr(
    "Einstellungen konnten nicht gespeichert werden – der Speicher ist voll oder blockiert. Sichere dein Profil über „Profil sichern“.",
    "Settings could not be saved – storage is full or blocked. Back up your profile via “Back Up Profile”.",
    {
      fr: "Impossible d’enregistrer les réglages – le stockage est plein ou bloqué. Sauvegarde ton profil via « Sauvegarder le profil ».",
      es: "No se pudieron guardar los ajustes: el almacenamiento está lleno o bloqueado. Haz una copia de tu perfil con «Guardar perfil».",
      it: "Impossibile salvare le impostazioni: lo spazio di archiviazione è pieno o bloccato. Salva il tuo profilo tramite «Salva profilo».",
      pl: "Nie udało się zapisać ustawień – pamięć jest pełna lub zablokowana. Zapisz profil przez „Zapisz profil”.",
      tr: "Ayarlar kaydedilemedi – depolama alanı dolu veya engelli. Profilini “Profili yedekle” ile yedekle.",
      uk: "Не вдалося зберегти налаштування – сховище заповнене або заблоковане. Збережи профіль через «Зберегти профіль».",
      ur: "سیٹنگز محفوظ نہیں ہو سکیں – اسٹوریج بھرا ہوا یا بند ہے۔ „پروفائل محفوظ کریں“ سے اپنا پروفائل محفوظ کریں۔",
      ar: "تعذّر حفظ الإعدادات – مساحة التخزين ممتلئة أو محظورة. احفظ ملفك الشخصي عبر «حفظ الملف الشخصي»."
    }
  ), "error", 6500);
}

function buildCustomThemesRenderCache(slots) {
  const clean = sanitizeCustomThemesArray(slots);
  // Nur was das <head>-Skript braucht (siehe loadLegacyCustomThemesFromStorage)
  const renderCache = clean.map(t => t ? {
    id: t.id,
    slotIndex: t.slotIndex,
    isDark: t.isDark,
    metaBg: t.metaBg,
    cssVars: t.cssVars
  } : null);
  return { clean, renderCache };
}

function saveCustomThemesToStorage(slots) {
  const { clean, renderCache } = buildCustomThemesRenderCache(slots);
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(CUSTOM_THEMES_STORAGE_KEY, JSON.stringify(renderCache));
    }
  } catch (_err) {
    notifyStorageSaveFailed();
  }
  syncNativeStorageMirror();
  return clean;
}

// Gleiche Regeln wie das Inline-Skript im <head> von index.html (CUSTOM_VAR_*_RE) – beide gemeinsam ändern.
// Abgeleitete Theme-Werte sind Hex-/rgba()-Farben und Schatten; url(…) & Co. kommen nie vor.
const CUSTOM_THEME_VAR_NAME_RE = /^--[a-z0-9-]{1,40}$/;
const CUSTOM_THEME_VAR_VALUE_RE = /^[#a-zA-Z0-9 ,.%()-]{1,120}$/;
const CUSTOM_THEME_VAR_BLOCKED_RE = /url|image|expression|attr|src|var/i;

function isSafeCustomThemeCssVar(prop, val) {
  return typeof prop === "string" && typeof val === "string"
    && CUSTOM_THEME_VAR_NAME_RE.test(prop)
    && CUSTOM_THEME_VAR_VALUE_RE.test(val)
    && !CUSTOM_THEME_VAR_BLOCKED_RE.test(val);
}

function applyCustomThemeCssVars(themeEntry) {
  if (typeof document === "undefined" || !document.documentElement || !themeEntry?.cssVars) return;
  const rootStyle = document.documentElement.style;
  if (!rootStyle || typeof rootStyle.setProperty !== "function") return;
  Object.entries(themeEntry.cssVars).forEach(([prop, val]) => {
    if (isSafeCustomThemeCssVar(prop, val)) rootStyle.setProperty(prop, val);
  });
  rootStyle.colorScheme = themeEntry.isDark ? "dark" : "light";
}

function clearCustomThemeCssVars() {
  if (typeof document === "undefined" || !document.documentElement) return;
  const rootStyle = document.documentElement.style;
  if (!rootStyle || typeof rootStyle.removeProperty !== "function") return;
  CUSTOM_THEME_MANAGED_CSS_VARS.forEach(prop => {
    rootStyle.removeProperty(prop);
  });
  rootStyle.colorScheme = "";
}

const THEME_PALETTE_META = {
  waldlichtung: {
    light: {
      bg: "#FAF7F2",
      swatches: ["#FAF7F2", "#B8E0C8", "#FFD6BA", "#DCD3FF"],
      grid: "rgba(61, 64, 91, 0.25)",
      zeroLine: "rgba(61, 64, 91, 0.12)",
      track1Label: "#2E6F4E",
      track2Label: "#9C4A1A",
      track3Label: "#3D405B",
      wave1: "#48A878",
      wave2: "#E58C3A",
      wave3: "#3D405B"
    },
    dark: {
      bg: "#212329",
      swatches: ["#212329", "#385E4C", "#6B4737", "#4B4173"],
      grid: "rgba(236, 237, 243, 0.22)",
      zeroLine: "rgba(236, 237, 243, 0.12)",
      track1Label: "#8FD7B0",
      track2Label: "#FFC099",
      track3Label: "#ECEDF3",
      wave1: "#5EC290",
      wave2: "#F09C52",
      wave3: "#CABEFF"
    }
  },
  morgentau: {
    light: {
      bg: "#F3F8FA",
      swatches: ["#F3F8FA", "#B5DCE8", "#F9DFC6", "#C8D3F5"],
      grid: "rgba(46, 59, 78, 0.25)",
      zeroLine: "rgba(46, 59, 78, 0.12)",
      track1Label: "#1F6074",
      track2Label: "#944F1E",
      track3Label: "#2E3B4E",
      wave1: "#3B98AE",
      wave2: "#DC8541",
      wave3: "#2E3B4E"
    },
    dark: {
      bg: "#1E232A",
      swatches: ["#1E232A", "#315663", "#684B39", "#424B74"],
      grid: "rgba(232, 238, 244, 0.22)",
      zeroLine: "rgba(232, 238, 244, 0.12)",
      track1Label: "#87D4E6",
      track2Label: "#F7C79E",
      track3Label: "#E8EEF4",
      wave1: "#59B9CE",
      wave2: "#EC9854",
      wave3: "#B8C6FF"
    }
  },
  abenddaemmerung: {
    light: {
      bg: "#F7F4F8",
      swatches: ["#F7F4F8", "#BFE0D4", "#F5CDC4", "#D8C7F5"],
      grid: "rgba(62, 53, 79, 0.25)",
      zeroLine: "rgba(62, 53, 79, 0.12)",
      track1Label: "#276852",
      track2Label: "#933E30",
      track3Label: "#3E354F",
      wave1: "#3F9E78",
      wave2: "#DF7B57",
      wave3: "#3E354F"
    },
    dark: {
      bg: "#22202A",
      swatches: ["#22202A", "#355B4E", "#6B423B", "#4E3E73"],
      grid: "rgba(236, 233, 244, 0.22)",
      zeroLine: "rgba(236, 233, 244, 0.12)",
      track1Label: "#8ED4BA",
      track2Label: "#F9B8AC",
      track3Label: "#ECE9F4",
      wave1: "#5EC09B",
      wave2: "#ED8D69",
      wave3: "#CDB8FF"
    }
  },
  ambient: {
    light: {
      bg: "#F4F5F7",
      swatches: ["#F4F5F7", "#CFE0D8", "#EADBC8", "#CED8E8"],
      grid: "rgba(35, 39, 47, 0.25)",
      zeroLine: "rgba(35, 39, 47, 0.12)",
      track1Label: "#2F6150",
      track2Label: "#85501F",
      track3Label: "#23272F",
      wave1: "#3F9A72",
      wave2: "#D98A3D",
      wave3: "#34527E"
    },
    dark: {
      bg: "#16181C",
      swatches: ["#16181C", "#2F4A40", "#5A4634", "#34445E"],
      grid: "rgba(227, 230, 235, 0.22)",
      zeroLine: "rgba(227, 230, 235, 0.12)",
      track1Label: "#92CDB4",
      track2Label: "#E7C39C",
      track3Label: "#E3E6EB",
      wave1: "#5FBF94",
      wave2: "#E69A55",
      wave3: "#A9C3E6"
    }
  },
  metal: {
    light: {
      bg: "#090A0D",
      swatches: ["#090A0D", "#2D6394", "#B52B3B", "#9EA6B4"],
      grid: "rgba(236, 239, 244, 0.22)",
      zeroLine: "rgba(236, 239, 244, 0.12)",
      track1Label: "#6BB4EA",
      track2Label: "#EB6A78",
      track3Label: "#ECEFF4",
      wave1: "#58A6E6",
      wave2: "#EB6A78",
      wave3: "#9EA6B4"
    },
    dark: {
      bg: "#090A0D",
      swatches: ["#090A0D", "#2D6394", "#B52B3B", "#9EA6B4"],
      grid: "rgba(236, 239, 244, 0.22)",
      zeroLine: "rgba(236, 239, 244, 0.12)",
      track1Label: "#6BB4EA",
      track2Label: "#EB6A78",
      track3Label: "#ECEFF4",
      wave1: "#58A6E6",
      wave2: "#EB6A78",
      wave3: "#9EA6B4"
    }
  },
  konzertsaal: {
    light: {
      bg: "#F5F1EA",
      swatches: ["#F5F1EA", "#1E1A18", "#BA9144", "#1D5645"],
      grid: "rgba(27, 24, 22, 0.22)",
      zeroLine: "rgba(27, 24, 22, 0.12)",
      track1Label: "#1D5645",
      track2Label: "#8A3822",
      track3Label: "#1B1816",
      wave1: "#1D5645",
      wave2: "#BA9144",
      wave3: "#8A3822"
    },
    dark: {
      bg: "#11100F",
      swatches: ["#11100F", "#E2C17A", "#84D4B8", "#F2B29C"],
      grid: "rgba(245, 240, 231, 0.22)",
      zeroLine: "rgba(245, 240, 231, 0.12)",
      track1Label: "#84D4B8",
      track2Label: "#E6C682",
      track3Label: "#F5F0E7",
      wave1: "#84D4B8",
      wave2: "#E2C17A",
      wave3: "#F2B29C"
    }
  },
  mitternacht: {
    light: {
      bg: "#0A0F1F",
      swatches: ["#0A0F1F", "#F4BE5E", "#74B5FF", "#58DCD0"],
      grid: "rgba(236, 242, 255, 0.22)",
      zeroLine: "rgba(236, 242, 255, 0.12)",
      track1Label: "#74B5FF",
      track2Label: "#F4BE5E",
      track3Label: "#ECF2FF",
      wave1: "#74B5FF",
      wave2: "#F4BE5E",
      wave3: "#58DCD0"
    },
    dark: {
      bg: "#0A0F1F",
      swatches: ["#0A0F1F", "#F4BE5E", "#74B5FF", "#58DCD0"],
      grid: "rgba(236, 242, 255, 0.22)",
      zeroLine: "rgba(236, 242, 255, 0.12)",
      track1Label: "#74B5FF",
      track2Label: "#F4BE5E",
      track3Label: "#ECF2FF",
      wave1: "#74B5FF",
      wave2: "#F4BE5E",
      wave3: "#58DCD0"
    }
  },
  analogstudio: {
    light: {
      bg: "#E3E1DB",
      swatches: ["#E3E1DB", "#C64814", "#22252A", "#165C47"],
      grid: "rgba(27, 29, 32, 0.24)",
      zeroLine: "rgba(27, 29, 32, 0.12)",
      track1Label: "#94360C",
      track2Label: "#165C47",
      track3Label: "#1E2024",
      wave1: "#C64814",
      wave2: "#22B873",
      wave3: "#254C73"
    },
    dark: {
      bg: "#111214",
      swatches: ["#111214", "#F07630", "#62D8A8", "#90B9E6"],
      grid: "rgba(238, 237, 233, 0.22)",
      zeroLine: "rgba(238, 237, 233, 0.12)",
      track1Label: "#FF9E64",
      track2Label: "#62D8A8",
      track3Label: "#EEEDE9",
      wave1: "#F07630",
      wave2: "#62D8A8",
      wave3: "#90B9E6"
    }
  },
  klangkosmos: {
    light: {
      bg: "#0A0817",
      swatches: ["#0A0817", "#74F0D2", "#B79CFF", "#F7DA8F"],
      grid: "rgba(241, 239, 255, 0.22)",
      zeroLine: "rgba(241, 239, 255, 0.12)",
      track1Label: "#74F0D2",
      track2Label: "#C6B3FF",
      track3Label: "#F1EFFF",
      wave1: "#74F0D2",
      wave2: "#B79CFF",
      wave3: "#F7DA8F"
    },
    dark: {
      bg: "#0A0817",
      swatches: ["#0A0817", "#74F0D2", "#B79CFF", "#F7DA8F"],
      grid: "rgba(241, 239, 255, 0.22)",
      zeroLine: "rgba(241, 239, 255, 0.12)",
      track1Label: "#74F0D2",
      track2Label: "#C6B3FF",
      track3Label: "#F1EFFF",
      wave1: "#74F0D2",
      wave2: "#B79CFF",
      wave3: "#F7DA8F"
    }
  }
};

function isFirstRunOnboardingNeeded() {
  try {
    if (typeof localStorage === "undefined") return false;
    const rawVisual = localStorage.getItem(VISUAL_PREFS_STORAGE_KEY);
    const rawProfile = localStorage.getItem(PERSONAL_PROFILE_STORAGE_KEY);
    if (!rawVisual && !rawProfile) return true;
    if (rawVisual) {
      const parsed = JSON.parse(rawVisual);
      if (parsed && parsed.onboardingDone === false) return true;
    }
    return false;
  } catch (_err) {
    return false;
  }
}

function loadVisualPrefs() {
  try {
    if (typeof localStorage === "undefined") {
      return { appearance: "system", theme: "waldlichtung", language: "de", autoNextAfterCorrect: true, playCorrectAnswerAudio: true, onboardingDone: true, explorerMode: false, explorerPinHash: "" };
    }
    const raw = localStorage.getItem(VISUAL_PREFS_STORAGE_KEY);
    if (!raw) {
      const hasProfile = Boolean(localStorage.getItem(PERSONAL_PROFILE_STORAGE_KEY));
      // Ohne gespeicherte Wahl folgt Hell/Dunkel dem Gerät
      return { appearance: "system", theme: "waldlichtung", language: "de", autoNextAfterCorrect: true, playCorrectAnswerAudio: true, onboardingDone: hasProfile, explorerMode: false, explorerPinHash: "" };
    }
    const parsed = JSON.parse(raw);
    const pinHash = typeof parsed?.explorerPinHash === "string" && /^v1:[0-9a-f]{16}$/.test(parsed.explorerPinHash)
      ? parsed.explorerPinHash
      : "";
    return {
      // Ohne gültige gespeicherte Wahl folgt Hell/Dunkel dem Gerät (bis Build 52 war „light“ der Standard; gespeichertes „light“ bleibt).
      appearance: VALID_APPEARANCES.includes(parsed?.appearance) ? parsed.appearance : "system",
      theme: ALL_VALID_THEMES.includes(parsed?.theme) ? parsed.theme : "waldlichtung",
      language: typeof normalizeAppLanguage === "function" ? normalizeAppLanguage(parsed?.language) : (parsed?.language === "en" ? "en" : "de"),
      autoNextAfterCorrect: parsed?.autoNextAfterCorrect !== false,
      playCorrectAnswerAudio: parsed?.playCorrectAnswerAudio !== false,
      onboardingDone: parsed?.onboardingDone !== false,
      explorerMode: parsed?.explorerMode === true,
      explorerPinHash: pinHash
    };
  } catch (_err) {
    return { appearance: "system", theme: "waldlichtung", language: "de", autoNextAfterCorrect: true, playCorrectAnswerAudio: true, onboardingDone: true, explorerMode: false, explorerPinHash: "" };
  }
}

const NATIVE_STORAGE_MIRROR_PATH = "lauscher-local-mirror-v1.json";
let _nativeMirrorTimerId = null;

function getNativeMirrorFilesystem() {
  if (typeof window === "undefined") return null;
  const cap = window.Capacitor;
  if (!cap) return null;
  const isNative = typeof cap.isNativePlatform === "function" ? cap.isNativePlatform() : Boolean(cap.isNative);
  if (!isNative) return null;
  const fs = cap.Plugins?.Filesystem || null;
  return (fs && typeof fs.writeFile === "function" && typeof fs.readFile === "function") ? fs : null;
}

function writeNativeStorageMirrorNow() {
  const fs = getNativeMirrorFilesystem();
  if (!fs || typeof localStorage === "undefined") return;
  try {
    const visual = localStorage.getItem(VISUAL_PREFS_STORAGE_KEY);
    const profile = localStorage.getItem(PERSONAL_PROFILE_STORAGE_KEY);
    const customThemes = localStorage.getItem(CUSTOM_THEMES_STORAGE_KEY);
    const reminders = typeof REMINDER_PREFS_STORAGE_KEY === "string"
      ? localStorage.getItem(REMINDER_PREFS_STORAGE_KEY)
      : null;
    if (!visual && !profile && !customThemes && !reminders) return;
    const payload = JSON.stringify({ v: 1, visual, profile, customThemes, reminders });
    Promise.resolve(fs.writeFile({
      path: NATIVE_STORAGE_MIRROR_PATH,
      data: payload,
      directory: "DATA",
      encoding: "utf8"
    })).catch(() => {});
  } catch (_err) {}
}

function syncNativeStorageMirror(immediate = false) {
  if (!getNativeMirrorFilesystem()) return;
  if (_nativeMirrorTimerId !== null) {
    clearTimeout(_nativeMirrorTimerId);
    _nativeMirrorTimerId = null;
  }
  if (immediate) {
    writeNativeStorageMirrorNow();
  } else {
    _nativeMirrorTimerId = setTimeout(() => {
      _nativeMirrorTimerId = null;
      writeNativeStorageMirrorNow();
    }, 120);
  }
}

function clearNativeStorageMirror() {
  if (_nativeMirrorTimerId !== null) {
    clearTimeout(_nativeMirrorTimerId);
    _nativeMirrorTimerId = null;
  }
  const fs = getNativeMirrorFilesystem();
  if (!fs || typeof fs.deleteFile !== "function") return;
  Promise.resolve(fs.deleteFile({
    path: NATIVE_STORAGE_MIRROR_PATH,
    directory: "DATA"
  })).catch(() => {});
}

async function restoreNativeStorageMirrorIfNeeded() {
  const fs = getNativeMirrorFilesystem();
  if (!fs || typeof localStorage === "undefined") return false;
  try {
    const hasVisual = Boolean(localStorage.getItem(VISUAL_PREFS_STORAGE_KEY));
    const hasProfile = Boolean(localStorage.getItem(PERSONAL_PROFILE_STORAGE_KEY));
    if (hasVisual || hasProfile) return false;
    const res = await fs.readFile({
      path: NATIVE_STORAGE_MIRROR_PATH,
      directory: "DATA",
      encoding: "utf8"
    });
    const raw = typeof res?.data === "string" ? res.data : "";
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return false;
    let restoredAny = false;
    if (typeof parsed.visual === "string" && parsed.visual) {
      localStorage.setItem(VISUAL_PREFS_STORAGE_KEY, parsed.visual);
      restoredAny = true;
    }
    if (typeof parsed.profile === "string" && parsed.profile) {
      localStorage.setItem(PERSONAL_PROFILE_STORAGE_KEY, parsed.profile);
      restoredAny = true;
    }
    if (typeof parsed.customThemes === "string" && parsed.customThemes) {
      localStorage.setItem(CUSTOM_THEMES_STORAGE_KEY, parsed.customThemes);
      restoredAny = true;
    }
    if (typeof REMINDER_PREFS_STORAGE_KEY === "string" && typeof parsed.reminders === "string" && parsed.reminders) {
      localStorage.setItem(REMINDER_PREFS_STORAGE_KEY, parsed.reminders);
      restoredAny = true;
    }
    return restoredAny;
  } catch (_err) {
    return false;
  }
}

function buildVisualPrefsPayload(
  appearance,
  theme,
  language = (typeof state !== "undefined" ? state?.settings?.language : null),
  autoNextAfterCorrect = (typeof state !== "undefined" ? state?.settings?.autoNextAfterCorrect : true),
  playCorrectAnswerAudio = (typeof state !== "undefined" ? state?.settings?.playCorrectAnswerAudio : true),
  onboardingDone = (typeof state !== "undefined" ? state?.settings?.onboardingDone : true),
  explorerMode = (typeof state !== "undefined" ? Boolean(state?.settings?.explorerMode) : false),
  explorerPinHash = (typeof state !== "undefined" ? (state?.settings?.explorerPinHash || "") : "")
) {
  const validLang = typeof normalizeAppLanguage === "function" ? normalizeAppLanguage(language) : (language === "en" ? "en" : "de");
  const validAutoNext = autoNextAfterCorrect !== false;
  const validAnswerAudio = playCorrectAnswerAudio !== false;
  const validOnboardingDone = onboardingDone !== false;
  const validExplorerMode = explorerMode === true;
  const validPinHash = typeof explorerPinHash === "string" && /^v1:[0-9a-f]{16}$/.test(explorerPinHash)
    ? explorerPinHash
    : "";
  return {
    appearance: VALID_APPEARANCES.includes(appearance) ? appearance : "system",
    theme,
    language: validLang,
    autoNextAfterCorrect: validAutoNext,
    playCorrectAnswerAudio: validAnswerAudio,
    onboardingDone: validOnboardingDone,
    explorerMode: validExplorerMode,
    explorerPinHash: validPinHash
  };
}

function saveVisualPrefs(
  appearance,
  theme,
  language = (typeof state !== "undefined" ? state?.settings?.language : null),
  autoNextAfterCorrect = (typeof state !== "undefined" ? state?.settings?.autoNextAfterCorrect : true),
  playCorrectAnswerAudio = (typeof state !== "undefined" ? state?.settings?.playCorrectAnswerAudio : true),
  onboardingDone = (typeof state !== "undefined" ? state?.settings?.onboardingDone : true),
  explorerMode = (typeof state !== "undefined" ? Boolean(state?.settings?.explorerMode) : false),
  explorerPinHash = (typeof state !== "undefined" ? (state?.settings?.explorerPinHash || "") : "")
) {
  try {
    if (typeof localStorage === "undefined") return;
    const payload = buildVisualPrefsPayload(
      appearance,
      theme,
      language,
      autoNextAfterCorrect,
      playCorrectAnswerAudio,
      onboardingDone,
      explorerMode,
      explorerPinHash
    );
    localStorage.setItem(VISUAL_PREFS_STORAGE_KEY, JSON.stringify(payload));
    syncNativeStorageMirror();
  } catch (_err) {
    notifyStorageSaveFailed();
  }
}

const PERSONAL_PROFILE_STORAGE_KEY = "lauschebaer_profile_v1";
const PROFILE_ROLE_DEFAULT = "self";
const PROFILE_ROLE_OPTIONS = {
  self:     { key: "self",     label: "Selbstlerner",      hint: "Ich übe eigenständig für mich" },
  student:  { key: "student",  label: "Schüler / Student", hint: "Ich habe Unterricht oder studiere Musik" },
  teacher:  { key: "teacher",  label: "Lehrkraft",         hint: "Ich unterrichte und gebe Aufgaben auf" },
  parent:   { key: "parent",   label: "Eltern / Familie",  hint: "Ich begleite ein Kind beim Üben" },
  ensemble: { key: "ensemble", label: "Band / Chor",       hint: "Ich musiziere gemeinsam mit anderen" }
};
const PROFILE_INSTRUMENT_OPTIONS = ["Klavier", "Gitarre", "Gesang", "Bass", "Percussion", "Streicher", "Bläser", "Produktion"];
const PROFILE_FOCUS_OPTIONS = {
  allround:   { key: "allround",   label: "Allrounder",           hint: "Quer durch alle Übungen",          mode: "cadence" },
  harmony:    { key: "harmony",    label: "Akkorde & Harmonie",   hint: "Kadenzen & Mehrklänge schärfen",   mode: "cadence" },
  melody:     { key: "melody",     label: "Melodie & Gehör",      hint: "Solfège & Melodie-Linien üben",    mode: "melody" },
  rhythm:     { key: "rhythm",     label: "Rhythmus & Groove",    hint: "Metrum, Klopfen & Mikro-Timing",   mode: "rhythm-tap" },
  notation:   { key: "notation",   label: "Notation & Lesen",     hint: "Violin-, Bass-, Altschlüssel & Hilfslinien", mode: "notation-treble" },
  production: { key: "production", label: "Produktion & Mixing",  hint: "Frequenzen, EQ im Noise & Stereobild üben",    mode: "prod-eq-noise" },
  modes:      { key: "modes",      label: "Tonleitern & Modi",    hint: "Kirchentonarten & Charaktertöne",  mode: "modes-scale" }
};
const PROFILE_FOCUS_CATEGORY_MAP = {
  allround:   [],
  harmony:    ["chords", "cadence"],
  melody:     ["interval", "solfege", "melody"],
  rhythm:     ["rhythm"],
  notation:   ["notation"],
  production: ["production"],
  modes:      ["modes"]
};

function getFocusedHomeCategories(profile = state?.profile) {
  const focusKeys = getResolvedProfileFocuses(profile);
  const cats = new Set();
  focusKeys.forEach(fk => {
    if (fk === "allround") return;
    (PROFILE_FOCUS_CATEGORY_MAP[fk] || []).forEach(cat => cats.add(cat));
  });
  return cats;
}

function normalizeProfileFocuses(rawFocuses, fallbackFocus) {
  const validKeys = Object.keys(PROFILE_FOCUS_OPTIONS);
  const src = Array.isArray(rawFocuses)
    ? rawFocuses
    : (typeof rawFocuses === "string" ? [rawFocuses] : []);
  const set = new Set(src.filter(k => Object.prototype.hasOwnProperty.call(PROFILE_FOCUS_OPTIONS, k)));
  if (set.size === 0 && Object.prototype.hasOwnProperty.call(PROFILE_FOCUS_OPTIONS, fallbackFocus)) {
    set.add(fallbackFocus);
  }
  const specific = validKeys.filter(k => k !== "allround" && set.has(k));
  return specific.length > 0 ? specific : ["allround"];
}

function getResolvedProfileFocuses(profile = state?.profile) {
  if (!profile) return ["allround"];
  const arr = Array.isArray(profile.focuses) ? normalizeProfileFocuses(profile.focuses) : null;
  if (!arr) return normalizeProfileFocuses(null, profile.focus);
  const singlePrimary = arr[0] || "allround";
  if (arr.length <= 1 && typeof profile.focus === "string" && Object.prototype.hasOwnProperty.call(PROFILE_FOCUS_OPTIONS, profile.focus) && profile.focus !== singlePrimary) {
    return [profile.focus];
  }
  return arr;
}

function toggleProfileFocusValue(currentList, nextKey) {
  const validKeys = Object.keys(PROFILE_FOCUS_OPTIONS);
  if (nextKey === "allround" || !Object.prototype.hasOwnProperty.call(PROFILE_FOCUS_OPTIONS, nextKey)) {
    return ["allround"];
  }
  const set = new Set((currentList || []).filter(k => k !== "allround" && Object.prototype.hasOwnProperty.call(PROFILE_FOCUS_OPTIONS, k)));
  if (set.has(nextKey)) set.delete(nextKey);
  else set.add(nextKey);
  const next = validKeys.filter(k => k !== "allround" && set.has(k));
  return next.length > 0 ? next : ["allround"];
}

// Zentrale deklarative Registry für alle Übungsmodi (Single Source of Truth).
// Daraus werden MIX_MODE_CATALOG, SING_MATCH_MODE_CATALOG, MIDI_PLAY_MODE_CATALOG, MODE_CATEGORY_MAP,
// PRACTICE_LEVEL_KEYS, PRACTICE_NODE_LEVEL_SETTING, EXPLORER_MODE_POLICY.maxLevelsByMode und
// DAILY_ROUND_MODE_LEVELS automatisch abgeleitet – verhindert „vergessener Modus“-Bugs.
// Prüfungsnahe Intervall-Umfänge: gemeinsame Quelle für Übestufen 11–13 (js/generators.js)
// und die gleichnamigen Prüfungsvorlagen in EXAM_CATEGORY_LEVELS (examGroup: "range").
const INTERVAL_RANGE_LEVEL_POOLS = Object.freeze({
  11: Object.freeze(["m2", "M2", "m3", "M3", "P4", "P5"]),
  12: Object.freeze(["m2", "M2", "m3", "M3", "P4", "P5", "m6", "M6", "m7", "M7", "P8"]),
  13: Object.freeze(["m2", "M2", "m3", "M3", "P4", "TT", "P5", "m6", "M6", "m7", "M7", "P8"])
});

const EXERCISE_MODE_REGISTRY = Object.freeze({
  // Stufe 5 (B6): Umkehrungen & Quartsextvorhalt – in Tagesrunde und Entdecker-Modus bewusst nicht enthalten
  "cadence": Object.freeze({
    label: "Kadenzen", category: "cadence", kind: "mix",
    levelSettingKey: "difficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: true,
    explorerMaxLevel: 2, dailyRoundLevels: Object.freeze([1, 2, 3, 4])
  }),
  "cadence-minor": Object.freeze({
    label: "Kadenzen (Moll)", category: "cadence", kind: "mix",
    levelSettingKey: "difficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: true,
    explorerMaxLevel: 2, dailyRoundLevels: Object.freeze([1, 2, 3, 4])
  }),
  // Schlussarten (B6): Ganz-, Halb-, Trug- und Plagalschluss benennen (prüfungsnah, im Entdecker-Modus ausgeblendet)
  "modulation": Object.freeze({
    label: "Modulation erkennen", category: "cadence", kind: "mix",
    levelSettingKey: "modulationLevel", practiceNodeLevelKey: "modulationLevel",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "cadence-endings": Object.freeze({
    label: "Schlussarten", category: "cadence", kind: "mix",
    levelSettingKey: "cadenceEndingDifficulty", practiceNodeLevelKey: "cadenceEndingDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "cadence-endings-minor": Object.freeze({
    label: "Schlussarten (Moll)", category: "cadence", kind: "mix",
    levelSettingKey: "cadenceEndingDifficulty", practiceNodeLevelKey: "cadenceEndingDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "interval-melodic": Object.freeze({
    label: "Intervalle (Aufwärts)", category: "interval", kind: "mix",
    levelSettingKey: "intervalDifficulty", practiceNodeLevelKey: "intervalDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]), supportsBpm: true,
    explorerMaxLevel: 3, dailyRoundLevels: Object.freeze([1, 2, 3, 4, 6, 7, 8, 9, 5])
  }),
  "interval-melodic-down": Object.freeze({
    label: "Intervalle (Abwärts)", category: "interval", kind: "mix",
    levelSettingKey: "intervalDifficulty", practiceNodeLevelKey: "intervalDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]), supportsBpm: true,
    explorerMaxLevel: 3, dailyRoundLevels: Object.freeze([1, 2, 3, 4, 6, 7, 8, 9, 5])
  }),
  "interval-harmonic": Object.freeze({
    label: "Intervalle (Gleichz.)", category: "interval", kind: "mix",
    levelSettingKey: "intervalDifficulty", practiceNodeLevelKey: "intervalDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]), supportsBpm: true,
    explorerMaxLevel: 3, dailyRoundLevels: Object.freeze([1, 2, 3, 4, 6, 7, 8, 9, 5])
  }),
  "interval-drone": Object.freeze({
    label: "Intervalle (Grundton-Fläche)", category: "interval", kind: "mix",
    levelSettingKey: "intervalDifficulty", practiceNodeLevelKey: "intervalDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: Object.freeze([1, 2, 3, 4, 6, 7, 8, 9, 5])
  }),
  "intonation": Object.freeze({
    label: "Intonation (zu hoch / zu tief)", category: "interval", kind: "mix",
    levelSettingKey: "intonationDifficulty", practiceNodeLevelKey: "intonationDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: Object.freeze([1, 2, 3, 4, 5])
  }),
  "chord-arp-up": Object.freeze({
    label: "Akkorde (Arpeggio ↗)", category: "chords", kind: "mix",
    levelSettingKey: "chordDifficulty", practiceNodeLevelKey: "chordDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: true,
    explorerMaxLevel: 2, dailyRoundLevels: Object.freeze([1, 2, 3, 4])
  }),
  "chord-arp-down": Object.freeze({
    label: "Akkorde (Arpeggio ↘)", category: "chords", kind: "mix",
    levelSettingKey: "chordDifficulty", practiceNodeLevelKey: "chordDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: true,
    explorerMaxLevel: 2, dailyRoundLevels: Object.freeze([1, 2, 3, 4])
  }),
  "interval-chords": Object.freeze({
    label: "Akkorde (Gleichz.)", category: "chords", kind: "mix",
    levelSettingKey: "chordDifficulty", practiceNodeLevelKey: "chordDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: 2, dailyRoundLevels: Object.freeze([1, 2, 3, 4])
  }),
  "chord-inversions": Object.freeze({
    label: "Akkordumkehrungen", category: "chords", kind: "mix",
    levelSettingKey: "chordInversionDifficulty", practiceNodeLevelKey: "chordInversionDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: Object.freeze([1, 2, 3])
  }),
  // Akkordtyp und Stellung gemeinsam bestimmen (prüfungsnah, z. B. Aufnahmeprüfung Musikhochschule)
  "chord-type-inversion": Object.freeze({
    label: "Akkordtyp + Stellung", category: "chords", kind: "mix",
    levelSettingKey: "chordTypeInversionDifficulty", practiceNodeLevelKey: "chordTypeInversionDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "solfege": Object.freeze({
    label: "Solfège", category: "solfege", kind: "mix",
    levelSettingKey: "solfegeDifficulty", practiceNodeLevelKey: "solfegeDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]), supportsBpm: true,
    explorerMaxLevel: 4, dailyRoundLevels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18])
  }),
  "melody": Object.freeze({
    label: "Melodie-Phrasen", category: "melody", kind: "mix",
    levelSettingKey: "melodyRange", practiceNodeLevelKey: null,
    levels: Object.freeze(["do-fa", "sol-do", "full", "harmonic-minor", "long-major", "long-minor"]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "phrase-errors": Object.freeze({
    label: "Fehlerhören", category: "melody", kind: "mix",
    levelSettingKey: "phraseErrorLevel", practiceNodeLevelKey: "phraseErrorLevel",
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "phrase-features": Object.freeze({
    label: "Musikalische Merkmale", category: "melody", kind: "mix",
    levelSettingKey: "phraseFeatureLevel", practiceNodeLevelKey: "phraseFeatureLevel",
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "rhythm-meter": Object.freeze({
    label: "Rhythmus • Taktart", category: "rhythm", kind: "mix",
    levelSettingKey: "rhythmMeterDifficulty", practiceNodeLevelKey: "rhythmMeterDifficulty",
    levels: Object.freeze([1, 2, 3]), supportsBpm: true,
    explorerMaxLevel: 2, dailyRoundLevels: Object.freeze([1, 2, 3])
  }),
  "rhythm-dictation": Object.freeze({
    label: "Rhythmus • Diktat", category: "rhythm", kind: "mix",
    levelSettingKey: "rhythmDictationDifficulty", practiceNodeLevelKey: "rhythmDictationDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8]), supportsBpm: true,
    explorerMaxLevel: 1, dailyRoundLevels: Object.freeze([1, 2, 3, 4])
  }),
  "rhythm-tap": Object.freeze({
    label: "Rhythmus • Nachklopfen", category: "rhythm", kind: "mix",
    levelSettingKey: "rhythmTapDifficulty", practiceNodeLevelKey: "rhythmTapDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: true,
    explorerMaxLevel: 2, dailyRoundLevels: null
  }),
  "rhythm-groove": Object.freeze({
    label: "Rhythmus • Groove", category: "rhythm", kind: "mix",
    levelSettingKey: "rhythmGrooveDifficulty", practiceNodeLevelKey: "rhythmGrooveDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "prod-tone": Object.freeze({
    label: "Frequenzen • Reinton", category: "production", kind: "mix",
    levelSettingKey: "prodToneDifficulty", practiceNodeLevelKey: "prodToneDifficulty",
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: Object.freeze([1, 2, 3])
  }),
  "prod-eq-noise": Object.freeze({
    label: "EQ • Boost im Noise", category: "production", kind: "mix",
    levelSettingKey: "prodEqNoiseDifficulty", practiceNodeLevelKey: "prodEqNoiseDifficulty",
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: Object.freeze([1, 2, 3])
  }),
  "prod-soundstage": Object.freeze({
    label: "Stereobild & Panorama", category: "production", kind: "mix",
    levelSettingKey: "prodSoundstageDifficulty", practiceNodeLevelKey: "prodSoundstageDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "modes-scale": Object.freeze({
    label: "Modi • Tonleitern erkennen", category: "modes", kind: "mix",
    levelSettingKey: "modesScaleDifficulty", practiceNodeLevelKey: "modesScaleDifficulty",
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: Object.freeze([1, 2, 3])
  }),
  "modes-char": Object.freeze({
    label: "Modi • Charakterton", category: "modes", kind: "mix",
    levelSettingKey: "modesCharDifficulty", practiceNodeLevelKey: "modesCharDifficulty",
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: Object.freeze([1, 2, 3])
  }),
  "modes-cadence": Object.freeze({
    label: "Modi • Kadenzen & Akkordpendel", category: "modes", kind: "mix",
    levelSettingKey: "modesCadenceDifficulty", practiceNodeLevelKey: "modesCadenceDifficulty",
    levels: Object.freeze([1, 2]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: Object.freeze([1, 2])
  }),
  "notation-treble": Object.freeze({
    label: "Notation • Violinschlüssel", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: 2, dailyRoundLevels: null
  }),
  "notation-bass": Object.freeze({
    label: "Notation • Bassschlüssel", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: 2, dailyRoundLevels: null
  }),
  "notation-alto": Object.freeze({
    label: "Notation • Altschlüssel", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-tenor": Object.freeze({
    label: "Notation • Tenorschlüssel", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-key-id": Object.freeze({
    notationTheory: true,
    label: "Notation • Tonart bestimmen", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-scales": Object.freeze({
    notationTheory: true,
    label: "Notation • Tonleiter erkennen", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-meter": Object.freeze({
    notationTheory: true,
    label: "Notation • Taktart lesen", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-mixed": Object.freeze({
    label: "Notation • Schlüssel-Mix", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-grand": Object.freeze({
    label: "Notation • Doppelsystem", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: 2, dailyRoundLevels: null
  }),
  "notation-interval-melodic": Object.freeze({
    label: "Intervalle lesen • Melodisch", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-interval-harmonic": Object.freeze({
    label: "Intervalle lesen • Harmonisch", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-interval-mixed": Object.freeze({
    label: "Intervalle lesen • Gemischt", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-build-melodic": Object.freeze({
    label: "Intervalle bilden • Melodisch", category: "notation", intervalBuild: true, kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-build-harmonic": Object.freeze({
    label: "Intervalle bilden • Harmonisch", category: "notation", intervalBuild: true, kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-build-mixed": Object.freeze({
    label: "Intervalle bilden • Gemischt", category: "notation", intervalBuild: true, kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-melody-entry": Object.freeze({
    label: "Notation • Melodielücken", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-chord-build": Object.freeze({
    label: "Notation • Akkorde bilden", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-chords": Object.freeze({
    label: "Notation • Akkorde lesen", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-symbols": Object.freeze({
    label: "Notation • Symbole & Begriffe", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: 2, dailyRoundLevels: null
  }),
  // Unterübungen „… treffen“ (Mikrofon, js/sing-match.js – nicht in MIX_MODE_CATALOG)
  "sing-interval": Object.freeze({
    label: "Intervalle treffen", category: "interval", kind: "sing",
    levelSettingKey: "singIntervalDifficulty", practiceNodeLevelKey: "singIntervalDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9]), supportsBpm: false,
    explorerMaxLevel: 3, dailyRoundLevels: null
  }),
  "sing-degree": Object.freeze({
    label: "Stufen treffen", category: "solfege", kind: "sing",
    levelSettingKey: "singDegreeDifficulty", practiceNodeLevelKey: "singDegreeDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6]), supportsBpm: false,
    explorerMaxLevel: 2, dailyRoundLevels: null
  }),
  // Aktive MIDI-Spielübungen (js/midi-play.js – nicht in MIX_MODE_CATALOG)
  "midi-interval": Object.freeze({
    label: "Intervalle spielen", category: "interval", kind: "midi",
    levelSettingKey: "midiIntervalDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9]), supportsBpm: false,
    explorerMaxLevel: 3, dailyRoundLevels: null
  }),
  "midi-chord": Object.freeze({
    label: "Akkorde greifen", category: "chords", kind: "midi",
    levelSettingKey: "midiChordDifficulty", practiceNodeLevelKey: "midiChordDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: 2, dailyRoundLevels: null
  }),
  "midi-scale": Object.freeze({
    label: "Tonleitern & Modi spielen", category: "modes", kind: "midi",
    levelSettingKey: "midiScaleDifficulty", practiceNodeLevelKey: "midiScaleDifficulty",
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  // Individuelle Intervall-Auswahl (kein Übe-Mix, 1 virtuelle Stufe)
  "interval-custom": Object.freeze({
    label: "Intervalle (Eigene Auswahl)", category: "interval", kind: "custom",
    levelSettingKey: null, practiceNodeLevelKey: null,
    levels: Object.freeze([1]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  })
});

// Auch beim initialen Profilimport verfügbar, noch vor notation.js.
const NOTATION_THEORY_MODES = Object.freeze(
  Object.keys(EXERCISE_MODE_REGISTRY).filter(mode => EXERCISE_MODE_REGISTRY[mode].notationTheory)
);

function isNotationTheoryMode(mode) {
  return NOTATION_THEORY_MODES.includes(mode);
}

const NOTATION_BUILD_MODES = Object.freeze(
  Object.keys(EXERCISE_MODE_REGISTRY).filter(mode => EXERCISE_MODE_REGISTRY[mode].intervalBuild)
);

function isNotationBuildMode(mode) {
  return NOTATION_BUILD_MODES.includes(mode);
}

function isNotationEntryMode(mode) {
  return isNotationBuildMode(mode) || mode === "notation-chord-build" || mode === "notation-melody-entry";
}

const NOTATION_INTERVAL_MODES = Object.freeze(
  Object.keys(EXERCISE_MODE_REGISTRY).filter(mode => mode.startsWith("notation-interval-"))
);

function getExerciseModeSpec(mode) {
  return Object.prototype.hasOwnProperty.call(EXERCISE_MODE_REGISTRY, String(mode || ""))
    ? EXERCISE_MODE_REGISTRY[String(mode)]
    : null;
}

/**
 * Zentrale Hook-Registry für entkoppelte Übungsmodi.
 * Ein Modus-Modul registriert hier seine Verhaltens-Hooks an einer Stelle statt
 * über generators.js, playback.js, exercises.js, practice-insights.js & tutorial.js verteilt.
 */
const EXERCISE_MODE_HOOK_NAMES = Object.freeze([
  "generate",
  "play",
  "playCompare",
  "render",
  "renderAnswer",
  "evaluate",
  "referenceButtonLabel",
  "focusScope",
  "tutorialGroup",
  "tutorialRecipe",
  "streakScope",
  "refreshLabels"
]);

const EXERCISE_MODE_HANDLERS = Object.create(null);

function registerExerciseMode(modeOrModes, handlers) {
  const modes = Array.isArray(modeOrModes) ? modeOrModes : [modeOrModes];
  if (!handlers || typeof handlers !== "object") {
    throw new Error("registerExerciseMode: handlers muss ein Objekt sein.");
  }
  const hookKeys = Object.keys(handlers);
  for (const hook of hookKeys) {
    if (!EXERCISE_MODE_HOOK_NAMES.includes(hook)) {
      throw new Error(`registerExerciseMode: unbekannter Hook "${hook}"`);
    }
  }
  for (const rawMode of modes) {
    const mode = String(rawMode || "");
    if (!getExerciseModeSpec(mode)) {
      throw new Error(`registerExerciseMode: Modus "${mode}" fehlt in EXERCISE_MODE_REGISTRY`);
    }
    if (!EXERCISE_MODE_HANDLERS[mode]) {
      EXERCISE_MODE_HANDLERS[mode] = Object.create(null);
    }
    for (const hook of hookKeys) {
      if (handlers[hook] !== undefined) {
        EXERCISE_MODE_HANDLERS[mode][hook] = handlers[hook];
      }
    }
  }
}

function getExerciseModeHandlers(mode) {
  const key = String(mode || "");
  return Object.prototype.hasOwnProperty.call(EXERCISE_MODE_HANDLERS, key)
    ? EXERCISE_MODE_HANDLERS[key]
    : null;
}

function getExerciseModeHandler(mode, hookName) {
  const entry = getExerciseModeHandlers(mode);
  return entry && entry[hookName] !== undefined ? entry[hookName] : null;
}

function findRegisteredTutorialRecipe(groupId) {
  if (!groupId) return null;
  for (const mode of Object.keys(EXERCISE_MODE_HANDLERS)) {
    const entry = EXERCISE_MODE_HANDLERS[mode];
    if (!entry || !entry.tutorialRecipe) continue;
    const grp = typeof entry.tutorialGroup === "string" ? entry.tutorialGroup : mode;
    if (grp === groupId) return entry.tutorialRecipe;
  }
  return null;
}

function getExerciseModeLevelSettingKey(mode) {
  return getExerciseModeSpec(mode)?.levelSettingKey || null;
}

function getExerciseModeCurrentLevel(mode, settings = (typeof state !== "undefined" ? state?.settings : null)) {
  const spec = getExerciseModeSpec(mode);
  if (!settings || !spec) return 1;
  if (!spec.levelSettingKey) return spec.levels[0] ?? 1;
  const val = settings[spec.levelSettingKey];
  return val != null ? val : (spec.levels[0] ?? 1);
}

function doesExerciseModeSupportBpm(mode) {
  return Boolean(getExerciseModeSpec(mode)?.supportsBpm);
}

function buildModeSubCatalog(kind) {
  const out = {};
  for (const [mode, spec] of Object.entries(EXERCISE_MODE_REGISTRY)) {
    if (spec.kind === kind) {
      out[mode] = { label: spec.label, levels: spec.levels.slice() };
    }
  }
  return out;
}

const MIX_MODE_CATALOG = buildModeSubCatalog("mix");
const SING_MATCH_MODE_CATALOG = buildModeSubCatalog("sing");
const MIDI_PLAY_MODE_CATALOG = buildModeSubCatalog("midi");

function isSingMatchMode(mode) {
  return getExerciseModeSpec(mode)?.kind === "sing";
}

function isMidiPlayMode(mode) {
  return getExerciseModeSpec(mode)?.kind === "midi";
}

const SAVED_EXERCISES_MAX = 24;
const MIX_MAX_STEPS = 8;
const MIX_STEP_LIMIT_TYPES = ["tasks", "minutes"];
const MIX_STEP_DEFAULT_TASKS = 5;
const MIX_STEP_DEFAULT_MINUTES = 2;
const MIX_STEP_MIN_LIMIT = 1;
const MIX_STEP_MAX_LIMIT = 30;
const LEGACY_DEFAULT_MIX_IDS = new Set(["mix_warmup", "mix_intervals", "mix_groove"]);

function createDefaultMixes() {
  return [
    {
      id: "mix_warmup",
      title: "Morgen-Warmup",
      steps: [
        { mode: "solfege", level: 3, bpm: 0, limitType: "tasks", limitValue: 4 },
        { mode: "interval-melodic", level: 2, bpm: 0, limitType: "tasks", limitValue: 4 },
        { mode: "chord-arp-up", level: 1, bpm: 0, limitType: "tasks", limitValue: 4 }
      ]
    },
    {
      id: "mix_intervals",
      title: "Intervall-Fokus",
      steps: [
        { mode: "interval-melodic", level: 2, bpm: 0, limitType: "tasks", limitValue: 5 },
        { mode: "interval-melodic-down", level: 2, bpm: 0, limitType: "tasks", limitValue: 5 },
        { mode: "interval-harmonic", level: 2, bpm: 0, limitType: "minutes", limitValue: 2 }
      ]
    },
    {
      id: "mix_groove",
      title: "Timing & Blindflug",
      steps: [
        { mode: "rhythm-meter", level: 1, bpm: 0, limitType: "tasks", limitValue: 4 },
        { mode: "rhythm-tap", level: 4, bpm: 85, limitType: "minutes", limitValue: 2 }
      ]
    }
  ];
}

// Gemischte Prüfungen: jede Quelle trägt ihre eigenen Stufen- und Aufgabenoptionen.
const MIXED_EXAM_PRESETS = [
  {
    id: "mixed_d1_final", levelNumber: 1,
    title: () => tr("Kombi-Prüfung · Grundstufe", "Combined Exam · Foundation"),
    desc: () => tr("Takt, Intervalle bis zur Quinte, Noten und Dreiklänge.", "Metre, intervals up to the fifth, notes and triads."),
    slots: [
      { mode: "rhythm-meter", apply: { rhythmMeterDifficulty: 1 }, weight: 2 },
      { mode: "interval-melodic", apply: { intervalDifficulty: 11 }, fixedIntervalPool: INTERVAL_RANGE_LEVEL_POOLS[11], weight: 3 },
      { mode: "notation-treble", apply: { notationDifficulty: 2 }, weight: 2 },
      { mode: "notation-key-id", apply: { notationDifficulty: 1 }, weight: 1 },
      { mode: "interval-chords", apply: { chordDifficulty: 1 }, weight: 2 },
      { mode: "notation-chords", apply: { notationDifficulty: 1 }, weight: 2 }
    ]
  },
  {
    id: "mixed_d2_final", levelNumber: 2,
    title: () => tr("Kombi-Prüfung · Aufbaustufe", "Combined Exam · Intermediate"),
    desc: () => tr("Vier Taktarten, Intervalle bis zur Oktave, Melodien und Tonarten.", "Four time signatures, intervals up to the octave, melodies and keys."),
    slots: [
      { mode: "rhythm-dictation", apply: { rhythmDictationDifficulty: 2 }, weight: 2 },
      { mode: "interval-harmonic", apply: { intervalDifficulty: 12 }, fixedIntervalPool: INTERVAL_RANGE_LEVEL_POOLS[12], weight: 3 },
      { mode: "melody", apply: { melodyRange: "full", melodyStyle: "dictation" }, weight: 2, maxReplays: 2 },
      { mode: "notation-key-id", apply: { notationDifficulty: 3 }, weight: 1 },
      { mode: "notation-chords", apply: { notationDifficulty: 2 }, weight: 1 },
      { mode: "interval-chords", apply: { chordDifficulty: 2 }, weight: 1 }
    ]
  },
  {
    id: "mixed_d3_final", levelNumber: 3,
    title: () => tr("Kombi-Prüfung · Oberstufe", "Combined Exam · Advanced"),
    desc: () => tr("Tritonus, Umkehrungen, Septakkorde und Melodiediktat.", "Tritone, inversions, seventh chords and melodic dictation."),
    slots: [
      { mode: "rhythm-dictation", apply: { rhythmDictationDifficulty: 8 }, weight: 2 },
      { mode: "interval-melodic-down", apply: { intervalDifficulty: 13 }, fixedIntervalPool: INTERVAL_RANGE_LEVEL_POOLS[13], weight: 2 },
      { mode: "chord-inversions", apply: { chordInversionDifficulty: 4 }, weight: 2 },
      { mode: "notation-chords", apply: { notationDifficulty: 4 }, weight: 2 },
      { mode: "melody", apply: { melodyRange: "long-minor", melodyStyle: "dictation", melodyKeyMode: "random" }, weight: 2, maxReplays: 2 }
    ]
  },
  {
    id: "mixed_school_final", levelNumber: 4,
    title: () => tr("Kombi-Prüfung · Leistungsfach", "Combined Exam · Advanced School"),
    desc: () => tr("Hördiktate, Akkordtypen, Kadenzen und Schlussarten.", "Dictation, chord qualities, cadences and endings."),
    slots: [
      { mode: "rhythm-dictation", apply: { rhythmDictationDifficulty: 8 }, weight: 2 },
      { mode: "interval-melodic", apply: { intervalDifficulty: 13, intervalMelodicThenHarmonic: true }, fixedIntervalPool: INTERVAL_RANGE_LEVEL_POOLS[13], weight: 2 },
      { mode: "melody", apply: { melodyRange: "long-major", melodyStyle: "dictation", melodyKeyMode: "random", melodyOctaveMode: "multi" }, weight: 2, maxReplays: 2 },
      { mode: "chord-type-inversion", apply: { chordTypeInversionDifficulty: 2 }, weight: 2 },
      { mode: "cadence-endings-minor", apply: { cadenceEndingDifficulty: 2 }, weight: 1 },
      { mode: "notation-interval-mixed", apply: { notationDifficulty: 7 }, weight: 1 }
    ]
  },
  {
    id: "mixed_college_final", levelNumber: 5,
    title: () => tr("Kombi-Prüfung · Hochschulgrundlagen", "Combined Exam · College Foundations"),
    desc: () => tr("Intervalle, Akkordlagen, Modulationen und Diktate.", "Intervals, chord voicings, modulations and dictation."),
    slots: [
      { mode: "rhythm-dictation", apply: { rhythmDictationDifficulty: 8 }, weight: 1 },
      { mode: "interval-harmonic", apply: { intervalDifficulty: 13 }, fixedIntervalPool: INTERVAL_RANGE_LEVEL_POOLS[13], weight: 1 },
      { mode: "melody", apply: { melodyRange: "long-minor", melodyStyle: "dictation", melodyKeyMode: "random", melodyOctaveMode: "multi" }, weight: 2, maxReplays: 2 },
      { mode: "chord-type-inversion", apply: { chordTypeInversionDifficulty: 4 }, weight: 2 },
      { mode: "cadence-minor", apply: { difficulty: 5, cadencePos: "random" }, weight: 1 },
      { mode: "modulation", apply: { modulationLevel: 4 }, weight: 1 },
      { mode: "notation-interval-mixed", apply: { notationDifficulty: 8 }, weight: 1 },
      { mode: "solfege", apply: { solfegeDifficulty: 18 }, weight: 1 }
    ]
  }
].map(preset => ({
  ...preset, category: "mixed", defaultCount: 10,
  modes: [...new Set(preset.slots.map(slot => slot.mode))]
}));

const EXAM_CATEGORY_LEVELS = {
  interval: {
    accent: "peach",
    presets: [
      {
        id: "interval_l1",
        levelNumber: 1,
        title: { de: "Stufe 1 • Dur Grundlagen", en: "Level 1 • Major Foundations" },
        desc: {
          de: "Prime, gr. Terz, Quinte & Oktave (Aufwärts, Abwärts, Harmonisch & Grundton-Fläche)",
          en: "Unison, Maj 3rd, 5th & Octave (Ascending, Descending, Harmonic & Root Pad)"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        apply: { intervalDifficulty: 1, keyMode: "fixed" }
      },
      {
        id: "interval_dur_halves",
        levelNumber: 2,
        title: { de: "Stufe 2 • Dur Tonleiter-Hälften (1–4 & 5–8)", en: "Level 2 • Major Scale Halves (1–4 & 5–8)" },
        desc: {
          de: "Unteres (1–4) & oberes (5–8) Dur-Tetrachord im Wechsel über leichte Tonarten",
          en: "Lower (1–4) & upper (5–8) major tetrachords alternating across easy keys"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        difficultyCycle: [2, 3],
        apply: { intervalDifficulty: 2, keyMode: "easy" }
      },
      {
        id: "interval_l2",
        levelNumber: 3,
        title: { de: "Stufe 3 • Dur-Tonleiter (1–8)", en: "Level 3 • Major Scale (1–8)" },
        desc: {
          de: "Alle 8 diatonischen Dur-Intervalle gemischt über leichte Tonarten (inkl. Grundton-Fläche)",
          en: "All 8 diatonic major intervals mixed across easy keys (incl. root pad)"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        apply: { intervalDifficulty: 4, keyMode: "easy" }
      },
      {
        id: "interval_minor_l1",
        levelNumber: 1,
        badge: { de: "Moll • Stufe 1", en: "Minor • Level 1" },
        title: { de: "Moll • Grundlagen", en: "Minor • Foundations" },
        desc: {
          de: "Prime, kl. Terz, Quinte & Oktave (Aufwärts, Abwärts, Harmonisch & Grundton-Fläche)",
          en: "Unison, Min 3rd, 5th & Octave (Ascending, Descending, Harmonic & Root Pad)"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        apply: { intervalDifficulty: 6, keyMode: "fixed" }
      },
      {
        id: "interval_minor_halves",
        levelNumber: 2,
        badge: { de: "Moll • Stufe 2", en: "Minor • Level 2" },
        title: { de: "Moll • Tonleiter-Hälften (1–4 & 5–8)", en: "Minor • Scale Halves (1–4 & 5–8)" },
        desc: {
          de: "Unteres (1–4) & oberes (5–8) Moll-Tetrachord im Wechsel über leichte Tonarten",
          en: "Lower (1–4) & upper (5–8) minor tetrachords alternating across easy keys"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        difficultyCycle: [7, 8],
        apply: { intervalDifficulty: 7, keyMode: "easy" }
      },
      {
        id: "interval_minor_l2",
        levelNumber: 3,
        badge: { de: "Moll • Stufe 3", en: "Minor • Level 3" },
        title: { de: "Moll • Ganze Tonleiter (1–8)", en: "Minor • Full Scale (1–8)" },
        desc: {
          de: "Alle 8 Intervalle in Natürlich Moll inkl. kl. Terz, kl. Sexte & kl. Septime",
          en: "All 8 natural minor intervals incl. min 3rd, min 6th & min 7th"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        apply: { intervalDifficulty: 9, keyMode: "easy" }
      },
      {
        id: "interval_major_minor",
        levelNumber: 4,
        title: { de: "Stufe 4 • Dur & Moll gemischt", en: "Level 4 • Major & Minor Mixed" },
        desc: {
          de: "Alle 11 Dur- & Moll-Intervalle direkt gemischt (kl./gr. Terz, Sexte & Septime) in allen 12 Tonarten",
          en: "All 11 major & minor intervals mixed head-to-head (min/maj 3rd, 6th & 7th) across all 12 keys"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        fixedIntervalPool: ["P1", "M2", "m3", "M3", "P4", "P5", "m6", "M6", "m7", "M7", "P8"],
        apply: { intervalDifficulty: 5, keyMode: "all" }
      },
      {
        id: "interval_l3",
        levelNumber: 5,
        title: { de: "Stufe 5 • Chromatisch (Alle 15 Intervalle)", en: "Level 5 • Chromatic (All 15 Intervals)" },
        desc: {
          de: "Gesamtes chromatisches Spektrum inkl. kl. Sekunde, Tritonus, kl./gr. Intervalle & Nonen",
          en: "Full chromatic spectrum incl. min 2nd, tritone, minor/major intervals & ninths"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        apply: { intervalDifficulty: 5, keyMode: "all" }
      },
      // Prüfungsnahe Intervall-Umfänge (eigener Abschnitt „Nach Umfang“, js/exam.js): genau die Mengen,
      // die D1–D3 und die Abitur-Gehörbildung verlangen – ohne Prime, auf- und abwärts sowie zusammen
      {
        id: "interval_range_5th",
        levelNumber: 1,
        examGroup: "range",
        title: { de: "Bis zur Quinte", en: "Up to the fifth" },
        desc: {
          de: "Kleine Sekunde bis reine Quinte, aufwärts, abwärts & zusammen in allen Tonarten",
          en: "Minor second to perfect fifth, ascending, descending & harmonic in all keys"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic"],
        fixedIntervalPool: INTERVAL_RANGE_LEVEL_POOLS[11],
        apply: { intervalDifficulty: 5, keyMode: "all" }
      },
      {
        id: "interval_range_octave",
        levelNumber: 2,
        examGroup: "range",
        title: { de: "Bis zur Oktave", en: "Up to the octave" },
        desc: {
          de: "Alle kleinen, großen & reinen Intervalle bis zur Oktave (ohne Tritonus), aufwärts, abwärts & zusammen",
          en: "All minor, major & perfect intervals up to the octave (no tritone), ascending, descending & harmonic"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic"],
        fixedIntervalPool: INTERVAL_RANGE_LEVEL_POOLS[12],
        apply: { intervalDifficulty: 5, keyMode: "all" }
      },
      {
        id: "interval_range_tritone",
        levelNumber: 3,
        examGroup: "range",
        title: { de: "Bis zur Oktave mit Tritonus", en: "Up to the octave with tritone" },
        desc: {
          de: "Kleine Sekunde bis Oktave inklusive Tritonus, aufwärts, abwärts & zusammen",
          en: "Minor second to octave including the tritone, ascending, descending & harmonic"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic"],
        fixedIntervalPool: INTERVAL_RANGE_LEVEL_POOLS[13],
        apply: { intervalDifficulty: 5, keyMode: "all" }
      },
      {
        id: "interval_custom",
        levelNumber: 6,
        badge: { de: "Freie Wahl", en: "Custom" },
        isCustomIntervalExam: true,
        title: { de: "Freie Tonart & Modi", en: "Custom Key & Modes" },
        desc: {
          de: "Prüfe deine selbst gewählte Tonart, Skala/Kirchentonart & Tonleiter-Ausschnitt unter Prüfungsbedingungen",
          en: "Test your chosen root key, scale/mode & scale range under full exam conditions"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        apply: { intervalDifficulty: 10 }
      },
      {
        id: "midi_interval_l1",
        levelNumber: 1,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 1", en: "Play • Level 1" },
        title: { de: "Intervalle spielen • Grundlagen", en: "Play Intervals • Foundations" },
        desc: {
          de: "Prime, Terzen, Quarte, Quinte & Oktave aufwärts auf dem Keyboard oder der Bildschirm-Klaviatur",
          en: "Unison, 3rds, 4th, 5th & octave ascending on your keyboard or the on-screen keyboard"
        },
        modes: ["midi-interval"],
        apply: { midiIntervalDifficulty: 2, midiIntervalDirection: "up" }
      },
      {
        id: "midi_interval_l2",
        levelNumber: 2,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 2", en: "Play • Level 2" },
        title: { de: "Intervalle spielen • Alle Oktav-Intervalle", en: "Play Intervals • Full Octave" },
        desc: {
          de: "Alle 12 Intervalle bis zur Oktave aufwärts & abwärts gemischt spielen",
          en: "Play all 12 intervals up to the octave in mixed ascending & descending directions"
        },
        modes: ["midi-interval"],
        apply: { midiIntervalDifficulty: 6, midiIntervalDirection: "mixed" }
      },
      {
        id: "midi_interval_l3",
        levelNumber: 3,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 3", en: "Play • Level 3" },
        title: { de: "Intervalle spielen • Profi (inkl. Nonen)", en: "Play Intervals • Pro (incl. Ninths)" },
        desc: {
          de: "Alle Intervalle inkl. Tritonus, kl. & gr. None in gemischten Richtungen",
          en: "All intervals incl. tritone, minor & major ninth in mixed directions"
        },
        modes: ["midi-interval"],
        apply: { midiIntervalDifficulty: 9, midiIntervalDirection: "mixed" }
      }
    ]
  },
  chords: {
    accent: "sage",
    presets: [
      {
        id: "chords_l1",
        levelNumber: 1,
        title: { de: "Stufe 1 • Basis-Dreiklänge & Lagen", en: "Level 1 • Basic Triads & Inversions" },
        desc: {
          de: "Dur, Moll, Vermindert, Übermäßig & Dreiklang-Umkehrungen (Arp ↗/↘, Akkord & Bass)",
          en: "Major, Minor, Diminished, Augmented & Triad Inversions (Arp ↗/↘, Block & Bass)"
        },
        modes: ["chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions"],
        apply: { chordDifficulty: 1, chordInversionDifficulty: 1, keyMode: "fixed" }
      },
      {
        id: "chords_l2",
        levelNumber: 2,
        title: { de: "Stufe 2 • Septakkorde & Lagen", en: "Level 2 • Seventh Chords & Inversions" },
        desc: {
          de: "Dreiklänge + Maj7 & Dom7 sowie 1./2. Umkehrung in leichten Tonarten",
          en: "Triads + Maj7 & Dom7 plus 1st/2nd inversions in easy keys"
        },
        modes: ["chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions"],
        apply: { chordDifficulty: 2, chordInversionDifficulty: 2, keyMode: "easy" }
      },
      {
        id: "chords_l3",
        levelNumber: 3,
        title: { de: "Stufe 3 • Alle Vierklänge", en: "Level 3 • All Seventh Chords" },
        desc: {
          de: "Vollständiges Akkord- & Umkehrungsspektrum (inkl. m7, m7b5 & 3. Umkehrung)",
          en: "Full chord quality & inversion spectrum (incl. m7, m7b5 & 3rd inversion)"
        },
        modes: ["chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions"],
        apply: { chordDifficulty: 3, chordInversionDifficulty: 3, keyMode: "easy" }
      },
      {
        id: "chords_l4",
        levelNumber: 4,
        title: { de: "Stufe 4 • Profi-Harmonik", en: "Level 4 • Pro Harmony" },
        desc: {
          de: "Alle Akkordtypen & Umkehrungen in allen 12 Tonarten",
          en: "All chord types & inversions modulated across all 12 keys"
        },
        modes: ["chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions"],
        apply: { chordDifficulty: 3, chordInversionDifficulty: 3, keyMode: "all" }
      },
      // Prüfungsnah (examGroup "range", eigener Abschnitt, im Entdecker-Modus ausgeblendet):
      // gleiche Inhalte wie die Übestufen Akkorde 5 und „Akkordtyp + Stellung“ 2 und 4
      {
        id: "chords_exam_spectrum",
        levelNumber: 1,
        examGroup: "range",
        title: { de: "Akkordtypen vierstimmig", en: "Four-part chord qualities" },
        desc: {
          de: "Dur, Moll, übermäßig, D7, maj7, m7, °7 sowie Dur und Moll mit großer Sexte – Grundstellung, enge Lage, alle Tonarten",
          en: "Major, minor, augmented, dom7, maj7, m7, °7 plus major and minor with added sixth – root position, close voicing, all keys"
        },
        modes: ["interval-chords"],
        apply: { chordDifficulty: 5, keyMode: "all" }
      },
      {
        id: "chords_exam_type_inv_triads",
        levelNumber: 2,
        examGroup: "range",
        title: { de: "Dreiklänge: Typ + Stellung", en: "Triads: quality + inversion" },
        desc: {
          de: "Dur, Moll und vermindert in Grundstellung, Sext- oder Quartsextakkord – vierstimmig in enger und weiter Lage",
          en: "Major, minor and diminished in root position, first or second inversion – four-part in close and open voicing"
        },
        modes: ["chord-type-inversion"],
        apply: { chordTypeInversionDifficulty: 2, keyMode: "all" }
      },
      {
        id: "chords_exam_type_inv_all",
        levelNumber: 3,
        examGroup: "range",
        title: { de: "Drei- und Vierklänge: Typ + Stellung", en: "Triads & sevenths: quality + inversion" },
        desc: {
          de: "Dreiklänge sowie D7, maj7, m7 und ø7 mit allen Umkehrungen – vierstimmig in enger und weiter Lage",
          en: "Triads plus dom7, maj7, m7 and ø7 with all inversions – four-part in close and open voicing"
        },
        modes: ["chord-type-inversion"],
        apply: { chordTypeInversionDifficulty: 4, keyMode: "all" }
      },
      {
        id: "midi_chord_l1",
        levelNumber: 1,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 1", en: "Play • Level 1" },
        title: { de: "Akkorde greifen • Dur & Moll", en: "Play Chords • Major & Minor" },
        desc: {
          de: "Dur- und Moll-Dreiklänge direkt auf dem Keyboard oder der Bildschirm-Klaviatur greifen",
          en: "Play major and minor triads directly on your keyboard or the on-screen keyboard"
        },
        modes: ["midi-chord"],
        apply: { midiChordDifficulty: 1 }
      },
      {
        id: "midi_chord_l2",
        levelNumber: 2,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 2", en: "Play • Level 2" },
        title: { de: "Akkorde greifen • Alle Dreiklänge", en: "Play Chords • All Triads" },
        desc: {
          de: "Dur, Moll, vermindert & übermäßig in allen Tonarten greifen",
          en: "Play major, minor, diminished & augmented triads across all keys"
        },
        modes: ["midi-chord"],
        apply: { midiChordDifficulty: 2 }
      },
      {
        id: "midi_chord_l3",
        levelNumber: 3,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 3", en: "Play • Level 3" },
        title: { de: "Akkorde greifen • Umkehrungen", en: "Play Chords • Inversions" },
        desc: {
          de: "Dreiklänge in Grundstellung, 1. und 2. Umkehrung mit Basston-Prüfung",
          en: "Triads in root position, 1st and 2nd inversion with bass-note check"
        },
        modes: ["midi-chord"],
        apply: { midiChordDifficulty: 3 }
      },
      {
        id: "midi_chord_l4",
        levelNumber: 4,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 4", en: "Play • Level 4" },
        title: { de: "Akkorde greifen • Vierklänge (Sept)", en: "Play Chords • 7th Chords" },
        desc: {
          de: "Maj7, Dominant-Sept, Moll-7 & Halbvermindert-7 sicher greifen",
          en: "Play Maj7, Dom7, Min7 & Half-diminished 7th chords"
        },
        modes: ["midi-chord"],
        apply: { midiChordDifficulty: 4 }
      }
    ]
  },
  cadence: {
    accent: "sage",
    presets: [
      {
        id: "cadence_l1",
        levelNumber: 1,
        title: { de: "Stufe 1 • Grundfunktionen", en: "Level 1 • Primary Functions" },
        desc: {
          de: "I, IV, V & vi an fester Zielposition (Takt 4) in C-Dur",
          en: "I, IV, V & vi on fixed target bar 4 in C Major"
        },
        modes: ["cadence"],
        apply: { difficulty: 1, cadencePos: "last", keyMode: "fixed" }
      },
      {
        id: "cadence_l2",
        levelNumber: 2,
        title: { de: "Stufe 2 • Erweiterte Diatonik", en: "Level 2 • Extended Diatonic" },
        desc: {
          de: "I, ii, iii, IV, V & vi in leichten Tonarten",
          en: "I, ii, iii, IV, V & vi across easy keys"
        },
        modes: ["cadence"],
        apply: { difficulty: 2, cadencePos: "last", keyMode: "easy" }
      },
      {
        id: "cadence_l3",
        levelNumber: 3,
        title: { de: "Stufe 3 • V7 & Zwischendominante", en: "Level 3 • V7 & Secondary Dominant" },
        desc: {
          de: "7 Stufen inkl. V7 & V/V mit wechselndem Ziel-Takt (1–4)",
          en: "7 degrees incl. V7 & V/V with randomized target bar (1–4)"
        },
        modes: ["cadence"],
        apply: { difficulty: 3, cadencePos: "random", keyMode: "easy" }
      },
      {
        id: "cadence_l4",
        levelNumber: 4,
        title: { de: "Stufe 4 • Meister-Harmonik", en: "Level 4 • Master Harmony" },
        desc: {
          de: "Alle Stufen inkl. ♭II7 (Tritonus-Substitut), zufälliger Takt & alle 12 Tonarten",
          en: "All degrees incl. ♭II7 (tritone substitute), random bar & all 12 keys"
        },
        modes: ["cadence"],
        apply: { difficulty: 4, cadencePos: "random", keyMode: "all" }
      },
      {
        id: "cadence_minor_l1",
        levelNumber: 1,
        title: { de: "Moll • Grundfunktionen", en: "Minor • Primary Functions" },
        desc: {
          de: "i, iv, V & VI an fester Zielposition (Takt 4) in c-Moll",
          en: "i, iv, V & VI on fixed target bar 4 in C minor"
        },
        modes: ["cadence-minor"],
        apply: { difficulty: 1, cadencePos: "last", keyMode: "fixed" }
      },
      {
        id: "cadence_minor_l2",
        levelNumber: 2,
        title: { de: "Moll • Erweiterte Diatonik", en: "Minor • Extended Diatonic" },
        desc: {
          de: "Alle leitereigenen Moll-Stufen inkl. v & V in leichten Tonarten",
          en: "All diatonic minor degrees incl. v & V across easy keys"
        },
        modes: ["cadence-minor"],
        apply: { difficulty: 2, cadencePos: "last", keyMode: "easy" }
      },
      {
        id: "cadence_minor_l3",
        levelNumber: 3,
        title: { de: "Moll • V7, V/V & Neapolitaner", en: "Minor • V7, V/V & Neapolitan" },
        desc: {
          de: "8 Stufen inkl. V7, V/V & N6 mit wechselndem Ziel-Takt (1–4)",
          en: "8 degrees incl. V7, V/V & N6 with randomized target bar (1–4)"
        },
        modes: ["cadence-minor"],
        apply: { difficulty: 3, cadencePos: "random", keyMode: "easy" }
      },
      {
        id: "cadence_minor_l4",
        levelNumber: 4,
        title: { de: "Moll • Meister-Harmonik", en: "Minor • Master Harmony" },
        desc: {
          de: "Moll-ii–V (iiø7), bII7, zufälliger Takt & alle 12 Tonarten",
          en: "Minor ii–V (iiø7), bII7, random bar & all 12 keys"
        },
        modes: ["cadence-minor"],
        apply: { difficulty: 4, cadencePos: "random", keyMode: "all" }
      },
      // Prüfungsnah (B6, examGroup "range", eigener Abschnitt, im Entdecker-Modus ausgeblendet):
      // gleiche Inhalte wie die Schlussarten-Stufen 1, 2 und 4 bzw. Kadenz-Stufe 5, jeweils Dur und Moll gemischt
      {
        id: "cadence_endings_open",
        levelNumber: 1,
        examGroup: "range",
        title: { de: "Ganz- oder Halbschluss", en: "Perfect or imperfect cadence" },
        desc: {
          de: "Schluss auf der Tonika oder offen auf der Dominante – Grundstellung, Dur und Moll",
          en: "Ending on the tonic or left open on the dominant – root position, major and minor"
        },
        modes: ["cadence-endings", "cadence-endings-minor"],
        apply: { cadenceEndingDifficulty: 1, keyMode: "easy" }
      },
      {
        id: "cadence_endings_three",
        levelNumber: 2,
        examGroup: "range",
        title: { de: "Ganz-, Halb- oder Trugschluss", en: "Perfect, imperfect or interrupted" },
        desc: {
          de: "Drei Schlussarten in Grundstellung, Dur und Moll in leichten Tonarten",
          en: "Three cadence types in root position, major and minor in easy keys"
        },
        modes: ["cadence-endings", "cadence-endings-minor"],
        apply: { cadenceEndingDifficulty: 2, keyMode: "easy" }
      },
      {
        id: "cadence_endings_all",
        levelNumber: 3,
        examGroup: "range",
        title: { de: "Alle vier Schlussarten mit Umkehrungen", en: "All four cadences with inversions" },
        desc: {
          de: "Ganz-, Halb-, Trug- und Plagalschluss mit I⁶, ii⁶, Quartsextvorhalt und V⁷ – alle 12 Tonarten",
          en: "Perfect, imperfect, interrupted and plagal with I⁶, ii⁶, cadential six-four and V⁷ – all 12 keys"
        },
        modes: ["cadence-endings", "cadence-endings-minor"],
        apply: { cadenceEndingDifficulty: 4, keyMode: "all" }
      },
      {
        id: "cadence_inversions",
        levelNumber: 4,
        examGroup: "range",
        title: { de: "Kadenzakkorde mit Stellung", en: "Cadence chords with position" },
        desc: {
          de: "Akkord und Umkehrung bestimmen: I⁶, I⁶₄, ii⁶, ii⁶₅, V⁶, V⁶₅ u. a. an zufälliger Stelle, Dur und Moll",
          en: "Name chord and inversion: I⁶, I⁶₄, ii⁶, ii⁶₅, V⁶, V⁶₅ and more in a random bar, major and minor"
        },
        modes: ["cadence", "cadence-minor"],
        apply: { difficulty: 5, cadencePos: "random", keyMode: "easy" }
      }
    ]
  },
  solfege: {
    accent: "peach",
    presets: [
      {
        id: "solfege_dur_halves",
        levelNumber: 1,
        title: { de: "Stufe 1 • Dur Hälften (Do–Fa & Sol–Do)", en: "Level 1 • Major Halves (Do–Fa & Sol–Do)" },
        desc: {
          de: "Untere (Do–Fa) & obere (Sol–Do) Tonleiter-Hälfte im Wechsel in C-Dur (1 Oktave)",
          en: "Lower (Do–Fa) & upper (Sol–Do) scale halves alternating in C Major (1 octave)"
        },
        modes: ["solfege"],
        difficultyCycle: [1, 2],
        apply: { solfegeDifficulty: 1 }
      },
      {
        id: "solfege_l1",
        levelNumber: 2,
        title: { de: "Stufe 2 • Dur-Tonleiter (C-Dur, 1 Okt.)", en: "Level 2 • Major Scale (C Major, 1 Oct.)" },
        desc: {
          de: "Alle 7 Dur-Stufen (Do–Ti) mit fester C-Dur-Kadenz in einer Oktave",
          en: "All 7 major degrees (Do–Ti) anchored in C Major within 1 octave"
        },
        modes: ["solfege"],
        apply: { solfegeDifficulty: 3 }
      },
      {
        id: "solfege_l4",
        levelNumber: 3,
        title: { de: "Stufe 3 • Dur Feste Tonart (Mehrere Okt.)", en: "Level 3 • Major Fixed Key (Multi-Oct.)" },
        desc: {
          de: "Alle 7 Dur-Stufen in einer konstanten Nicht-C-Tonart über mehrere Oktaven",
          en: "All 7 major degrees in a steady non-C key across multiple octaves"
        },
        modes: ["solfege"],
        apply: { solfegeDifficulty: 6 }
      },
      {
        id: "solfege_l6",
        levelNumber: 4,
        title: { de: "Stufe 4 • Dur Tonartwechsel (Mehrere Okt.)", en: "Level 4 • Major Key Changes (Multi-Oct.)" },
        desc: {
          de: "Jede Frage wechselt in eine neue Dur-Tonart & Oktavlage",
          en: "Every question shifts to a new major key & octave register"
        },
        modes: ["solfege"],
        apply: { solfegeDifficulty: 8 }
      },
      {
        id: "solfege_minor_halves",
        levelNumber: 1,
        badge: { de: "Moll • Stufe 1", en: "Minor • Level 1" },
        title: { de: "Moll • Hälften (Do–Fa & Sol–Do)", en: "Minor • Halves (Do–Fa & Sol–Do)" },
        desc: {
          de: "Untere (Do–Fa) & obere (Sol–Do) Moll-Hälfte im Wechsel in c-Moll (1 Oktave)",
          en: "Lower (Do–Fa) & upper (Sol–Do) minor halves alternating in C Minor (1 octave)"
        },
        modes: ["solfege"],
        difficultyCycle: [9, 10],
        apply: { solfegeDifficulty: 9 }
      },
      {
        id: "solfege_minor_l1",
        levelNumber: 2,
        badge: { de: "Moll • Stufe 2", en: "Minor • Level 2" },
        title: { de: "Moll • Ganze Tonleiter (c-Moll, 1 Okt.)", en: "Minor • Full Scale (C Minor, 1 Oct.)" },
        desc: {
          de: "Alle 7 Stufen in Natürlich Moll (Do–Re–Me–Fa–Sol–Le–Te) in c-Moll",
          en: "All 7 Natural Minor degrees (Do–Re–Me–Fa–Sol–Le–Te) anchored in C Minor"
        },
        modes: ["solfege"],
        apply: { solfegeDifficulty: 11 }
      },
      {
        id: "solfege_minor_l3",
        levelNumber: 3,
        badge: { de: "Moll • Stufe 3", en: "Minor • Level 3" },
        title: { de: "Moll • Feste Tonart (Mehrere Okt.)", en: "Minor • Fixed Key (Multi-Oct.)" },
        desc: {
          de: "Alle 7 Moll-Stufen in einer konstanten Nicht-c-Tonart über mehrere Oktaven",
          en: "All 7 minor degrees in a steady non-C minor key across multiple octaves"
        },
        modes: ["solfege"],
        apply: { solfegeDifficulty: 14 }
      },
      {
        id: "solfege_minor_l4",
        levelNumber: 4,
        badge: { de: "Moll • Stufe 4", en: "Minor • Level 4" },
        title: { de: "Moll • Tonartwechsel (Mehrere Okt.)", en: "Minor • Key Changes (Multi-Oct.)" },
        desc: {
          de: "Jede Frage wechselt in eine neue Moll-Tonart & Oktavlage",
          en: "Every question shifts to a new minor key & octave register"
        },
        modes: ["solfege"],
        apply: { solfegeDifficulty: 16 }
      },
      {
        id: "solfege_major_minor",
        levelNumber: 5,
        badge: { de: "Meister", en: "Master" },
        title: { de: "Dur & Moll im Wechsel", en: "Major & Minor Mixed" },
        desc: {
          de: "Jede Frage wechselt zwischen Dur- (I–vi–IV–V) & Moll-Tonarten (i–VI–iv–V)",
          en: "Every question alternates between rotating Major (I–vi–IV–V) & Minor (i–VI–iv–V) keys"
        },
        modes: ["solfege"],
        difficultyCycle: [7, 15],
        apply: { solfegeDifficulty: 7 }
      },
      {
        id: "solfege_custom",
        levelNumber: 6,
        badge: { de: "Freie Wahl", en: "Custom" },
        isCustomSolfegeExam: true,
        title: { de: "Eigene Tonart (Dur & Moll)", en: "Custom Key (Major & Minor)" },
        desc: {
          de: "Prüfe deine selbst gewählte Dur- oder Moll-Tonart, Tonraum & Oktave unter Prüfungsbedingungen",
          en: "Test your chosen major or minor key, scale range & octave under full exam conditions"
        },
        modes: ["solfege"],
        apply: { solfegeDifficulty: 17 }
      }
    ]
  },
  modes: {
    accent: "sage",
    presets: [
      {
        id: "modes_l1",
        levelNumber: 1,
        title: { de: "Stufe 1 • Basis-Modi", en: "Level 1 • Core Modes" },
        desc: {
          de: "Ionisch, Äolisch, Dorisch & Mixolydisch (Tonleiter, Charakterton & Akkordpendel)",
          en: "Ionian, Aeolian, Dorian & Mixolydian (Scale, Color Tone & Chord Loop)"
        },
        modes: ["modes-scale", "modes-char", "modes-cadence"],
        apply: { modesScaleDifficulty: 1, modesCharDifficulty: 1, modesCadenceDifficulty: 1 }
      },
      {
        id: "modes_l2",
        levelNumber: 2,
        title: { de: "Stufe 2 • Erweiterte Modi", en: "Level 2 • Extended Modes" },
        desc: {
          de: "Zusätzlich Lydisch & Phrygisch in leichten Tonarten",
          en: "Adds Lydian & Phrygian across easy root pitches"
        },
        modes: ["modes-scale", "modes-char", "modes-cadence"],
        apply: { modesScaleDifficulty: 2, modesCharDifficulty: 2, modesCadenceDifficulty: 2 }
      },
      {
        id: "modes_l3",
        levelNumber: 3,
        title: { de: "Stufe 3 • Alle 8 Kirchentonarten", en: "Level 3 • All 8 Modes" },
        desc: {
          de: "Inkl. Lokrisch & Harmonisch Moll mit freien Grundtönen",
          en: "Includes Locrian & Harmonic Minor over rotating root notes"
        },
        modes: ["modes-scale", "modes-char", "modes-cadence"],
        apply: { modesScaleDifficulty: 3, modesCharDifficulty: 3, modesCadenceDifficulty: 2, keyMode: "random" }
      },
      {
        id: "midi_scale_l1",
        levelNumber: 1,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 1", en: "Play • Level 1" },
        title: { de: "Tonleitern spielen • Dur & Moll", en: "Play Scales • Major & Minor" },
        desc: {
          de: "Dur- und natürliche Moll-Tonleitern komplett aufwärts durchspielen (anteilige Wertung)",
          en: "Play major and natural minor scales ascending in full (partial credit per step)"
        },
        modes: ["midi-scale"],
        apply: { midiScaleDifficulty: 1 }
      },
      {
        id: "midi_scale_l2",
        levelNumber: 2,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 2", en: "Play • Level 2" },
        title: { de: "Modi spielen • Alle 7 Kirchentonarten", en: "Play Modes • All 7 Church Modes" },
        desc: {
          de: "Ionisch bis Lokrisch aufwärts durchspielen mit stufengenauer Fehler-Rückschau",
          en: "Play Ionian through Locrian ascending with step-by-step error review"
        },
        modes: ["midi-scale"],
        apply: { midiScaleDifficulty: 2 }
      },
      {
        id: "midi_scale_l3",
        levelNumber: 3,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 3", en: "Play • Level 3" },
        title: { de: "Skalen spielen • Erweitert (+ Pent./Harm.)", en: "Play Scales • Extended (+ Pent./Harm.)" },
        desc: {
          de: "Alle Kirchentonarten plus Pentatonik, Harmonisch & Melodisch Moll durchspielen",
          en: "Play all church modes plus pentatonic, harmonic & melodic minor"
        },
        modes: ["midi-scale"],
        apply: { midiScaleDifficulty: 3 }
      }
    ]
  },
  melody: {
    accent: "peach",
    presets: [
      {
        id: "melody_l1",
        levelNumber: 1,
        title: { de: "Stufe 1 • Do–Fa (C-Dur)", en: "Level 1 • Do–Fa (C Major)" },
        desc: {
          de: "Rhythmische 4–5-Ton-Melodien im unteren Tetrachord (1 Oktave, C-Dur)",
          en: "Rhythmic 4–5 note melodies in the lower tetrachord (single octave, C Major)"
        },
        modes: ["melody"],
        apply: { melodyRange: "do-fa", melodyKeyMode: "fixed", melodyOctaveMode: "single", melodyStyle: "rhythmic", melodyPulse: true }
      },
      {
        id: "melody_l2",
        levelNumber: 2,
        title: { de: "Stufe 2 • Sol–Do (C-Dur)", en: "Level 2 • Sol–Do (C Major)" },
        desc: {
          de: "Rhythmische 4–6-Ton-Melodien im oberen Tetrachord inkl. Leitton Ti",
          en: "Rhythmic 4–6 note melodies in the upper tetrachord incl. leading tone Ti"
        },
        modes: ["melody"],
        apply: { melodyRange: "sol-do", melodyKeyMode: "fixed", melodyOctaveMode: "single", melodyStyle: "rhythmic", melodyPulse: true }
      },
      {
        id: "melody_l3",
        levelNumber: 3,
        title: { de: "Stufe 3 • Ganze Tonart (Zufallstonarten)", en: "Level 3 • Full Scale (Random Keys)" },
        desc: {
          de: "Rhythmische 4–6-Ton-Phrasen Do–Do mit wechselnden Tonarten (1 Oktave)",
          en: "Rhythmic 4–6 note phrases Do–Do across randomized keys (single octave)"
        },
        modes: ["melody"],
        apply: { melodyRange: "full", melodyKeyMode: "random", melodyOctaveMode: "single", melodyStyle: "rhythmic", melodyPulse: true }
      },
      {
        id: "melody_l4",
        levelNumber: 4,
        title: { de: "Stufe 4 • Meister (Mehrere Oktaven)", en: "Level 4 • Master (Multi-Octave)" },
        desc: {
          de: "Alle Töne, wechselnde Tonarten, Oktavlagen & echte Phrasen-Rhythmik",
          en: "Full scale, random keys, octave registers & expressive phrase rhythms"
        },
        modes: ["melody"],
        apply: { melodyRange: "full", melodyKeyMode: "random", melodyOctaveMode: "multi", melodyStyle: "rhythmic", melodyPulse: true }
      },
      {
        id: "melody_l5",
        levelNumber: 5,
        title: { de: "Stufe 5 • Kombi-Melodiediktat", en: "Level 5 • Full Melody Dictation" },
        desc: {
          de: "Tonhöhe & Rhythmus gemeinsam heraushören (4–6 Töne, Do–Do)",
          en: "Identify both pitch & note values together (4–6 notes, Do–Do)"
        },
        modes: ["melody"],
        apply: { melodyRange: "full", melodyKeyMode: "random", melodyOctaveMode: "single", melodyStyle: "dictation", melodyPulse: true }
      }
    ]
  },
  rhythm: {
    accent: "lilac",
    presets: [
      {
        id: "rhythm_l1",
        levelNumber: 1,
        title: { de: "Stufe 1 • Puls & Grundbausteine", en: "Level 1 • Pulse & Basics" },
        desc: {
          de: "Basis-Taktarten, Viertel/Achtel-Diktat, Nachklopfen & Groove-Stile",
          en: "Core meters, quarter/eighth dictation, tap-back & groove styles"
        },
        modes: ["rhythm-meter", "rhythm-dictation", "rhythm-tap", "rhythm-groove"],
        apply: { rhythmMeterDifficulty: 1, rhythmDictationDifficulty: 1, rhythmTapDifficulty: 1, rhythmGrooveDifficulty: 1 }
      },
      {
        id: "rhythm_l2",
        levelNumber: 2,
        title: { de: "Stufe 2 • Synkopen & Offbeats", en: "Level 2 • Syncopation & Offbeats" },
        desc: {
          de: "Pausen, punktierte Werte, 6/8 & 2/4 sowie Offbeat-Akzente",
          en: "Rests, dotted rhythms, 6/8 & 2/4 meters plus offbeat accents"
        },
        modes: ["rhythm-meter", "rhythm-dictation", "rhythm-tap", "rhythm-groove"],
        apply: { rhythmMeterDifficulty: 2, rhythmDictationDifficulty: 2, rhythmTapDifficulty: 2, rhythmGrooveDifficulty: 2 }
      },
      {
        id: "rhythm_l3",
        levelNumber: 3,
        title: { de: "Stufe 3 • Triolen, 16tel & Pocket", en: "Level 3 • Triplets, 16ths & Pocket" },
        desc: {
          de: "Komplexe Diktate, Präzisions-Tap (±28 ms) & Mikro-Timing",
          en: "Complex dictation, precision tap (±28 ms) & micro-timing"
        },
        modes: ["rhythm-meter", "rhythm-dictation", "rhythm-tap", "rhythm-groove"],
        apply: { rhythmMeterDifficulty: 3, rhythmDictationDifficulty: 3, rhythmTapDifficulty: 3, rhythmGrooveDifficulty: 3 }
      },
      {
        id: "rhythm_l4",
        levelNumber: 4,
        title: { de: "Stufe 4 • Profi & Blindflug", en: "Level 4 • Pro & Blind Mode" },
        desc: {
          de: "Ungerade Takte (5/4, 7/8), feinstes Mikro-Timing & Blindflug-Klopfen",
          en: "Odd meters (5/4, 7/8), fine micro-timing & blind-mode tapping"
        },
        modes: ["rhythm-meter", "rhythm-dictation", "rhythm-tap", "rhythm-groove"],
        apply: { rhythmMeterDifficulty: 3, rhythmDictationDifficulty: 3, rhythmTapDifficulty: 4, rhythmGrooveDifficulty: 4 }
      }
    ]
  },
  production: {
    accent: "lilac",
    presets: [
      {
        id: "prod_l1",
        levelNumber: 1,
        title: { de: "Stufe 1 • 5 Hauptbänder", en: "Level 1 • 5 Main Bands" },
        desc: {
          de: "Bass bis Brillanz (+6 dB EQ im Pink Noise & Sinustöne)",
          en: "Bass to brilliance (+6 dB EQ in pink noise & sine tones)"
        },
        modes: ["prod-tone", "prod-eq-noise"],
        apply: { prodToneDifficulty: 1, prodEqNoiseDifficulty: 1 }
      },
      {
        id: "prod_l2",
        levelNumber: 2,
        title: { de: "Stufe 2 • 8 Oktavbänder", en: "Level 2 • 8 Octave Bands" },
        desc: {
          de: "Klassische 8 Studio-Bänder mit mittlerem EQ-Boost (+4 dB • Q 2,8)",
          en: "Classic 8 studio octave bands with moderate boost (+4 dB • Q 2.8)"
        },
        modes: ["prod-tone", "prod-eq-noise"],
        apply: { prodToneDifficulty: 2, prodEqNoiseDifficulty: 2 }
      },
      {
        id: "prod_l3",
        levelNumber: 3,
        title: { de: "Stufe 3 • 13 ISO-Terzbänder", en: "Level 3 • 13 ISO Third-Octaves" },
        desc: {
          de: "Chirurgisches Mixing: 13 Frequenzen mit schmalem Q 4,5 (+3 dB)",
          en: "Surgical mixing: 13 ISO frequencies with narrow Q 4.5 (+3 dB)"
        },
        modes: ["prod-tone", "prod-eq-noise"],
        apply: { prodToneDifficulty: 3, prodEqNoiseDifficulty: 3 }
      },
      {
        id: "prod_l4",
        levelNumber: 4,
        title: { de: "Stufe 4 • Stereobild & Panorama", en: "Level 4 • Soundstage & Panorama" },
        desc: {
          de: "Instrumente im 7-Zonen-Stereobild voller Studio-Mixes orten",
          en: "Pinpoint instruments across 7 stereo zones inside full studio mixes"
        },
        modes: ["prod-soundstage"],
        apply: { prodSoundstageDifficulty: 2 }
      }
    ]
  },
  notation: {
    accent: "lilac",
    presets: [
      {
        id: "notation_l1",
        levelNumber: 1,
        title: { de: "Stufe 1 • Violin & Bass (Im System)", en: "Level 1 • Treble & Bass (On Staff)" },
        desc: {
          de: "5 Linien & 4 Zwischenräume ohne Hilfslinien (Stammtöne)",
          en: "5 lines & 4 spaces with no ledger lines (natural notes)"
        },
        modes: ["notation-treble", "notation-bass"],
        apply: { notationDifficulty: 1, notationKeyMode: "none" }
      },
      {
        id: "notation_l2",
        levelNumber: 2,
        title: { de: "Stufe 2 • Alle Schlüssel (±2 Hilfslinien)", en: "Level 2 • All Clefs (±2 Ledgers)" },
        desc: {
          de: "Violinschlüssel, Bassschlüssel & Altschlüssel bis zu 2 Hilfslinien",
          en: "Treble, Bass & Alto clefs with up to 2 ledger lines"
        },
        modes: ["notation-treble", "notation-bass", "notation-alto"],
        apply: { notationDifficulty: 2, notationKeyMode: "none" }
      },
      {
        id: "notation_l3",
        levelNumber: 3,
        title: { de: "Stufe 3 • Bis 3 Hilfslinien (Alle Schlüssel)", en: "Level 3 • Up to 3 Ledger Lines (All Clefs)" },
        desc: {
          de: "Voller Umfang mit bis zu 3 Hilfslinien nach oben und unten",
          en: "Full range with up to 3 ledger lines above and below the staff"
        },
        modes: ["notation-treble", "notation-bass", "notation-alto"],
        apply: { notationDifficulty: 3, notationKeyMode: "none" }
      },
      {
        id: "notation_l4",
        levelNumber: 4,
        title: { de: "Stufe 4 • Meisterprüfung (3 Hilfslinien + ♯/♭)", en: "Level 4 • Mastery (3 Ledgers + ♯/♭)" },
        desc: {
          de: "Alle 3 Schlüssel, bis 3 Hilfslinien beidseitig & Vorzeichen (♯/♭)",
          en: "All 3 clefs, up to 3 ledger lines both ways & accidentals (♯/♭)"
        },
        modes: ["notation-treble", "notation-bass", "notation-alto"],
        apply: { notationDifficulty: 4, notationKeyMode: "none" }
      },
      {
        id: "notation_l5",
        levelNumber: 5,
        title: { de: "Stufe 5 • Blattspiel Tonarten (1–2 ♯/♭)", en: "Level 5 • Key Signatures (1–2 ♯/♭)" },
        desc: {
          de: "G-, D-, F- & B-Dur im Notensystem (±2 Hilfslinien) mit vorgegebenen Vorzeichen",
          en: "G, D, F & Bb Major key signatures on the staff (±2 ledgers)"
        },
        modes: ["notation-treble", "notation-bass", "notation-alto"],
        apply: { notationDifficulty: 2, notationKeyMode: "easy" }
      },
      {
        id: "notation_l6",
        levelNumber: 6,
        title: { de: "Stufe 6 • Alle Tonarten + ♮ (1–6 ♯/♭)", en: "Level 6 • All Key Signatures + ♮ (1–6 ♯/♭)" },
        desc: {
          de: "Alle 12 Vorzeichen-Tonarten (±3 Hilfslinien) inklusive Auflösungszeichen (♮)",
          en: "All 12 key signatures (±3 ledgers) including natural signs (♮)"
        },
        modes: ["notation-treble", "notation-bass", "notation-alto"],
        apply: { notationDifficulty: 4, notationKeyMode: "all" }
      },
      {
        id: "notation_l7",
        levelNumber: 7,
        title: { de: "Stufe 7 • Symbole, Begriffe & Ablauf", en: "Level 7 • Symbols, Terms & Roadmaps" },
        desc: {
          de: "Dynamik, Tempo, Artikulation, Verzierungen, Coda, Segno & Spielreihenfolgen",
          en: "Dynamics, tempo, articulation, ornaments, Coda, Segno & score roadmaps"
        },
        modes: ["notation-symbols"],
        apply: { notationDifficulty: 5, notationKeyMode: "none" }
      },
      {
        id: "notation_l8",
        levelNumber: 8,
        title: { de: "Stufe 8 • Intervalle lesen", en: "Level 8 • Reading intervals" },
        desc: {
          de: "Melodische und harmonische Intervalle bis zur Oktave in drei Schlüsseln",
          en: "Melodic and harmonic intervals up to the octave in three clefs"
        },
        modes: ["notation-interval-melodic", "notation-interval-harmonic"],
        apply: { notationDifficulty: 6, notationKeyMode: "easy" }
      }
    ]
  },
  mixed: { accent: "lilac", presets: MIXED_EXAM_PRESETS }
};

// Prüfungs-Snapshots (Wiedergabe & Notenbild in der Auswertung) haben je Übungsart eine andere Form.
// Statt eines Schemas pro Art gelten strukturelle Grenzen: nur JSON-Grundtypen, begrenzte Tiefe/Länge,
// harmlose Schlüsselnamen. Felder, die als Bezeichner in SVG/HTML oder Nachschlage-Tabellen landen,
// dürfen nur aus einfachen Zeichen bestehen (kein Markup aus manipulierten Sicherungen).
const EXAM_SNAPSHOT_LIMITS = Object.freeze({ maxDepth: 4, maxKeys: 40, maxArray: 128, maxString: 240, maxNodes: 2500 });
const EXAM_SNAPSHOT_KEY_RE = /^[A-Za-z][A-Za-z0-9_]{0,39}$/;
const EXAM_SNAPSHOT_ID_FIELDS = new Set([
  "type", "clefId", "keySignatureId", "svgKey", "flowScenarioId", "promptKind", "melodyStyle",
  "grooveKind", "activeTimeSig", "chordKey", "currentKey", "chosenKey", "targetKey", "cellKey", "rhythmKey"
]);
const EXAM_SNAPSHOT_ID_RE = /^[\p{L}\p{N}_#.+\-/:♭♯]{0,48}$/u;

function sanitizeExamAudioSnapshot(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const L = EXAM_SNAPSHOT_LIMITS;
  let nodes = 0;
  const clean = (value, depth, key) => {
    if (++nodes > L.maxNodes) return undefined;
    if (value === null) return null;
    if (typeof value === "boolean") return value;
    if (typeof value === "number") return Number.isFinite(value) ? value : undefined;
    if (typeof value === "string") {
      if (key && EXAM_SNAPSHOT_ID_FIELDS.has(key)) return EXAM_SNAPSHOT_ID_RE.test(value) ? value : undefined;
      return value.slice(0, L.maxString);
    }
    if (typeof value !== "object" || depth >= L.maxDepth) return undefined;
    if (Array.isArray(value)) {
      const arr = [];
      for (const item of value.slice(0, L.maxArray)) {
        const c = clean(item, depth + 1, key);
        arr.push(c === undefined ? null : c);
      }
      return arr;
    }
    const obj = {};
    let count = 0;
    for (const k of Object.keys(value)) {
      if (count >= L.maxKeys) break;
      if (!EXAM_SNAPSHOT_KEY_RE.test(k)) continue;
      const c = clean(value[k], depth + 1, k);
      if (c === undefined) continue;
      obj[k] = c;
      count++;
    }
    return obj;
  };
  const out = clean(raw, 0, "");
  return out && nodes <= L.maxNodes ? out : null;
}

function sanitizeExamReviewItem(raw, idx = 0) {
  if (!raw || typeof raw !== "object") return null;
  const mode = String(raw.mode || "cadence").slice(0, 36);
  const status = ["correct", "partial", "wrong", "skipped"].includes(raw.status) ? raw.status : "wrong";
  const scoreNum = Number(raw.score);
  const score = Number.isFinite(scoreNum) ? Math.max(0, Math.min(1, Math.round(scoreNum * 100) / 100)) : 0;
  const audioSnapshot = sanitizeExamAudioSnapshot(raw.audioSnapshot);
  return {
    qIndex: Math.max(1, parseInt(raw.qIndex, 10) || (idx + 1)),
    mode: mode,
    status: status,
    score: score,
    chosenKey: raw.chosenKey !== undefined && raw.chosenKey !== null ? String(raw.chosenKey).slice(0, 40) : null,
    targetKey: raw.targetKey !== undefined && raw.targetKey !== null ? String(raw.targetKey).slice(0, 40) : null,
    chosenLabel: String(raw.chosenLabel || "").slice(0, 140),
    targetLabel: String(raw.targetLabel || "").slice(0, 140),
    detailNote: String(raw.detailNote || "").slice(0, 120),
    audioSnapshot: audioSnapshot
  };
}

function sanitizeExamHistoryEntry(raw, idx = 0) {
  if (!raw || typeof raw !== "object") return null;
  const categoryKey = Object.prototype.hasOwnProperty.call(EXAM_CATEGORY_LEVELS, raw.categoryKey)
    ? raw.categoryKey
    : null;
  if (!categoryKey) return null;
  const presets = EXAM_CATEGORY_LEVELS[categoryKey].presets;
  const preset = presets.find(p => p.id === raw.levelId) || presets[0];
  const totalQuestions = Math.max(1, Math.min(50, parseInt(raw.totalQuestions, 10) || 10));
  const earnedNum = Number(raw.earnedScore);
  const earnedScore = Number.isFinite(earnedNum)
    ? Math.max(0, Math.min(totalQuestions, Math.round(earnedNum * 100) / 100))
    : 0;
  const percent = Math.max(0, Math.min(100, Math.round(Number.isFinite(Number(raw.percent)) ? Number(raw.percent) : (earnedScore / totalQuestions) * 100)));
  const breakdown = Array.isArray(raw.moduleBreakdown)
    ? raw.moduleBreakdown.map(b => {
        if (!b || typeof b !== "object" || !b.mode) return null;
        const tot = Math.max(1, parseInt(b.total, 10) || 1);
        const er = Math.max(0, Math.min(tot, Math.round((Number(b.earned) || 0) * 100) / 100));
        return {
          mode: String(b.mode).slice(0, 36),
          total: tot,
          earned: er,
          correct: Math.max(0, Math.min(tot, parseInt(b.correct, 10) || 0))
        };
      }).filter(Boolean).slice(0, 10)
    : [];
  const reviewItems = Array.isArray(raw.reviewItems)
    ? raw.reviewItems.map((it, i) => sanitizeExamReviewItem(it, i)).filter(Boolean).slice(0, 50)
    : [];
  const completedAtNum = Number(raw.completedAt);
  const completedAt = Number.isFinite(completedAtNum) && completedAtNum > 0
    ? Math.round(completedAtNum)
    : (Date.parse(raw.completedAt) || Date.now());
  return {
    id: String(raw.id || `exam_${completedAt}_${idx}`).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48),
    categoryKey: categoryKey,
    levelId: preset.id,
    levelNumber: preset.levelNumber,
    totalQuestions: totalQuestions,
    earnedScore: earnedScore,
    correctCount: Math.max(0, Math.min(totalQuestions, parseInt(raw.correctCount, 10) || 0)),
    partialCount: Math.max(0, Math.min(totalQuestions, parseInt(raw.partialCount, 10) || 0)),
    wrongCount: Math.max(0, Math.min(totalQuestions, parseInt(raw.wrongCount, 10) || 0)),
    percent: percent,
    durationSec: Math.max(0, Math.min(7200, Math.round(Number(raw.durationSec) || 0))),
    feedbackMode: raw.feedbackMode === "instant" ? "instant" : "blind",
    maxReplays: raw.maxReplays === 0 ? 0 : 2,
    completedAt: completedAt,
    moduleBreakdown: breakdown,
    reviewItems: reviewItems
  };
}

function sanitizeExamHistoryArray(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.map((e, i) => sanitizeExamHistoryEntry(e, i)).filter(Boolean).slice(0, 25);
}

// ---------- WIEDERHOLUNGSPRÜFUNG (profile.examRefresh, Logik in js/exam.js) ----------
// Bestandene Prüfungen (ab EXAM_REFRESH_PASS_PERCENT) bekommen einen eigenen, vom 25er-Verlauf unabhängigen
// Eintrag je Kategorie & Stufe: { "kategorie:stufen-id": [stufe, fällig-tag, bestanden-tag] }. Stufe = Index in
// EXAM_REFRESH_INTERVAL_DAYS, Tage wie in profile.levelStats (Tage seit 1970, UTC). Ab dem Fällig-Tag fragt die
// Prüfungskarte freiwillig nach einer Wiederholung. Eigene Auswahl-Prüfungen (Intervalle/Solfège) zählen nicht,
// weil ihr Inhalt jedes Mal ein anderer sein kann.
const EXAM_REFRESH_INTERVAL_DAYS = [30, 90, 180];
const EXAM_REFRESH_PASS_PERCENT = 80;

function getExamRefreshKey(categoryKey, levelId) {
  return `${categoryKey}:${levelId}`;
}

function isExamPresetRefreshable(preset) {
  return Boolean(preset && !preset.isCustomIntervalExam && !preset.isCustomSolfegeExam);
}

/** Preset zu einem examRefresh-Schlüssel (null = unbekannt oder nicht wiederholbar) */
function getExamRefreshPreset(key) {
  const sep = String(key || "").indexOf(":");
  if (sep < 1) return null;
  const categoryKey = key.slice(0, sep);
  const levelId = key.slice(sep + 1);
  if (!Object.prototype.hasOwnProperty.call(EXAM_CATEGORY_LEVELS, categoryKey)) return null;
  const preset = EXAM_CATEGORY_LEVELS[categoryKey].presets.find(p => p.id === levelId);
  return isExamPresetRefreshable(preset) ? preset : null;
}

function sanitizeExamRefresh(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const maxStage = EXAM_REFRESH_INTERVAL_DAYS.length - 1;
  const clean = {};
  Object.keys(raw).forEach(key => {
    const rec = raw[key];
    if (!getExamRefreshPreset(key) || !Array.isArray(rec) || rec.length !== 3) return;
    const [stage, due, passedDay] = rec;
    if (!Number.isInteger(due) || due <= 0 || !Number.isInteger(passedDay) || passedDay <= 0) return;
    clean[key] = [Number.isInteger(stage) && stage >= 0 && stage <= maxStage ? stage : 0, due, passedDay];
  });
  return clean;
}

/**
 * Lokaler Kalendertag als Tages-Integer (Tage seit 1970 für das lokale Datum). Einzige Quelle für
 * getLevelStatsDay (js/categories.js) – steht hier, weil die Profil-Migration schon beim Laden läuft.
 * Nie Math.floor(ms / 86400000): Das wäre der UTC-Tag und läge östlich von UTC nach Mitternacht einen Tag zurück.
 */
function getLocalCalendarDayIndex(nowMs = Date.now()) {
  let d = new Date(nowMs);
  if (Number.isNaN(d.getTime())) d = new Date();
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
}

/**
 * Schema 3: Wiederholungs-Plan aus dem bisherigen Prüfungsverlauf ableiten (letzte bestandene Prüfung je Stufe).
 * Fällig frühestens EXAM_REFRESH_INTERVAL_DAYS[0] Tage nach dem Bestehen, sonst verteilt über die nächsten 3 Wochen.
 */
function deriveExamRefreshFromHistory(history, today = getLocalCalendarDayIndex()) {
  if (!Array.isArray(history)) return {};
  const lastPass = {};
  history.forEach(entry => {
    if (!entry || typeof entry !== "object") return;
    const key = getExamRefreshKey(entry.categoryKey, entry.levelId);
    const pct = Number(entry.percent);
    const at = Number(entry.completedAt);
    if (!getExamRefreshPreset(key) || !(pct >= EXAM_REFRESH_PASS_PERCENT) || !(at > 0)) return;
    const day = getLocalCalendarDayIndex(at);
    if (!lastPass[key] || day > lastPass[key]) lastPass[key] = day;
  });
  const keys = Object.keys(lastPass).sort((a, b) => lastPass[a] - lastPass[b]);
  const out = {};
  keys.forEach((key, idx) => {
    const spread = Math.floor(idx * NODE_REFRESH_MIGRATION_SPREAD_DAYS / keys.length);
    out[key] = [0, Math.max(lastPass[key] + EXAM_REFRESH_INTERVAL_DAYS[0], today + 1 + spread), lastPass[key]];
  });
  return out;
}

const METRONOME_MIN_BPM = 30;
const METRONOME_MAX_BPM = 240;
const METRONOME_DEFAULT_BPM = 120;
const METRONOME_MIN_BEATS = 1;
const METRONOME_MAX_BEATS = 16;
const METRONOME_BEAT_STATES = ["normal", "accent", "muted"];
const METRONOME_SHUFFLE = "shuffle";
const METRONOME_VALID_SUBDIVISIONS = [1, 2, 3, 4, METRONOME_SHUFFLE];

// Unterteilung aus Profil/Knopf lesen: 1–4 Klicks pro Schlag oder „shuffle“
function normalizeMetronomeSubdivision(raw) {
  if (raw === METRONOME_SHUFFLE) return METRONOME_SHUFFLE;
  const num = parseInt(raw, 10);
  return METRONOME_VALID_SUBDIVISIONS.includes(num) ? num : 1;
}

// Klick-Zeitpunkte innerhalb eines Schlags (Anteil 0–1).
// Shuffle = geswingte Achtel im Triolen-Feeling: lang–kurz (1. und 3. Triolen-Achtel)
function getMetronomeSubOffsets(sub) {
  if (sub === METRONOME_SHUFFLE) return [0, 2 / 3];
  const n = normalizeMetronomeSubdivision(sub);
  return Array.from({ length: n }, (_, i) => i / n);
}

function getMetronomeShortestStepSec(sub, bpm) {
  const offsets = getMetronomeSubOffsets(sub).concat([1]);
  let minGap = 1;
  for (let i = 1; i < offsets.length; i++) minGap = Math.min(minGap, offsets[i] - offsets[i - 1]);
  return (60 / clampMetronomeBpm(bpm)) * minGap;
}

function clampMetronomeBpm(bpm) {
  const num = Math.round(Number(bpm) || METRONOME_DEFAULT_BPM);
  return Math.max(METRONOME_MIN_BPM, Math.min(METRONOME_MAX_BPM, num));
}

function getDefaultMeterBeats(beatCount) {
  const n = Math.max(METRONOME_MIN_BEATS, Math.min(METRONOME_MAX_BEATS, parseInt(beatCount, 10) || 4));
  const out = [];
  for (let i = 0; i < n; i++) {
    if (i === 0) out.push("accent");
    else if (n === 5 && i === 3) out.push("accent");
    else if (n === 6 && i === 3) out.push("accent");
    else if (n === 7 && (i === 2 || i === 4)) out.push("accent");
    else out.push("normal");
  }
  return out;
}

function sanitizeMetronomeBeatsArray(rawBeats) {
  if (!Array.isArray(rawBeats) || rawBeats.length === 0) {
    return getDefaultMeterBeats(4);
  }
  return rawBeats
    .slice(0, METRONOME_MAX_BEATS)
    .map(v => (METRONOME_BEAT_STATES.includes(v) ? v : "normal"));
}

function createDefaultMetronomeProfiles() {
  const t = typeof tr === "function" ? tr : ((de) => de);
  return [
    {
      id: "metro_default_4_4",
      name: t("4/4 Standard", "4/4 Standard"),
      bpm: 120,
      beats: ["accent", "normal", "normal", "normal"],
      subdivision: 1
    },
    {
      id: "metro_default_3_4",
      name: t("3/4 Walzer", "3/4 Waltz"),
      bpm: 104,
      beats: ["accent", "normal", "normal"],
      subdivision: 1
    },
    {
      id: "metro_default_gap_4_4",
      name: t("4/4 Gap (3 stumm)", "4/4 Gap (Beat 3 mute)"),
      bpm: 96,
      beats: ["accent", "normal", "muted", "normal"],
      subdivision: 1
    }
  ];
}

const METRONOME_SOUND_PROFILES = Object.freeze(["standard", "woodblock", "cowbell", "rimshot"]);
const DEFAULT_METRONOME_SOUND = "standard";

const METRONOME_SOUND_PERCUSSION_MAP = Object.freeze({
  standard:  Object.freeze({ accent: "accent",         normal: "tick",         sub: "tick" }),
  woodblock: Object.freeze({ accent: "wood_accent",    normal: "wood_tick",    sub: "wood_sub" }),
  cowbell:   Object.freeze({ accent: "cowbell_accent", normal: "cowbell_tick", sub: "cowbell_sub" }),
  rimshot:   Object.freeze({ accent: "rimshot_accent", normal: "rimshot_tick", sub: "rimshot_sub" })
});

const METRONOME_SOUND_I18N_KEYS = Object.freeze({
  standard:  "metro.soundStandard",
  woodblock: "metro.soundWoodblock",
  cowbell:   "metro.soundCowbell",
  rimshot:   "metro.soundRimshot"
});

const METRONOME_SOUND_FALLBACK_LABELS = Object.freeze({
  standard:  { de: "Standard-Klick", en: "Standard Click" },
  woodblock: { de: "Woodblock",      en: "Woodblock" },
  cowbell:   { de: "Cowbell",        en: "Cowbell" },
  rimshot:   { de: "Rimshot",        en: "Rimshot" }
});

function normalizeMetronomeSoundProfile(raw) {
  return METRONOME_SOUND_PROFILES.includes(raw) ? raw : DEFAULT_METRONOME_SOUND;
}

function getMetronomeSoundLabel(soundKey) {
  const key = normalizeMetronomeSoundProfile(soundKey);
  const i18nKey = METRONOME_SOUND_I18N_KEYS[key];
  if (typeof getStaticI18nText === "function" && i18nKey) {
    const localized = getStaticI18nText(i18nKey);
    if (localized) return localized;
  }
  const fb = METRONOME_SOUND_FALLBACK_LABELS[key] || METRONOME_SOUND_FALLBACK_LABELS.standard;
  return typeof tr === "function" ? tr(fb.de, fb.en) : fb.de;
}

function resolveMetronomePercussionKind(soundProfile, beatState, subIdx = 0) {
  const key = normalizeMetronomeSoundProfile(soundProfile);
  const map = METRONOME_SOUND_PERCUSSION_MAP[key] || METRONOME_SOUND_PERCUSSION_MAP.standard;
  if (subIdx > 0) return map.sub;
  return beatState === "accent" ? map.accent : map.normal;
}

function sanitizeMetronomeProfileEntry(raw, fallbackIdx = 0) {
  if (!raw || typeof raw !== "object") return null;
  const beats = sanitizeMetronomeBeatsArray(raw.beats);
  const bpm = clampMetronomeBpm(raw.bpm);
  const subdivision = normalizeMetronomeSubdivision(raw.subdivision);
  const sound = METRONOME_SOUND_PROFILES.includes(raw.sound) ? raw.sound : null;
  const fallbackName = `${beats.length}/4 · ${bpm} BPM`;
  const name = truncateUserText(raw.name || "", 32) || fallbackName;
  return {
    id: String(raw.id || `metro_${Date.now()}_${fallbackIdx}`).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48) || `metro_${fallbackIdx}`,
    name,
    bpm,
    beats,
    subdivision,
    sound
  };
}

const DEFAULT_METRONOME_MIX = Object.freeze({
  master: 1.0,
  accent: 1.0,
  normal: 0.8
});

function sanitizeMetronomeMixValue(val, fallback) {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.round(Math.max(0, Math.min(1, num)) * 100) / 100;
}

function sanitizeMetronomeMix(raw) {
  const src = (raw && typeof raw === "object") ? raw : {};
  return {
    master: sanitizeMetronomeMixValue(src.master, DEFAULT_METRONOME_MIX.master),
    accent: sanitizeMetronomeMixValue(src.accent, DEFAULT_METRONOME_MIX.accent),
    normal: sanitizeMetronomeMixValue(src.normal, DEFAULT_METRONOME_MIX.normal)
  };
}

const REVERB_INSTRUMENT_KEYS = ["piano", "guitar", "strings", "brass", "voice", "bass"];
const STEM_REVERB_PRESETS = Object.freeze({
  dry:     Object.freeze({ piano: 0.00, guitar: 0.00, strings: 0.00, brass: 0.00, voice: 0.00, bass: 0.00 }),
  natural: Object.freeze({ piano: 0.24, guitar: 0.28, strings: 0.34, brass: 0.40, voice: 0.40, bass: 0.06 }),
  concert: Object.freeze({ piano: 0.48, guitar: 0.60, strings: 0.66, brass: 0.80, voice: 0.74, bass: 0.16 })
});
const LEGACY_STEM_REVERB_PRESETS_V1 = Object.freeze({
  natural: Object.freeze({ piano: 0.24, guitar: 0.22, strings: 0.34, brass: 0.26, voice: 0.30, bass: 0.06 }),
  concert: Object.freeze({ piano: 0.48, guitar: 0.42, strings: 0.56, brass: 0.46, voice: 0.52, bass: 0.16 })
});
const DEFAULT_PIANO_SOUND = Object.freeze({
  character: "natural",
  tone: "focus",
  reverb: 0.06,
  instruments: { ...STEM_REVERB_PRESETS.natural, piano: 0.06 }
});
const PIANO_REVERB_BY_CHAR = Object.freeze({
  dry: 0.0,
  natural: 0.24,
  concert: 0.48
});
const DEFAULT_DRONE_MIX = Object.freeze({
  pad: 0.50,
  tone: 1.00
});
const DEFAULT_BREAK_REMINDER_ENABLED = true;
const DEFAULT_BREAK_REMINDER_MINUTES = 15;
const BREAK_REMINDER_MIN_MINUTES = 5;
const BREAK_REMINDER_MAX_MINUTES = 30;

function sanitizeBreakReminderMinutes(val) {
  const num = parseInt(val, 10);
  if (!Number.isFinite(num)) return DEFAULT_BREAK_REMINDER_MINUTES;
  return Math.max(BREAK_REMINDER_MIN_MINUTES, Math.min(BREAK_REMINDER_MAX_MINUTES, num));
}

function sanitizePianoSound(raw) {
  const src = (raw && typeof raw === "object") ? raw : DEFAULT_PIANO_SOUND;
  const legacyTone = ["dry", "concert"].includes(src.legacyTone) ? src.legacyTone : null;
  const tone = ["focus", "natural", "warm"].includes(src.tone) || (legacyTone && src.tone === legacyTone)
    ? src.tone : DEFAULT_PIANO_SOUND.tone;
  const charKey = Object.prototype.hasOwnProperty.call(PIANO_REVERB_BY_CHAR, src.character)
    ? src.character
    : DEFAULT_PIANO_SOUND.character;
  const presetMap = STEM_REVERB_PRESETS[charKey] || STEM_REVERB_PRESETS.natural;
  const rawInstMap = (src.instruments && typeof src.instruments === "object") ? src.instruments : {};
  const instruments = {};
  REVERB_INSTRUMENT_KEYS.forEach(stemKey => {
    const rawVal = Object.prototype.hasOwnProperty.call(rawInstMap, stemKey)
      ? rawInstMap[stemKey]
      : (stemKey === "piano" ? src.reverb : undefined);
    instruments[stemKey] = sanitizeMetronomeMixValue(rawVal, presetMap[stemKey] ?? DEFAULT_PIANO_SOUND.reverb);
  });
  return {
    character: charKey,
    tone,
    ...(legacyTone ? { legacyTone } : {}),
    reverb: instruments.piano,
    instruments: instruments
  };
}

// Ältere Raumklang-Standards wandern einmalig auf die neuen Standardwerte (Merker: pianoSoundDefaultV2),
// solange der Nutzer die Hall-Regler nicht manuell angepasst hat.
function migratePianoSoundDefaults(raw) {
  const ps = raw?.pianoSound;
  if (raw?.pianoSoundDefaultV2 || !ps || typeof ps !== "object") return ps;
  const charKey = ps.character === "concert" ? "concert" : (ps.character === "natural" ? "natural" : "");
  const legacyMap = charKey ? LEGACY_STEM_REVERB_PRESETS_V1[charKey] : null;
  const nextMap = charKey ? STEM_REVERB_PRESETS[charKey] : null;
  if (!legacyMap || !nextMap) return ps;
  if (ps.reverb != null && Number(ps.reverb) !== legacyMap.piano) return ps;
  const inst = (ps.instruments && typeof ps.instruments === "object") ? ps.instruments : null;
  if (!inst) return { ...ps, instruments: { ...nextMap } };
  const matchesLegacy = REVERB_INSTRUMENT_KEYS.every(stemKey => {
    if (!Object.prototype.hasOwnProperty.call(inst, stemKey)) return true;
    const num = Number(inst[stemKey]);
    return Number.isFinite(num) && Math.abs(num - legacyMap[stemKey]) < 0.001;
  });
  if (!matchesLegacy) return ps;
  return { ...ps, reverb: nextMap.piano, instruments: { ...nextMap } };
}

// Ältere Flächen-Standards (70 % bzw. 60 %) wandern einmalig auf den neuen Standard 50 % (Merker: droneMixDefaultV3).
const LEGACY_DRONE_PAD_DEFAULTS = [0.70, 0.60];
function migrateDroneMixDefault(raw) {
  const mix = raw?.droneMix;
  if (raw?.droneMixDefaultV3 || !mix || typeof mix !== "object") return mix;
  const padNum = Number(mix.pad);
  if (LEGACY_DRONE_PAD_DEFAULTS.some(def => Math.abs(padNum - def) < 0.001)) {
    return { ...mix, pad: DEFAULT_DRONE_MIX.pad };
  }
  return mix;
}

function sanitizeDroneMix(raw) {
  const src = (raw && typeof raw === "object") ? raw : {};
  return {
    pad: sanitizeMetronomeMixValue(src.pad, DEFAULT_DRONE_MIX.pad),
    tone: sanitizeMetronomeMixValue(src.tone, DEFAULT_DRONE_MIX.tone)
  };
}

// Struktur-Version des gespeicherten Profils (lauschebaer_profile_v1). Ändert sich die Struktur so, dass
// alte Daten umgebaut werden müssen: hochzählen und in migrateUserProfileSchema() einen Schritt ergänzen.
// 1 = alles vor Einführung des Felds, 2 = eigene Themes nur noch im Profil (Theme-Speicher ist reiner Cache),
// 3 = Auffrisch-Plan für sichere Stufen in profile.levelStats & Wiederholungsprüfungen (profile.examRefresh),
// 4 = Gemerkte Übungen (profile.savedExercises) & mehrstufige Übungsreihen in profile.mixes (steps[]),
// 5 = Frühere Maskottchen-Accessoire-Felder (companionAccessory / companionAccessories) entfernt.
// 6 = Klavierklang unabhängig vom Raumcharakter.
// 7 = Anzeige-Option für Kadenz-Stufen (profile.harmonyLabels: "roman" | "functions"), Standard römisch.
// 8 = separate Stufen für Fehlerhören und musikalische Merkmale.
// 9 = eigene Stufe für Modulationen.
const PROFILE_SCHEMA_VERSION = 9;

/** Schema 3: Auffrisch-Plan für sichere Stufen (Einträge mit 5 Werten), fällig verteilt ab morgen */
function migrateLevelStatsRefreshPlan(rawStats, today = getLocalCalendarDayIndex()) {
  if (!rawStats || typeof rawStats !== "object" || Array.isArray(rawStats)) return rawStats;
  const out = { ...rawStats };
  const mastered = Object.keys(out)
    .filter(key => Array.isArray(out[key]) && out[key].length === 5 && out[key][4] === 1 && Number.isInteger(out[key][2]))
    .sort((a, b) => out[a][2] - out[b][2]);
  mastered.forEach((key, idx) => {
    const rec = out[key];
    const spread = Math.floor(idx * NODE_REFRESH_MIGRATION_SPREAD_DAYS / mastered.length);
    const due = Math.max(rec[2] + NODE_REFRESH_INTERVAL_DAYS[0], today + 1 + spread);
    out[key] = [...rec, 0, due, 0];
  });
  return out;
}

/**
 * Bringt ein gespeichertes bzw. importiertes Roh-Profil schrittweise auf PROFILE_SCHEMA_VERSION.
 * Läuft vor sanitizeUserProfile(). options.legacyCustomThemes: Alt-Themes aus dem Theme-Speicher dieses
 * Geräts (nur beim Laden, nie beim Import einer Sicherung – die ersetzt alles).
 */
function migrateUserProfileSchema(raw, options = {}) {
  if (!raw || typeof raw !== "object") return raw;
  const out = { ...raw };
  const stored = Number(raw.schemaVersion);
  let version = Number.isInteger(stored) && stored >= 1 ? stored : 1;
  if (version < 2) {
    // 1 → 2: Eigene Themes lagen teils nur im Theme-Speicher. Lücken im Profil einmalig daraus füllen.
    const legacy = Array.isArray(options.legacyCustomThemes) ? options.legacyCustomThemes : null;
    if (legacy) {
      const slots = Array.isArray(out.customThemes) ? out.customThemes.slice(0, 3) : [];
      for (let i = 0; i < 3; i++) {
        if (!slots[i] && legacy[i]) slots[i] = legacy[i];
        else if (!slots[i]) slots[i] = null;
      }
      out.customThemes = slots;
    }
    version = 2;
  }
  if (version < 3) {
    // 2 → 3: Sichere Stufen bekommen einen Auffrisch-Plan. Damit nach dem Update nicht alles auf einmal
    // fällig ist, werden sie über die nächsten 3 Wochen verteilt – am längsten nicht geübte zuerst.
    if (out.levelStats) out.levelStats = migrateLevelStatsRefreshPlan(out.levelStats);
    // Bestandene Prüfungen aus dem Verlauf bekommen ihren Wiederholungs-Plan
    if (!out.examRefresh && Array.isArray(out.examHistory)) out.examRefresh = deriveExamRefreshFromHistory(out.examHistory);
    version = 3;
  }
  if (version < 4) {
    // 3 → 4: Bisherige Einzel-Mixe werden verlustfrei migriert:
    // - Selbst angelegte Einzel-Übungen wandern zusätzlich in profile.savedExercises, damit sie sofort einzeln
    //   und als Bausteine in neuen Übungsreihen bereitstehen.
    // - Unveränderte Standard-Mixe (mix_warmup, mix_intervals, mix_groove ohne steps) werden auf die neuen
    //   mehrstufigen Standard-Mixe aktualisiert.
    if (Array.isArray(out.mixes)) {
      const defaultsById = new Map(createDefaultMixes().map(m => [m.id, m]));
      const migratedSaved = Array.isArray(out.savedExercises) ? [...out.savedExercises] : [];
      const migratedMixes = out.mixes.map((m, idx) => {
        if (!m || typeof m !== "object") return null;
        if (Array.isArray(m.steps) && m.steps.length > 0) return m;
        const id = String(m.id || "");
        if (LEGACY_DEFAULT_MIX_IDS.has(id) && defaultsById.has(id)) {
          return defaultsById.get(id);
        }
        // Selbst angelegte Einzel-Übung als gemerkte Übung sichern
        migratedSaved.push({
          ...m,
          id: `ex_${id || `migrated_${idx}`}`
        });
        return m;
      }).filter(Boolean);
      out.mixes = migratedMixes;
      if (!Array.isArray(out.savedExercises) && migratedSaved.length > 0) {
        out.savedExercises = migratedSaved;
      }
    }
    version = 4;
  }
  if (version < 5) {
    // 4 → 5: Lauscher-Looks / Accessoires sind entfallen – Alt-Felder aus bestehenden Profilen bereinigen
    delete out.companionAccessory;
    delete out.companionAccessories;
    version = 5;
  }
  if (version < 6) {
    // Bis Schema 5 bestimmte der Raum auch den Anschlag. Alte Farben erhalten,
    // selbst wenn später auf einen der neuen Klänge gewechselt wird.
    const ps = out.pianoSound || {};
    const tone = ["dry", "concert"].includes(ps.character) ? ps.character : "natural";
    out.pianoSound = { ...ps, tone, ...(tone === "natural" ? {} : { legacyTone: tone }) };
    version = 6;
  }
  if (version < 7) {
    // 6 → 7: Kadenzen zeigen wahlweise Funktionssymbole. Bestehende Profile behalten die gewohnten
    // römischen Stufen; nur ein bereits gültiger Wert bleibt erhalten.
    out.harmonyLabels = out.harmonyLabels === "functions" ? "functions" : "roman";
    version = 7;
  }
  if (version < 8) {
    // Die beiden Hörübungen speichern ihre Stufen getrennt vom Melodieumfang.
    // Sicherungen ohne Übungsstand dürfen beim Import keinen Stand vortäuschen.
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { phraseErrorLevel: 1, phraseFeatureLevel: 1, ...out.practice };
    }
    version = 8;
  }
  if (version < 9) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { modulationLevel: 1, ...out.practice };
    }
    version = 9;
  }
  out.schemaVersion = version;
  return out;
}

const VALID_INTERVAL_DISTANCE_HELP = ["off", "semitones", "keys", "frets"];

function sanitizeIntervalDistanceHelp(raw) {
  const val = String(raw || "").trim().toLowerCase();
  return VALID_INTERVAL_DISTANCE_HELP.includes(val) ? val : "off";
}

const VALID_HOME_QUICK_MIX_MODES = ["auto", "custom"];
function sanitizeHomeQuickMixMode(raw, fallback = "auto") {
  const val = String(raw || "").trim().toLowerCase();
  if (VALID_HOME_QUICK_MIX_MODES.includes(val)) return val;
  return VALID_HOME_QUICK_MIX_MODES.includes(fallback) ? fallback : "auto";
}

function createDefaultProfile() {
  return {
    schemaVersion: PROFILE_SCHEMA_VERSION,
    name: "",
    role: PROFILE_ROLE_DEFAULT,
    instruments: ["Klavier"],
    focus: "allround",
    focuses: ["allround"],
    notation: "de",
    notationManual: false,
    intervalNotation: "de",
    intervalNotationManual: false,
    intervalDistanceHelp: "off",
    intervalDistanceHelpManual: false,
    exerciseHints: false,
    exerciseHintsManual: false,
    // Tempo in BPM oder nur „langsam … schnell“ (Einstellungen → Übungen & Lernhilfen, js/tempo-display.js);
    // ohne eigene Wahl entscheidet der Entdecker-Modus (dort ohne BPM)
    tempoShowBpm: true,
    tempoShowBpmManual: false,
    solfegeLabels: "syllables",
    // Kadenz-Anzeige: römische Stufen (Standard) oder Funktionssymbole (B6, Schema 7)
    harmonyLabels: "roman",
    breakReminderEnabled: DEFAULT_BREAK_REMINDER_ENABLED,
    breakReminderMinutes: DEFAULT_BREAK_REMINDER_MINUTES,
    savedExercises: [],
    mixes: createDefaultMixes(),
    metronomeProfiles: createDefaultMetronomeProfiles(),
    metronomeMix: sanitizeMetronomeMix(DEFAULT_METRONOME_MIX),
    metronomeSound: DEFAULT_METRONOME_SOUND,
    pianoSound: sanitizePianoSound(DEFAULT_PIANO_SOUND),
    pianoSoundDefaultV2: true,
    droneMix: sanitizeDroneMix(DEFAULT_DRONE_MIX),
    droneMixDefaultV2: true,
    droneMixDefaultV3: true,
    customThemes: [null, null, null],
    examHistory: [],
    examRefresh: {},
    hasPracticed: false,
    showHomeQuickMixes: false,
    homeQuickMixMode: "auto",
    singAlongTips: true,
    singAlongPause: false,
    singAlongIntroCounts: {},
    singAlongIntroDone: false,
    singVoiceRange: "",
    exerciseTutorials: true,
    seenTutorials: [],
    modesRootHintSeen: false,
    chordRootHintSeen: false,
    cadenceKeyHintSeen: false,
    tuner: {},
    showAchievements: true,
    showProgressHints: true,
    showCategoryDetails: false,
    // Lauschebär-Sticker auf der Übungsbühne (Einstellungen → Optik & Farbschema)
    showStageSticker: true,
    dailyRoundLength: 12,
    weeklyGoalDays: 0,
    // Aktiver Lernpfad (js/learning-paths.js); der Fortschritt selbst wird nur abgeleitet
    learningPath: { activeId: "", startedDay: 0 },
    selectedTitleId: "",
    achievements: typeof createDefaultAchievementsData === "function"
      ? createDefaultAchievementsData()
      : { unlocked: {}, stats: {} },
    practice: {},
    reviewWeights: {},
    reviewConfusions: {},
    levelStats: {}
  };
}

// ---------- SCHWÄCHEN-GEWICHTE (profile.reviewWeights) ----------
// Pro Übung (Scope, z. B. "interval-melodic", "notation-symbols:2") und Element ein Gewicht samt Tag
// der letzten Änderung: { scope: { key: [gewicht, tag] } }. Fehler erhöhen, Treffer senken es; es klingt
// mit den Tagen ab. Steuert nur, wie oft die Zufallsauswahl ein Element zieht (js/generators.js).
// Bleibt lokal und wandert mit in die Profil-Sicherung.
const REVIEW_WEIGHT_MAX = 4;
const REVIEW_WEIGHT_MIN = 0.15;           // darunter wird ein Eintrag gelöscht
const REVIEW_WEIGHTS_MAX_SCOPES = 48;
const REVIEW_WEIGHTS_MAX_KEYS_PER_SCOPE = 32;

// Gemeinsame Prüfung für abklingende Werte je Übung: { scope: { key: [wert, tag] } }
function sanitizeDecayingScopeMap(raw, { isValidKey, maxKeysPerScope }) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out = {};
  const today = Math.floor(Date.now() / 86400000);
  // Abgeklungene Einträge (siehe getEffectiveReviewWeight, Halbwertszeit 4 Tage) beim Laden aufräumen
  const isStillRelevant = (rec) => rec[0] * Math.pow(0.5, Math.max(0, today - rec[1]) / 4) >= REVIEW_WEIGHT_MIN;
  Object.entries(raw).slice(0, REVIEW_WEIGHTS_MAX_SCOPES * 2).forEach(([scope, entries]) => {
    if (Object.keys(out).length >= REVIEW_WEIGHTS_MAX_SCOPES) return;
    if (!/^[a-z0-9:-]{2,40}$/.test(scope) || !entries || typeof entries !== "object" || Array.isArray(entries)) return;
    const clean = Object.entries(entries)
      .filter(([key, rec]) => isValidKey(key) && Array.isArray(rec) && rec.length === 2 &&
        Number.isFinite(rec[0]) && rec[0] >= REVIEW_WEIGHT_MIN && Number.isInteger(rec[1]) && rec[1] > 0 && isStillRelevant(rec))
      .map(([key, rec]) => [key, [Math.min(REVIEW_WEIGHT_MAX, Math.round(rec[0] * 100) / 100), rec[1]]])
      .sort((a, b) => b[1][0] - a[1][0]) // bei zu vielen Einträgen die stärksten behalten
      .slice(0, maxKeysPerScope);
    if (clean.length) out[scope] = Object.fromEntries(clean);
  });
  return out;
}

function sanitizeReviewWeights(raw) {
  return sanitizeDecayingScopeMap(raw, {
    isValidKey: key => key.length >= 1 && key.length <= 64,
    maxKeysPerScope: REVIEW_WEIGHTS_MAX_KEYS_PER_SCOPE
  });
}

// ---------- VERWECHSLUNGEN (profile.reviewConfusions) ----------
// Welche Antwort beim Üben für welche gehalten wurde: { scope: { "gesucht>gewählt": [gewicht, tag] } }.
// Gleiche Regeln wie die Schwächen-Gewichte (Halbwertszeit 4 Tage, Obergrenze 4). Grundlage für Hinweise
// wie „Kleine & große Sexte verwechselst du gerade öfter“. Nur beim Üben, nie in Prüfungen.
const REVIEW_CONFUSIONS_MAX_PAIRS_PER_SCOPE = 24;
const REVIEW_CONFUSION_KEY_RE = /^[^>]{1,64}>[^>]{1,64}$/;

function sanitizeReviewConfusions(raw) {
  return sanitizeDecayingScopeMap(raw, {
    isValidKey: key => REVIEW_CONFUSION_KEY_RE.test(key) && key.split(">")[0] !== key.split(">")[1],
    maxKeysPerScope: REVIEW_CONFUSIONS_MAX_PAIRS_PER_SCOPE
  });
}

// ---------- ÜBUNGSSTAND ----------
// Zuletzt gewählte Übung sowie Stufe & Optionen je Übung. Liegt im Profil (profile.practice),
// überdauert Neustarts („Weiterüben“ macht dort weiter) und wandert mit in die Profil-Sicherung.
// Hier nur die strukturelle Prüfung (läuft schon beim Laden des Profils, bevor notation.js/
// generators.js geladen sind); die Feinprüfung gegen die Musik-Kataloge macht
// applyPracticeProgressToSettings() in js/state.js.

// Stufen-Schlüssel in state.settings → Übung aus EXERCISE_MODE_REGISTRY mit maximaler Stufenliste (Obergrenze)
const PRACTICE_LEVEL_KEYS = (() => {
  const out = {};
  for (const [mode, spec] of Object.entries(EXERCISE_MODE_REGISTRY)) {
    const key = spec.levelSettingKey;
    if (!key || key === "melodyRange") continue;
    const prevMode = out[key];
    const prevLen = prevMode ? EXERCISE_MODE_REGISTRY[prevMode].levels.length : -1;
    if (!prevMode || spec.levels.length > prevLen) {
      out[key] = mode;
    }
  }
  return out;
})();

const PRACTICE_PITCH_CLASS_VALUES = Array.from({ length: 12 }, (_, pc) => String(pc));

// Akkordübungen mit wählbarem Grundton (state.settings.chordRoot, Standard "0" = C)
const CHORD_ROOT_MODES = Object.freeze(["chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions", "chord-type-inversion"]);

// Optionen: Liste = erlaubte Werte, "bool" = Wahrheitswert, RegExp = Format (Feinprüfung später)
const PRACTICE_OPTION_RULES = {
  cadencePos: ["last", "random"],
  intervalCustomRoot: ["random", ...PRACTICE_PITCH_CLASS_VALUES],
  intervalCustomScale: ["ionian", "aeolian", "harm_minor", "mel_minor", "dorian", "phrygian", "lydian", "mixolydian", "locrian", "chromatic"],
  intervalCustomScope: ["triad", "lower", "upper", "full"],
  intervalMelodicThenHarmonic: "bool",
  solfegeCustomKey: ["random", "C", "G", "D", "A", "E", "B", "F#", "Db", "Ab", "Eb", "Bb", "F"],
  solfegeCustomTonality: ["major", "minor"],
  solfegeCustomRange: ["do-fa", "sol-do", "full"],
  solfegeCustomOctave: ["single", "multi"],
  melodyRange: EXERCISE_MODE_REGISTRY.melody.levels,
  melodyKeyMode: ["fixed", "random"],
  melodyOctaveMode: ["single", "multi"],
  melodyStyle: ["steady", "rhythmic", "dictation"],
  melodyPulse: "bool",
  modesRootPad: "bool",
  modesRoot: ["auto", "random", ...PRACTICE_PITCH_CLASS_VALUES],
  chordRoot: ["random", ...PRACTICE_PITCH_CLASS_VALUES],
  rhythmTapReadMode: "bool",
  rhythmTapClick: "bool",
  rhythmDictationGuided: "bool",
  notationKeyMode: /^[A-Za-z0-9#_-]{1,24}$/,
  notationKeyTrainerClef: /^notation-[a-z]{3,10}$/,
  singIntervalDirection: ["up", "down", "mixed"],
  midiIntervalDirection: ["up", "down", "mixed"]
};

function getPracticeValidModes() {
  return Object.keys(EXERCISE_MODE_REGISTRY);
}

function sanitizePracticeProgress(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out = {};
  if (typeof raw.mode === "string" && getExerciseModeSpec(raw.mode)) {
    out.mode = raw.mode;
  }
  Object.entries(PRACTICE_LEVEL_KEYS).forEach(([key, catalogMode]) => {
    const levels = getExerciseModeSpec(catalogMode)?.levels || [];
    const lvl = parseInt(raw[key], 10);
    if (levels.includes(lvl)) out[key] = lvl;
  });
  const trainerLvl = parseInt(raw.notationKeyTrainerLevel, 10);
  if (trainerLvl >= 1 && trainerLvl <= 3) out.notationKeyTrainerLevel = trainerLvl;
  Object.entries(PRACTICE_OPTION_RULES).forEach(([key, rule]) => {
    const val = raw[key];
    if (rule === "bool") {
      if (typeof val === "boolean") out[key] = val;
    } else if (Array.isArray(rule)) {
      if (typeof val === "string" && rule.includes(val)) out[key] = val;
    } else if (rule instanceof RegExp) {
      if (typeof val === "string" && rule.test(val)) out[key] = val;
    }
  });
  // Eigene Intervall-Auswahl: null (= aus der Tonleiter) oder 2–8 Intervall-Kürzel (mehr = zurück zur Tonleiter)
  if (Array.isArray(raw.intervalCustomPool)) {
    const pool = Array.from(new Set(raw.intervalCustomPool
      .filter(k => typeof k === "string" && /^[A-Za-z0-9]{2,4}$/.test(k))));
    if (pool.length >= 2 && pool.length <= 8) out.intervalCustomPool = pool;
  }
  return out;
}

// ---------- STAND PRO STUFE (profile.levelStats) ----------
// Pro Übungsstufe (Schlüssel wie getExerciseNodeKey in js/categories.js, z. B. "interval-melodic:3",
// "cadence:2:last"): [gelöst, jüngste Ergebnisse, tag, übungstage, sicher]. „Jüngste Ergebnisse“ sind die
// bis zu 20 zuletzt gelösten Aufgaben als Bitfeld (Bit 0 = jüngste, 1 = auf Anhieb richtig); Tag = Tage seit
// 1970 (UTC) der letzten Aufgabe; Übungstage = an wie vielen Tagen die Stufe geübt wurde; sicher = 0/1
// (gemerkt, damit das Häkchen erst bei echtem Rückschritt wieder verschwindet, siehe js/categories.js).
// Ältere Einträge mit nur 3 Werten gelten als 1 Übungstag, nicht sicher. Nur beim Üben.
// Ab Schema 3 folgt der Auffrisch-Plan sicherer Stufen (js/categories.js, Wiederholen mit wachsenden Abständen):
// [..., auffrisch-stufe, fällig-tag, check-aufgaben]. Auffrisch-Stufe = Index in NODE_REFRESH_INTERVAL_DAYS,
// fällig-tag = Tag (wie oben), ab dem die Stufe wieder dran ist, check-aufgaben = wie viele Aufgaben des
// laufenden Auffrisch-Checks schon gelöst sind (ihre Ergebnisse stehen in den jüngsten Bits). Nicht sichere
// Stufen tragen [0, 0, 0].
// Intervalllesen ergänzt 3 Varianten × 8 Stufen × 5 Vorzeichengruppen.
const LEVEL_STATS_MAX_ENTRIES = 270;
const LEVEL_STATS_WINDOW = 20;
const LEVEL_STATS_WINDOW_MASK = (1 << LEVEL_STATS_WINDOW) - 1;
const LEVEL_STATS_SOLVED_MAX = 1000000;
const LEVEL_STATS_KEY_RE = /^[a-z0-9:-]{3,48}$/;
const LEVEL_STATS_DAYS_MAX = 9999;
// Auffrisch-Abstände in Tagen: nach dem Sicher-Werden 7 Tage, nach jedem bestandenen Auffrisch-Check der nächste
const NODE_REFRESH_INTERVAL_DAYS = [7, 14, 30, 60, 120];
const NODE_REFRESH_CHECK_TASKS = 5;           // so viele Aufgaben umfasst ein Auffrisch-Check
const NODE_REFRESH_MIGRATION_SPREAD_DAYS = 21; // Schema 3: vorhandene sichere Stufen über 3 Wochen verteilen

/**
 * Auffrisch-Felder eines levelStats-Eintrags: [stufe, fällig-tag, check-aufgaben]. Sichere Stufen ohne Plan
 * (Einträge mit 5 Werten) sind 7 Tage nach dem letzten Üben fällig; nicht sichere tragen keinen Plan.
 */
function sanitizeNodeRefreshFields(rec, mastered) {
  if (!mastered) return [0, 0, 0];
  const maxStage = NODE_REFRESH_INTERVAL_DAYS.length - 1;
  const stage = Number.isInteger(rec[5]) && rec[5] >= 0 && rec[5] <= maxStage ? rec[5] : 0;
  const due = Number.isInteger(rec[6]) && rec[6] > 0 ? rec[6] : rec[2] + NODE_REFRESH_INTERVAL_DAYS[0];
  const check = Number.isInteger(rec[7]) && rec[7] >= 0 && rec[7] < NODE_REFRESH_CHECK_TASKS ? rec[7] : 0;
  return [stage, due, check];
}

function sanitizeLevelStats(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const clean = Object.entries(raw)
    .filter(([key, rec]) => LEVEL_STATS_KEY_RE.test(key) && Array.isArray(rec) && (rec.length === 3 || rec.length === 5 || rec.length === 8) &&
      Number.isInteger(rec[0]) && rec[0] >= 1 &&
      Number.isInteger(rec[1]) && rec[1] >= 0 && rec[1] <= LEVEL_STATS_WINDOW_MASK &&
      Number.isInteger(rec[2]) && rec[2] > 0)
    .map(([key, rec]) => {
      const solved = Math.min(LEVEL_STATS_SOLVED_MAX, rec[0]);
      // Nur so viele Ergebnis-Bits, wie Aufgaben gelöst wurden
      const bits = rec[1] & ((1 << Math.min(solved, LEVEL_STATS_WINDOW)) - 1);
      const rawDays = Number.isInteger(rec[3]) ? rec[3] : 1;
      const days = Math.max(1, Math.min(LEVEL_STATS_DAYS_MAX, solved, rawDays));
      const mastered = rec[4] === 1 ? 1 : 0;
      return [key, [solved, bits, rec[2], days, mastered, ...sanitizeNodeRefreshFields(rec, mastered)]];
    })
    .sort((a, b) => b[1][2] - a[1][2]) // bei zu vielen Einträgen die zuletzt geübten behalten
    .slice(0, LEVEL_STATS_MAX_ENTRIES);
  return Object.fromEntries(clean);
}

const EXERCISE_CONFIG_ALLOWED_KEY_MODES = ["fixed", "easy", "all"];
const EXERCISE_CONFIG_ALLOWED_TIME_SIGS = ["4/4", "3/4", "6/8", "odd", "random"];

/**
 * Bereinigt eine vollständige Übungskonfiguration (Modus, Stufe, optionales Tempo & modusspezifische Optionen).
 * Wird für gemerkte Übungen, Mix-Schritte und geteilte Übungen genutzt.
 */
function sanitizeExerciseConfig(raw, options = {}) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const fallbackMode = options.fallbackMode || null;
  const spec = typeof raw.mode === "string" ? getExerciseModeSpec(raw.mode) : null;
  const mode = spec ? raw.mode : (fallbackMode && getExerciseModeSpec(fallbackMode) ? fallbackMode : null);
  if (!mode) return null;

  const validLevels = getExerciseModeSpec(mode)?.levels || [];
  let level = validLevels[0] ?? 1;
  if (mode === "melody") {
    const mr = raw.melodyRange || raw.level;
    level = validLevels.includes(mr) ? mr : "do-fa";
  } else if (mode === "interval-custom") {
    level = 1;
  } else {
    const parsed = parseInt(raw.level, 10);
    level = validLevels.includes(parsed) ? parsed : (validLevels[0] ?? 1);
  }

  const out = { mode, level };

  const bpmNum = parseInt(raw.bpm, 10);
  out.bpm = (doesExerciseModeSupportBpm(mode) && Number.isFinite(bpmNum) && bpmNum >= 55 && bpmNum <= 160) ? bpmNum : 0;

  if (mode === "cadence-endings" || mode === "cadence-endings-minor") {
    if (EXERCISE_CONFIG_ALLOWED_KEY_MODES.includes(raw.keyMode) && raw.keyMode !== "fixed") {
      out.keyMode = raw.keyMode;
    }
  }

  if (mode === "cadence" || mode === "cadence-minor") {
    if (raw.cadencePos === "random") out.cadencePos = "random";
    if (EXERCISE_CONFIG_ALLOWED_KEY_MODES.includes(raw.keyMode) && raw.keyMode !== "fixed") {
      out.keyMode = raw.keyMode;
    }
    const ts = raw.timeSignature || raw.timeSig;
    if (EXERCISE_CONFIG_ALLOWED_TIME_SIGS.includes(ts) && ts !== "4/4") {
      out.timeSignature = ts;
    }
  }

  if (mode === "interval-melodic" || mode === "interval-melodic-down" || mode === "interval-custom") {
    if (raw.intervalMelodicThenHarmonic === true) out.intervalMelodicThenHarmonic = true;
  }

  if (mode === "interval-custom") {
    if (PRACTICE_OPTION_RULES.intervalCustomRoot.includes(raw.intervalCustomRoot)) {
      out.intervalCustomRoot = raw.intervalCustomRoot;
    }
    if (PRACTICE_OPTION_RULES.intervalCustomScale.includes(raw.intervalCustomScale)) {
      out.intervalCustomScale = raw.intervalCustomScale;
    }
    if (PRACTICE_OPTION_RULES.intervalCustomScope.includes(raw.intervalCustomScope)) {
      out.intervalCustomScope = raw.intervalCustomScope;
    }
    if (Array.isArray(raw.intervalCustomPool)) {
      const pool = Array.from(new Set(raw.intervalCustomPool
        .filter(k => typeof k === "string" && /^[A-Za-z0-9]{2,4}$/.test(k))));
      if (pool.length >= 2 && pool.length <= 8) out.intervalCustomPool = pool;
    }
  }

  if (mode === "solfege" && level === 17) {
    if (PRACTICE_OPTION_RULES.solfegeCustomKey.includes(raw.solfegeCustomKey)) {
      out.solfegeCustomKey = raw.solfegeCustomKey;
    }
    if (PRACTICE_OPTION_RULES.solfegeCustomTonality.includes(raw.solfegeCustomTonality)) {
      out.solfegeCustomTonality = raw.solfegeCustomTonality;
    }
    if (PRACTICE_OPTION_RULES.solfegeCustomRange.includes(raw.solfegeCustomRange)) {
      out.solfegeCustomRange = raw.solfegeCustomRange;
    }
    if (PRACTICE_OPTION_RULES.solfegeCustomOctave.includes(raw.solfegeCustomOctave)) {
      out.solfegeCustomOctave = raw.solfegeCustomOctave;
    }
  }

  if (mode === "melody") {
    out.melodyRange = level;
    if (PRACTICE_OPTION_RULES.melodyKeyMode.includes(raw.melodyKeyMode) && raw.melodyKeyMode !== "fixed") {
      out.melodyKeyMode = raw.melodyKeyMode;
    }
    if (PRACTICE_OPTION_RULES.melodyOctaveMode.includes(raw.melodyOctaveMode) && raw.melodyOctaveMode !== "single") {
      out.melodyOctaveMode = raw.melodyOctaveMode;
    }
    if (PRACTICE_OPTION_RULES.melodyStyle.includes(raw.melodyStyle) && raw.melodyStyle !== "steady") {
      out.melodyStyle = raw.melodyStyle;
    }
    if (raw.melodyPulse === false) {
      out.melodyPulse = false;
    }
  }

  if (mode === "rhythm-tap") {
    if (raw.rhythmTapReadMode === true) out.rhythmTapReadMode = true;
    if (raw.rhythmTapClick === false) out.rhythmTapClick = false;
  }

  if (mode.startsWith("modes-")) {
    if (PRACTICE_OPTION_RULES.modesRoot.includes(raw.modesRoot) && raw.modesRoot !== "auto") {
      out.modesRoot = raw.modesRoot;
    }
    if (raw.modesRootPad === true) out.modesRootPad = true;
  }

  if (CHORD_ROOT_MODES.includes(mode) && PRACTICE_OPTION_RULES.chordRoot.includes(raw.chordRoot) && raw.chordRoot !== "0") {
    out.chordRoot = raw.chordRoot;
  }

  if (mode.startsWith("notation-") && !isNotationTheoryMode(mode) && raw.notationKeyMode) {
    const nkm = typeof normalizeNotationKeyMode === "function"
      ? normalizeNotationKeyMode(raw.notationKeyMode)
      : String(raw.notationKeyMode).slice(0, 16);
    if (nkm && nkm !== "none") out.notationKeyMode = nkm;
  }

  if (mode === "sing-interval" && PRACTICE_OPTION_RULES.singIntervalDirection.includes(raw.singIntervalDirection) && raw.singIntervalDirection !== "up") {
    out.singIntervalDirection = raw.singIntervalDirection;
  }
  if (mode === "midi-interval" && PRACTICE_OPTION_RULES.midiIntervalDirection.includes(raw.midiIntervalDirection) && raw.midiIntervalDirection !== "up") {
    out.midiIntervalDirection = raw.midiIntervalDirection;
  }

  return out;
}

/** Stabile Signatur einer Übungskonfiguration (ohne id/title), um Duplikate beim Merken zu erkennen. */
function getExerciseConfigSignature(raw) {
  const clean = sanitizeExerciseConfig(raw);
  if (!clean) return "";
  const sorted = {};
  Object.keys(clean).sort().forEach(k => {
    const v = clean[k];
    sorted[k] = Array.isArray(v) ? [...v].sort() : v;
  });
  return JSON.stringify(sorted);
}

function getDefaultExerciseLabelForCatalog(mode) {
  const spec = getExerciseModeSpec(mode);
  if (spec && spec.label) return spec.label;
  if (mode === "interval-custom") return "Intervalle • Eigene Auswahl";
  return String(mode || "");
}

function sanitizeSavedExerciseEntry(raw, fallbackIdx = 0) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const cfg = sanitizeExerciseConfig(raw);
  if (!cfg) return null;
  const idStr = String(raw.id || `ex_${Date.now()}_${fallbackIdx}`).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
  const titleStr = truncateUserText(raw.title || "", 36) || getDefaultExerciseLabelForCatalog(cfg.mode);
  return {
    id: idStr || `ex_${Date.now()}_${fallbackIdx}`,
    title: titleStr,
    ...cfg
  };
}

function sanitizeMixStep(raw, fallbackIdx = 0) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const cfg = sanitizeExerciseConfig(raw, { fallbackMode: raw.fallbackMode || null });
  if (!cfg) return null;
  const limitType = raw.limitType === "minutes" ? "minutes" : "tasks";
  const defaultVal = limitType === "minutes" ? MIX_STEP_DEFAULT_MINUTES : MIX_STEP_DEFAULT_TASKS;
  const parsedVal = parseInt(raw.limitValue, 10);
  const limitValue = Number.isFinite(parsedVal)
    ? Math.max(MIX_STEP_MIN_LIMIT, Math.min(MIX_STEP_MAX_LIMIT, parsedVal))
    : defaultVal;
  const titleStr = truncateUserText(raw.title || "", 36) || getDefaultExerciseLabelForCatalog(cfg.mode);
  const out = {
    title: titleStr,
    ...cfg,
    limitType,
    limitValue
  };
  if (typeof raw.savedExerciseId === "string" && raw.savedExerciseId) {
    const cleanRef = raw.savedExerciseId.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
    if (cleanRef) out.savedExerciseId = cleanRef;
  }
  return out;
}

function sanitizeMixEntry(raw, fallbackIdx = 0) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  let steps = [];
  if (Array.isArray(raw.steps) && raw.steps.length > 0) {
    steps = raw.steps.map((s, idx) => sanitizeMixStep(s, idx)).filter(Boolean).slice(0, MIX_MAX_STEPS);
  } else {
    // Alt-Format (Schema ≤ 3): einzelne Übung direkt auf dem Mix-Objekt → in 1-Schritt-Reihe umwandeln
    const legacyMode = typeof raw.mode === "string" && getExerciseModeSpec(raw.mode) ? raw.mode : "cadence";
    const singleStep = sanitizeMixStep({
      ...raw,
      mode: legacyMode,
      limitType: raw.limitType === "minutes" ? "minutes" : "tasks",
      limitValue: raw.limitValue ?? MIX_STEP_DEFAULT_TASKS
    }, 0);
    if (singleStep) steps = [singleStep];
  }
  if (steps.length === 0) return null;
  const idStr = String(raw.id || `mix_${Date.now()}_${fallbackIdx}`).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
  const firstStep = steps[0];
  const titleStr = truncateUserText(raw.title || "", 36) || firstStep.title || getDefaultExerciseLabelForCatalog(firstStep.mode);
  return {
    id: idStr || `mix_${Date.now()}_${fallbackIdx}`,
    title: titleStr,
    steps
  };
}

// Erlaubte Stufen für das flexible Wochenziel (0 = Aus, sonst 2–7 Tage pro Woche)
const WEEKLY_GOAL_OPTIONS = [0, 2, 3, 4, 5, 7];

function sanitizeWeeklyGoalDays(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return 0;
  const rounded = Math.round(n);
  if (rounded === 0) return 0;
  if (rounded >= 2 && rounded <= 7 && n === rounded) return rounded;
  return 0;
}

// Aktiver Lernpfad: nur Format prüfen – ob die ID (noch) im Katalog steht, entscheidet getActiveLearningPath()
function sanitizeLearningPathState(raw) {
  const src = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const id = typeof src.activeId === "string" && /^[a-z0-9-]{2,40}$/.test(src.activeId) ? src.activeId : "";
  const day = Number(src.startedDay);
  return {
    activeId: id,
    startedDay: id && Number.isInteger(day) && day > 0 && day < 1e6 ? day : 0
  };
}

function sanitizeUserProfile(raw) {
  const def = createDefaultProfile();
  if (!raw || typeof raw !== "object") return def;

  const validRole = (typeof raw.role === "string" && Object.prototype.hasOwnProperty.call(PROFILE_ROLE_OPTIONS, raw.role))
    ? raw.role
    : PROFILE_ROLE_DEFAULT;
  const validInstruments = Array.isArray(raw.instruments)
    ? Array.from(new Set(
        raw.instruments
          .map(i => (i === "Schlagzeug" ? "Percussion" : i))
          .filter(i => PROFILE_INSTRUMENT_OPTIONS.includes(i))
      )).slice(0, PROFILE_INSTRUMENT_OPTIONS.length)
    : def.instruments;
  const focuses = normalizeProfileFocuses(raw.focuses, raw.focus);
  const breakEnabled = raw.breakReminderEnabled === undefined ? DEFAULT_BREAK_REMINDER_ENABLED : Boolean(raw.breakReminderEnabled);
  const breakMinutes = sanitizeBreakReminderMinutes(raw.breakReminderMinutes);

  let savedExercises = def.savedExercises;
  if (Array.isArray(raw.savedExercises)) {
    savedExercises = raw.savedExercises.map((e, idx) => sanitizeSavedExerciseEntry(e, idx)).filter(Boolean).slice(0, SAVED_EXERCISES_MAX);
  }

  let mixes = def.mixes;
  if (Array.isArray(raw.mixes)) {
    mixes = raw.mixes.map((m, idx) => sanitizeMixEntry(m, idx)).filter(Boolean).slice(0, 16);
  }

  let metronomeProfiles = def.metronomeProfiles;
  if (Array.isArray(raw.metronomeProfiles)) {
    metronomeProfiles = raw.metronomeProfiles
      .map((mp, idx) => sanitizeMetronomeProfileEntry(mp, idx))
      .filter(Boolean)
      .slice(0, 16);
  }

  const customThemes = Array.isArray(raw.customThemes)
    ? sanitizeCustomThemesArray(raw.customThemes)
    : def.customThemes;

  const examHistory = Array.isArray(raw.examHistory)
    ? sanitizeExamHistoryArray(raw.examHistory)
    : [];

  return {
    schemaVersion: PROFILE_SCHEMA_VERSION,
    name: truncateUserText(raw.name || "", 24),
    role: validRole,
    instruments: validInstruments,
    focus: focuses[0] || "allround",
    focuses: focuses,
    notation: raw.notation === "intl" ? "intl" : "de",
    notationManual: Boolean(raw.notationManual),
    intervalNotation: raw.intervalNotation === "intl" ? "intl" : "de",
    intervalNotationManual: Boolean(raw.intervalNotationManual),
    intervalDistanceHelp: sanitizeIntervalDistanceHelp(raw.intervalDistanceHelp),
    intervalDistanceHelpManual: Boolean(raw.intervalDistanceHelpManual),
    exerciseHints: Boolean(raw.exerciseHints),
    exerciseHintsManual: Boolean(raw.exerciseHintsManual),
    tempoShowBpm: raw.tempoShowBpm !== false,
    tempoShowBpmManual: Boolean(raw.tempoShowBpmManual),
    solfegeLabels: raw.solfegeLabels === "numbers" ? "numbers" : "syllables",
    harmonyLabels: raw.harmonyLabels === "functions" ? "functions" : "roman",
    breakReminderEnabled: breakEnabled,
    breakReminderMinutes: breakMinutes,
    savedExercises: savedExercises,
    mixes: mixes,
    metronomeProfiles: metronomeProfiles,
    metronomeMix: sanitizeMetronomeMix(raw.metronomeMix),
    metronomeSound: normalizeMetronomeSoundProfile(raw.metronomeSound),
    pianoSound: sanitizePianoSound(migratePianoSoundDefaults(raw)),
    pianoSoundDefaultV2: true,
    droneMix: sanitizeDroneMix(migrateDroneMixDefault(raw)),
    droneMixDefaultV2: true,
    droneMixDefaultV3: true,
    customThemes: customThemes,
    examHistory: examHistory,
    examRefresh: sanitizeExamRefresh(raw.examRefresh),
    // Ältere Profile (vor Einführung des Felds) gelten als „schon geübt“
    hasPracticed: raw.hasPracticed === undefined ? true : Boolean(raw.hasPracticed),
    showHomeQuickMixes: Boolean(raw.showHomeQuickMixes),
    homeQuickMixMode: sanitizeHomeQuickMixMode(raw.homeQuickMixMode, raw.showHomeQuickMixes ? "custom" : "auto"),
    singAlongTips: raw.singAlongTips !== false,
    singAlongPause: Boolean(raw.singAlongPause),
    singAlongIntroCounts: (raw.singAlongIntroCounts && typeof raw.singAlongIntroCounts === "object")
      ? Object.fromEntries(Object.entries(raw.singAlongIntroCounts)
          .filter(([k, v]) => /^[a-z-]{3,32}$/.test(k) && Number.isFinite(Number(v)))
          .map(([k, v]) => [k, Math.max(0, Math.min(99, Math.round(Number(v))))]))
      : {},
    singAlongIntroDone: Boolean(raw.singAlongIntroDone),
    // Stimmlage für „… treffen“ ("" = noch nicht gewählt)
    singVoiceRange: ["mixed", "soprano", "alto", "tenor", "bass"].includes(raw.singVoiceRange) ? raw.singVoiceRange : "",
    exerciseTutorials: raw.exerciseTutorials !== false,
    seenTutorials: Array.isArray(raw.seenTutorials)
      ? Array.from(new Set(raw.seenTutorials.filter(k => typeof k === "string" && /^[a-z0-9-]{2,32}$/.test(k)))).slice(0, 32)
      : [],
    modesRootHintSeen: Boolean(raw.modesRootHintSeen),
    chordRootHintSeen: Boolean(raw.chordRootHintSeen),
    cadenceKeyHintSeen: Boolean(raw.cadenceKeyHintSeen),
    tuner: sanitizeTunerPrefs(raw.tuner),
    showAchievements: raw.showAchievements !== false,
    showProgressHints: raw.showProgressHints !== false,
    showCategoryDetails: raw.showCategoryDetails === true,
    showStageSticker: raw.showStageSticker !== false,
    // Tagesrunde: Kurz 6 / Normal 12 / Lang 21 Aufgaben (gleiche Werte wie DAILY_ROUND_LENGTHS in js/daily-round.js)
    dailyRoundLength: [6, 12, 21].includes(Number(raw.dailyRoundLength)) ? Number(raw.dailyRoundLength) : 12,
    weeklyGoalDays: sanitizeWeeklyGoalDays(raw.weeklyGoalDays),
    learningPath: sanitizeLearningPathState(raw.learningPath),
    selectedTitleId: typeof raw.selectedTitleId === "string" && /^[a-z0-9-]{2,32}$/.test(raw.selectedTitleId)
      ? raw.selectedTitleId
      : "",
    achievements: typeof sanitizeAchievementsData === "function"
      ? sanitizeAchievementsData(raw.achievements)
      : (raw.achievements && typeof raw.achievements === "object" ? raw.achievements : { unlocked: {}, stats: {} }),
    practice: sanitizePracticeProgress(raw.practice),
    reviewWeights: sanitizeReviewWeights(raw.reviewWeights),
    reviewConfusions: sanitizeReviewConfusions(raw.reviewConfusions),
    levelStats: sanitizeLevelStats(raw.levelStats)
  };
}

function loadUserProfile() {
  try {
    if (typeof localStorage === "undefined") return createDefaultProfile();
    const raw = localStorage.getItem(PERSONAL_PROFILE_STORAGE_KEY);
    if (!raw) {
      // Kein Profil, aber evtl. Alt-Themes aus einer sehr frühen Version
      const def = createDefaultProfile();
      def.customThemes = loadLegacyCustomThemesFromStorage();
      return def;
    }
    const parsed = JSON.parse(raw);
    const needsLegacyThemes = !(Number(parsed?.schemaVersion) >= 2);
    return sanitizeUserProfile(migrateUserProfileSchema(parsed, {
      legacyCustomThemes: needsLegacyThemes ? loadLegacyCustomThemesFromStorage() : null
    }));
  } catch (_err) {
    const def = createDefaultProfile();
    def.customThemes = loadLegacyCustomThemesFromStorage();
    return def;
  }
}

// Die Start-Aufgabe, die app.js beim Laden im Hintergrund erzeugt, darf nichts speichern: Bei einem Erststart
// stünde sonst schon ein Profil im Speicher, isFirstRunOnboardingNeeded() wäre falsch und der Willkommens-
// Assistent würde übersprungen (u. a. nach dem Neuinstallieren der Android-App). Änderungen bleiben im
// Arbeitsspeicher und landen mit dem nächsten echten Speichern im Profil.
let _profilePersistSuspendDepth = 0;

function runWithoutProfilePersist(fn) {
  _profilePersistSuspendDepth += 1;
  try {
    return fn();
  } finally {
    _profilePersistSuspendDepth -= 1;
  }
}

function buildPersistedUserProfile(profile) {
  const sanitized = sanitizeUserProfile(profile);
  const compactThemes = sanitized.customThemes.map(t => t ? {
    id: t.id,
    slotIndex: t.slotIndex,
    name: t.name,
    colors: t.colors,
    updatedAt: t.updatedAt
  } : null);
  return {
    sanitized,
    persisted: { ...sanitized, customThemes: compactThemes }
  };
}

/**
 * Speichert das Profil. Rückgabe true, wenn das Profil selbst sicher im localStorage steht
 * (der Theme-Darstellungs-Cache zählt nicht). options.silent: keinen allgemeinen Speicher-Hinweis zeigen.
 */
function saveUserProfile(profile, options = null) {
  if (_profilePersistSuspendDepth > 0) return true;
  let sanitized = null;
  try {
    if (typeof localStorage === "undefined") return false;
    const built = buildPersistedUserProfile(profile);
    sanitized = built.sanitized;
    localStorage.setItem(PERSONAL_PROFILE_STORAGE_KEY, JSON.stringify(built.persisted));
  } catch (_err) {
    if (!options?.silent) notifyStorageSaveFailed();
    return false;
  }
  try {
    saveCustomThemesToStorage(sanitized.customThemes);
    syncNativeStorageMirror();
    if (typeof scheduleLocalRemindersContentRefresh === "function") scheduleLocalRemindersContentRefresh();
  } catch (_cacheErr) {}
  return true;
}

function formatSessionMMSS(totalSec) {
  const safe = Math.max(0, Math.floor(Number(totalSec) || 0));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function resolveEffectiveAppearance(pref) {
  if (pref === "light" || pref === "dark") return pref;
  const prefersDark =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

const CADENCE_DEFAULT_BPM = 120;
const SOLFEGE_DEFAULT_BPM = 120;
const CHORD_ARPEGGIO_DEFAULT_BPM = 80;
const EXERCISE_DEFAULT_BPM = 90;
const WARMUP_DEFAULT_BPM = 80;
const SOLFEGE_LOOP_INTERVAL_MS = 3000;

const MODE_CATEGORY_MAP = Object.fromEntries(
  Object.entries(EXERCISE_MODE_REGISTRY).map(([mode, spec]) => [mode, spec.category])
);

/**
 * Liefert den Kategorie-Schlüssel (z. B. "interval", "chords") für einen Übungsmodus.
 */
function getCategoryForMode(mode) {
  return MODE_CATEGORY_MAP[mode] || "cadence";
}

/**
 * Liefert den lokalisierten Überbegriff einer Kategorie für Top-Bar und Navigation.
 */
function getCategoryTitle(categoryKey) {
  const catNames = {
    mixed: tr("Kombi-Prüfungen", "Combined Exams"),
    cadence: tr("Kadenzen", "Cadences"),
    interval: tr("Intervalle", "Intervals"),
    chords: tr("Akkorde", "Chords"),
    melody: tr("Melodien", "Melodies"),
    solfege: "Solfège",
    rhythm: tr("Rhythmus", "Rhythm"),
    notation: tr("Notation", "Notation"),
    production: tr("Produktion", "Production"),
    modes: tr("Tonleitern & Modi", "Scales & Modes"),
    warmup: tr("Singen", "Singing")
  };
  return catNames[categoryKey] || tr("Übungen", "Exercises");
}
