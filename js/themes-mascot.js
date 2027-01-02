/**
 * Lauscher • Maskottchen-Varianten/Bundles, Themes, Visual-Prefs & Custom-Theme-Kontrast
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

// Die lachende Pose mit offenen Armen gehört zur Freude. Ihre Bildschlüssel
// bleiben auch bei unterschiedlicher Reihenfolge der beiden Bundles eindeutig.
const MASCOT_LAUGHING_POSES = new Set(["quiyau9me", "1qfosbdorf"]);

function standardMascotVariants(map, key) {
  const list = Array.isArray(map?.[key]) ? map[key].filter(Boolean) : [];
  if (key !== "question" && key !== "happy") return list;
  const laughing = map?.question?.find(uri => MASCOT_LAUGHING_POSES.has(getMascotFxPoseKey(uri)));
  if (!laughing) return list;
  return key === "question" ? list.filter(uri => uri !== laughing) : list.concat(laughing);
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
  const list = standardMascotVariants(variantsMap, key);
  if (list.length > 0) return list;
  if (!map) return [];
  // Bis samples/mascot-bundle.js geladen ist: die Start-Pose, für die Startseite dazu die sitzende
  const seated = (typeof LAUSCHER_MASCOT_SEATED_URIS !== "undefined" && LAUSCHER_MASCOT_SEATED_URIS) ? LAUSCHER_MASCOT_SEATED_URIS[key] : "";
  if (map[key] && seated) return [map[key], seated];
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
const MASCOT_HD_SLOTS = new Set(["hero", "space", "stage", "warmup", "break", "welcomeGreet", "welcomeFirstSound", "dailyRound", "homework"]);
let _mascotStartBundleLoad = null;
let _mascotBundleLoad = null;
let _mascotHdBundleLoad = null;
let _mascotMetalBundleLoad = null;
let _mascotMetalHdBundleLoad = null;

function isMascotStartBundleReady() {
  return typeof LAUSCHER_MASCOT_DATA_URIS !== "undefined" && Boolean(LAUSCHER_MASCOT_DATA_URIS);
}

// Lädt die kleinen Start-Posen (1 je Stimmung, ~150 KB). Beim Erststart erst nach der Sprachwahl,
// beim Normalstart sofort während des Startbildschirms (im Mobile-Bundle bereits eingebettet).
function loadMascotStartBundle() {
  if (isMascotStartBundleReady() || isMascotBundleReady()) return Promise.resolve(true);
  if (_mascotStartBundleLoad) return _mascotStartBundleLoad;
  const placeholder = typeof document !== "undefined"
    ? document.querySelector('script[data-lazy-mascot="start"][data-lazy-src]')
    : null;
  if (!placeholder) return Promise.resolve(false);
  _mascotStartBundleLoad = new Promise(resolve => {
    const script = document.createElement("script");
    script.src = placeholder.getAttribute("data-lazy-src");
    script.async = true;
    script.onload = () => {
      const ok = isMascotStartBundleReady();
      if (!ok) {
        _mascotStartBundleLoad = null;
      } else {
        refreshAllVisibleMascotsForTheme(true);
      }
      resolve(ok);
    };
    script.onerror = () => {
      _mascotStartBundleLoad = null;
      script.remove?.();
      resolve(false);
    };
    document.head.appendChild(script);
  });
  return _mascotStartBundleLoad;
}

function isMascotBundleReady() {
  return typeof LAUSCHER_MASCOT_VARIANTS !== "undefined";
}

// Lädt nach dem Start die übrigen kleinen Posen (im Mobile-Bundle sind sie eingebettet). Sichtbare Bären bleiben stehen,
// erst der nächste Wechsel nutzt die volle Auswahl.
function loadMascotBundle() {
  if (isMascotBundleReady()) return Promise.resolve(true);
  if (_mascotBundleLoad) return _mascotBundleLoad;
  const placeholder = typeof document !== "undefined"
    ? document.querySelector('script[data-lazy-mascot="small"][data-lazy-src]')
    : null;
  if (!placeholder) return Promise.resolve(false);
  _mascotBundleLoad = new Promise(resolve => {
    const script = document.createElement("script");
    script.src = placeholder.getAttribute("data-lazy-src");
    script.async = true;
    script.onload = () => {
      const ok = isMascotBundleReady();
      if (!ok) _mascotBundleLoad = null;
      resolve(ok);
    };
    script.onerror = () => {
      _mascotBundleLoad = null;
      script.remove?.();
      resolve(false);
    };
    document.head.appendChild(script);
  });
  return _mascotBundleLoad;
}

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

function isMascotMetalHdBundleReady() {
  return typeof LAUSCHER_MASCOT_METAL_HD_VARIANTS !== "undefined" && Boolean(LAUSCHER_MASCOT_METAL_HD_VARIANTS);
}

function getMascotHdVariantsForMood(key) {
  if (key === "logo") return [];
  if (isMetalMascotThemeActive()) {
    const map = isMascotMetalHdBundleReady() ? LAUSCHER_MASCOT_METAL_HD_VARIANTS : null;
    return Array.isArray(map?.[key]) ? map[key].filter(Boolean) : [];
  }
  return standardMascotVariants(isMascotHdBundleReady() ? LAUSCHER_MASCOT_HD_VARIANTS : null, key);
}

function wantsMascotHd(options) {
  return Boolean(options?.hd || (options?.slot && MASCOT_HD_SLOTS.has(options.slot)));
}

// Lädt die Metal-HD-Posen (~1,88 MB) nur nach, wenn das Metal-Theme aktiv ist oder gewählt wird
// (im Mobile-Bundle sind sie bereits eingebettet).
function loadMascotMetalHdBundle() {
  if (isMascotMetalHdBundleReady()) return Promise.resolve(true);
  if (_mascotMetalHdBundleLoad) return _mascotMetalHdBundleLoad;
  const placeholder = typeof document !== "undefined"
    ? document.querySelector('script[data-lazy-mascot="metal-hd"][data-lazy-src]')
    : null;
  if (!placeholder) return Promise.resolve(false);
  _mascotMetalHdBundleLoad = new Promise(resolve => {
    const script = document.createElement("script");
    script.src = placeholder.getAttribute("data-lazy-src");
    script.async = true;
    script.onload = () => {
      const ok = isMascotMetalHdBundleReady();
      if (!ok) _mascotMetalHdBundleLoad = null;
      if (ok && isMetalMascotThemeActive()) refreshVisibleHdMascots();
      resolve(ok);
    };
    script.onerror = () => {
      _mascotMetalHdBundleLoad = null;
      script.remove?.();
      resolve(false);
    };
    document.head.appendChild(script);
  });
  return _mascotMetalHdBundleLoad;
}

// Lädt das Standard-HD-Bundle im Hintergrund nach (im Mobile-Bundle ist es schon eingebettet) und tauscht danach
// die sichtbaren großen Maskottchen gegen HD-Posen derselben Stimmung. Im Metal-Theme wird gezielt das Metal-HD-Bundle geladen.
function loadMascotHdBundle() {
  if (isMetalMascotThemeActive()) {
    return loadMascotMetalHdBundle();
  }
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
      script.remove?.();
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
    { id: "homeworkStartMascot", slot: "homework", mood: "happy" },
    { id: "welcomeHomeworkMascot", slot: "homework", mood: "happy" }
  ];
  specs.forEach(({ id, slot, mood }) => {
    const el = document.getElementById(id);
    if (!el || !el.innerHTML.trim()) return;
    const curMood = el.querySelector?.("svg[data-mascot-mood]")?.getAttribute("data-mascot-mood") || mood;
    // Mitten im Ton oder in der Rückmeldung weder neu würfeln noch die
    // Zeichenanimation neu starten. Der nächste Bühnenaufruf nutzt bereits HD.
    if ((slot === "stage" || slot === "warmup") && curMood !== "idle") return;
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

// Sitzende Posen für die Kartenkante, über dieselben Bildschlüssel wie die
// Effekt-Anker. Die Reihenfolge der kleinen und der HD-Bundles unterscheidet sich.
const HERO_SEATED_POSES = new Set([
  "1s8h3gdt4b", "99wq508q2", // Instrumentenkoffer
  "dqzsrgou7", "1roasc27ga", // Buch
  "1p8zbu6qwf", "gfuocw81y", // Kopfhörer
  "16c2c8loln", "5lx1z47ha", // lauschend
  "13pzu1wrgb", "1tr21qmb5m", "2ewcfrpw7", "1ny4uwe87m", // Metal, sitzend
  "1vmonhhqz7", "15hup02dae", "1ea5byrufz", "1bv7j5pcwm" // Metal, lauschend
]);

// Die gerunzelte Stirn über der Notenrolle passt zum Grübeln, wirkt bei Fehlern aber vorwurfsvoll.
const MASCOT_STERN_THINKING_POSES = new Set(["1gn8kf2926", "qbpqvjnpb"]);

function isMascotCorrection(slot) {
  // In der Hörlektion und beim ersten Klang steht „thinking“ nur für eine falsche Antwort.
  if (slot === "tutorial" || slot === "welcomeFirstSound") return true;
  return slot === "stage" && typeof document !== "undefined"
    && document.getElementById("centralStageCard")?.classList.contains("stage-wrong");
}

function getMascotAssetUri(mood = "idle", options = null) {
  const key = normalizeMascotMoodKey(mood);
  const useMetal = isMetalMascotThemeActive();
  const hdVariants = wantsMascotHd(options) ? getMascotHdVariantsForMood(key) : [];
  const useHd = hdVariants.length > 0;
  const pool = useHd ? hdVariants : getMascotVariantsForMood(key);
  const seated = options?.slot === "hero" ? pool.filter(uri => HERO_SEATED_POSES.has(getMascotFxPoseKey(uri))) : [];
  const effectiveMetal = useMetal && (useHd
    ? (typeof LAUSCHER_MASCOT_METAL_HD_VARIANTS !== "undefined" && Boolean(LAUSCHER_MASCOT_METAL_HD_VARIANTS))
    : isMascotMetalBundleReady());
  const correction = key === "thinking" && !effectiveMetal && isMascotCorrection(options?.slot);
  const variants = correction ? pool.filter(uri => !MASCOT_STERN_THINKING_POSES.has(getMascotFxPoseKey(uri)))
    : seated.length ? seated : pool;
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
    if (existing && existing.mood === key && existing.isMetal === effectiveMetal && existing.isHd === useHd && variants.includes(existing.uri)) {
      return existing.uri;
    }
  }

  const bagKey = (useHd ? "hd:" : "") + (effectiveMetal ? "metal:" : "std:") + key + (seated.length ? ":hero" : correction ? ":correction" : "");
  const idx = pickNextMascotVariantIndex(bagKey, variants.length);
  const uri = variants[idx] || variants[0];
  if (slotName) {
    _mascotRotationState.slots[slotName] = { mood: key, uri, idx, isMetal: effectiveMetal, isHd: useHd };
  }
  return uri;
}

function refreshAllVisibleMascotsForTheme(force = false) {
  const nextMetal = isMetalMascotThemeActive();
  if (nextMetal) {
    if (!isMascotMetalBundleReady()) loadMascotMetalBundle();
    if (!isMascotMetalHdBundleReady()) loadMascotMetalHdBundle();
  } else if (_mascotMetalHdBundleLoad && !isMascotHdBundleReady()) {
    // Nutzer kam aus Metal zurück zu einem Standard-Theme: Standard-HD jetzt nachladen
    loadMascotHdBundle();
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
    { id: "homeworkStartMascot", slot: "homework", defaultMood: "happy" },
    { id: "welcomeHomeworkMascot", slot: "homework", defaultMood: "happy" }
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
      const hadSwap = Boolean(prevUri && el.classList?.contains?.("mascot-pose-swap"));
      if (hadSwap) {
        el.classList.remove("mascot-pose-swap");
        void el.offsetWidth;
      }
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

    if (state.currentView === "space") {
      rotateMascotSlot("spaceMascotSvg", "idle", { slot: "space", forceRotate: true });
    }
  }, 15000);
}

// Großer, freigestellter Lauschebär wie im Startbildschirm: lauschende Posen in 576 px aus
// samples/mascot-splash-bundle.js (lädt früh, ist also schon beim Erststart scharf), mit Notenfaden ins Ohr (js/mascot-fx.js).
// Genutzt von der ersten Seite des Willkommens-Assistenten (#welcomeLangMascot); den Startbildschirm selbst
// und beim ersten Start auch die erste Seite füllt das Inline-Skript in index.html, bevor dieses Skript lädt. Die Pose bleibt je Look fest, damit sie
// beim Zurückblättern nicht wechselt. Ohne Datei springt eine kleine lauschende Pose ein (.is-lowres).
const _splashMascotPoseIndex = {};

function getSplashMascotPose() {
  const bundle = typeof LAUSCHER_MASCOT_SPLASH !== "undefined" ? LAUSCHER_MASCOT_SPLASH : null;
  if (!bundle) return null;
  const look = isMetalMascotThemeActive() && Array.isArray(bundle.metal) && bundle.metal.length > 0 ? "metal" : "standard";
  const pool = Array.isArray(bundle[look]) ? bundle[look].filter(p => p && p.src) : [];
  if (pool.length === 0) return null;
  if (!Number.isInteger(_splashMascotPoseIndex[look]) || !pool[_splashMascotPoseIndex[look]]) {
    const shown = Number.parseInt(document.getElementById("welcomeLangMascot")?.dataset?.pose, 10);
    _splashMascotPoseIndex[look] = pool[shown] ? shown : Math.floor(Math.random() * pool.length);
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
    host.innerHTML = `<img class="splash-mascot-img" src="${uri}" width="168" height="168" alt="" draggable="false">`;
    return true;
  }
  // Steht die Pose schon da (Inline-Skript in index.html), bleibt sie: Ein neues Bild würde die Einblendung wiederholen
  const shown = host.querySelector?.("img.splash-mascot-img");
  if (shown && shown.getAttribute("src") === pose.src) {
    if (!host.querySelector?.("svg.mascot-fx") && typeof renderSplashMascotFx === "function") {
      renderSplashMascotFx(host, pose.wave);
    }
    return true;
  }
  host.classList.remove("is-lowres");
  host.innerHTML = `<img class="splash-mascot-img" src="${pose.src}" width="576" height="576" decoding="async" alt="" draggable="false">`;
  if (typeof renderSplashMascotFx === "function") renderSplashMascotFx(host, pose.wave);
  return true;
}

function hydrateMascotStaticSlots() {
  // index.html setzt die HD-Pose (samples/splash/*.webp) schon direkt nach dem Splash ein;
  // js/mascot-fx.js lädt mit defer nach, daher wird der Notenfaden hier bei Bedarf ergänzt.
  const splashHost = document.querySelector("#startupSplash .splash-mascot");
  const welcomeHost = document.getElementById("welcomeLangMascot");
  const pose = getSplashMascotPose();
  [splashHost, welcomeHost].forEach((host) => {
    if (!host || !host.querySelector?.("img.splash-mascot-img")) return;
    if (!host.querySelector?.("svg.mascot-fx") && pose?.wave && typeof renderSplashMascotFx === "function") {
      renderSplashMascotFx(host, pose.wave);
    }
  });
  // Fehlt die Splash-Pose, springt eine kleine lauschende Pose in reduzierter Größe ein.
  const listenUri = splashHost && !splashHost.querySelector("img") ? getMascotAssetUri("listening") : "";
  if (splashHost && listenUri) {
    splashHost.classList.add("is-lowres");
    splashHost.innerHTML = `<img class="splash-mascot-img" src="${listenUri}" width="168" height="168" alt="" draggable="false">`;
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

  // Fallback-Vektorgrafik falls mascot-start-bundle.js im isolierten Test nicht geladen wurde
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
const MASTER_VOLUME_STORAGE_KEY = "lauschebaer_master_volume_v1";
const MASTER_VOLUME_DEFAULT = 0.85;
const MASTER_VOLUME_LEGACY_DEFAULT = 0.67;
const VALID_APPEARANCES = ["light", "dark", "system"];
/** Themes für Farbsehschwächen: Palette in css/color-vision.css, Auswahl in der Unter-Ansicht „color-vision“ der App-Einstellungen. */
const COLOR_VISION_THEMES = [
  { id: "cvd-protan", nameKey: "settings.themeProtan" },
  { id: "cvd-deutan", nameKey: "settings.themeDeutan" },
  { id: "cvd-tritan", nameKey: "settings.themeTritan" },
  { id: "cvd-achromat", nameKey: "settings.themeAchromat" }
];
const VALID_THEMES = ["waldlichtung", "morgentau", "abenddaemmerung", "ambient", "metal", "tuttifrutti", "konzertsaal", "mitternacht", "analogstudio", "klangkosmos",
  "cvd-protan", "cvd-deutan", "cvd-tritan", "cvd-achromat"];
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
    bgBase: "#191C21", surfaceWhite: "#272B32", surfaceWarm: "#343842", surfaceHover: "#3F4451",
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
  "tuttifrutti-light": {
    bgBase: "#F5EEF1", surfaceWhite: "#FFFDFC", surfaceWarm: "#F2E7EC", surfaceHover: "#EBDFE6",
    raccoonDark: "#39243A", raccoonMid: "#61465B",
    sage: "#C3E3DA", sageStrong: "#245949",
    peach: "#F4D2CC", peachStrong: "#8E3943",
    lilac: "#E2DBF4", lilacStrong: "#51417C",
    statusOk: "#368562", statusWarn: "#BB641A", statusErr: "#C74F60",
    borderStrong: "rgba(89, 51, 81, 0.22)"
  },
  "tuttifrutti-dark": {
    bgBase: "#211822", surfaceWhite: "#322535", surfaceWarm: "#3B2B3C", surfaceHover: "#50384E",
    raccoonDark: "#FFF1F4", raccoonMid: "#E3CFDC",
    sage: "#2E524B", sageStrong: "#A1E2CA",
    peach: "#68383E", peachStrong: "#FFCCCC",
    lilac: "#4C3B64", lilacStrong: "#E1D3FC",
    statusOk: "#69CBA7", statusWarn: "#F6A65C", statusErr: "#FA8696",
    borderStrong: "rgba(252, 211, 228, 0.26)"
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
      it: "Impossibile salvare le impostazioni: lo spazio di archiviazione è pieno o bloccato. Salva il tuo profilo tramite «Salva profilo».", nl: "Instellingen konden niet worden opgeslagen – de opslag is vol of geblokkeerd. Maak een back-up van je profiel via “Profiel back-uppen”.",
      da: "Kunne ikke gemme indstillingerne – lagringspladsen er fuld eller blokeret. Tag en sikkerhedskopi af din profil via »Gem profil«.",
      no: "Kunne ikke lagre innstillingene – lagringsplassen er full eller blokkert. Ta sikkerhetskopi av profilen din via «Lagre profil».",
      pl: "Nie udało się zapisać ustawień – pamięć jest pełna lub zablokowana. Zapisz profil przez „Zapisz profil”.",
      cs: "Nastavení se nepodařilo uložit – úložiště je plné nebo blokované. Zálohuj si profil přes „Zálohovat profil“.",
      tr: "Ayarlar kaydedilemedi – depolama alanı dolu veya engelli. Profilini “Profili yedekle” ile yedekle.",
      uk: "Не вдалося зберегти налаштування – сховище заповнене або заблоковане. Збережи профіль через «Зберегти профіль».",
      ur: "سیٹنگز محفوظ نہیں ہو سکیں – اسٹوریج بھرا ہوا یا بند ہے۔ „پروفائل محفوظ کریں“ سے اپنا پروفائل محفوظ کریں۔",
      ar: "تعذّر حفظ الإعدادات – مساحة التخزين ممتلئة أو محظورة. احفظ ملفك الشخصي عبر «حفظ الملف الشخصي».",
      sv: "Inställningarna kunde inte sparas – lagringen är full eller blockerad. Spara din profil via ”Säkerhetskopiera profil”.",
      el: "Δεν ήταν δυνατή η αποθήκευση των ρυθμίσεων. Ο χώρος είναι γεμάτος ή κλειδωμένος. Κράτα αντίγραφο με το «Αντίγραφο προφίλ».",
      fi: "Asetuksia ei voitu tallentaa – tallennustila on täynnä tai estetty. Tee varmuuskopio toiminnolla ”Varmuuskopioi profiili”.",
      pt: "Não foi possível salvar os ajustes: o armazenamento está cheio ou bloqueado. Faça backup do seu perfil com “Fazer backup do perfil”.",
      ja: "設定を保存できませんでした。保存容量がいっぱいか、保存が制限されています。「プロフィールをバックアップ」で保存してください。",
      ko: "설정을 저장하지 못했어요. 저장 공간이 가득 찼거나 막혀 있어요. ‘프로필 백업’으로 프로필을 백업해 두세요.",
      hu: "A beállításokat nem sikerült menteni – a tárhely megtelt vagy zárolva van. Mentsd a profilodat a „Profil mentése” gombbal."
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
      bg: "#191C21",
      swatches: ["#191C21", "#385E4C", "#6B4737", "#4B4173"],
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
  tuttifrutti: {
    light: {
      bg: "#F5EEF1",
      swatches: ["#F5EEF1", "#70335F", "#EFDCE6", "#E2DBF4"],
      grid: "rgba(57, 36, 58, 0.25)",
      zeroLine: "rgba(57, 36, 58, 0.12)",
      track1Label: "#245949",
      track2Label: "#8E3943",
      track3Label: "#39243A",
      wave1: "#368562",
      wave2: "#C74F60",
      wave3: "#70335F"
    },
    dark: {
      bg: "#211822",
      swatches: ["#211822", "#EDB3D2", "#54344C", "#4C3B64"],
      grid: "rgba(255, 241, 244, 0.22)",
      zeroLine: "rgba(255, 241, 244, 0.12)",
      track1Label: "#A1E2CA",
      track2Label: "#FFCCCC",
      track3Label: "#FFF1F4",
      wave1: "#69CBA7",
      wave2: "#FA8696",
      wave3: "#E1D3FC"
    }
  },
  konzertsaal: {
    light: {
      bg: "#F7EEE1",
      swatches: ["#F7EEE1", "#8A1A2D", "#D7A347", "#1F5A43"],
      grid: "rgba(51, 16, 26, 0.22)",
      zeroLine: "rgba(51, 16, 26, 0.12)",
      track1Label: "#1F5A43",
      track2Label: "#8E2433",
      track3Label: "#33101A",
      wave1: "#1F5A43",
      wave2: "#B98528",
      wave3: "#8E2433"
    },
    dark: {
      bg: "#1C070D",
      swatches: ["#1C070D", "#B3283D", "#EFC46A", "#93DDBB"],
      grid: "rgba(255, 241, 222, 0.22)",
      zeroLine: "rgba(255, 241, 222, 0.12)",
      track1Label: "#93DDBB",
      track2Label: "#F6D488",
      track3Label: "#FFF1DE",
      wave1: "#93DDBB",
      wave2: "#EFC46A",
      wave3: "#FFB9AE"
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
      bg: "#D9DBDC",
      swatches: ["#D9DBDC", "#2E3339", "#8C949B", "#235949"],
      grid: "rgba(27, 29, 32, 0.24)",
      zeroLine: "rgba(27, 29, 32, 0.12)",
      track1Label: "#87401F",
      track2Label: "#235949",
      track3Label: "#1F2226",
      wave1: "#5F6870",
      wave2: "#2F8A6B",
      wave3: "#34506C"
    },
    dark: {
      bg: "#23262A",
      swatches: ["#23262A", "#E4DFD2", "#9DA4AB", "#9AD6C0"],
      grid: "rgba(238, 237, 233, 0.22)",
      zeroLine: "rgba(238, 237, 233, 0.12)",
      track1Label: "#EDB799",
      track2Label: "#9AD6C0",
      track3Label: "#F1F1EE",
      wave1: "#E4DFD2",
      wave2: "#9AD6C0",
      wave3: "#B1CBE6"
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
  },
  "cvd-protan": {
    light: {
      bg: "#F3F6FB",
      swatches: ["#F3F6FB", "#A9CDF7", "#FFE08A", "#CBD0D9"],
      grid: "rgba(31, 42, 60, 0.25)",
      zeroLine: "rgba(31, 42, 60, 0.12)",
      track1Label: "#0A55A8",
      track2Label: "#8F3600",
      track3Label: "#1F2A3C",
      wave1: "#2F7FD6",
      wave2: "#C04A00",
      wave3: "#1F2A3C"
    },
    dark: {
      bg: "#171C26",
      swatches: ["#171C26", "#1F4F8C", "#5E4A12", "#4A5160"],
      grid: "rgba(234, 239, 248, 0.22)",
      zeroLine: "rgba(234, 239, 248, 0.12)",
      track1Label: "#8FC0FF",
      track2Label: "#FFA95E",
      track3Label: "#EAEFF8",
      wave1: "#6FAEFF",
      wave2: "#FF9B45",
      wave3: "#EAEFF8"
    }
  },
  "cvd-deutan": {
    light: {
      bg: "#FBF7F0",
      swatches: ["#FBF7F0", "#A6D3F2", "#FFC994", "#DCC9DA"],
      grid: "rgba(38, 48, 62, 0.25)",
      zeroLine: "rgba(38, 48, 62, 0.12)",
      track1Label: "#005A92",
      track2Label: "#9A3600",
      track3Label: "#26303E",
      wave1: "#0072B2",
      wave2: "#AE3700",
      wave3: "#26303E"
    },
    dark: {
      bg: "#1D1B1A",
      swatches: ["#1D1B1A", "#15507A", "#7A3E12", "#573A53"],
      grid: "rgba(240, 236, 230, 0.22)",
      zeroLine: "rgba(240, 236, 230, 0.12)",
      track1Label: "#7CC5F0",
      track2Label: "#FF9F60",
      track3Label: "#F0ECE6",
      wave1: "#56B4E9",
      wave2: "#F27A33",
      wave3: "#F0ECE6"
    }
  },
  "cvd-tritan": {
    light: {
      bg: "#F6F6F5",
      swatches: ["#F6F6F5", "#A5E3DA", "#FFC2C2", "#D3D3CF"],
      grid: "rgba(37, 41, 43, 0.25)",
      zeroLine: "rgba(37, 41, 43, 0.12)",
      track1Label: "#00685D",
      track2Label: "#AD1535",
      track3Label: "#25292B",
      wave1: "#008577",
      wave2: "#D32344",
      wave3: "#25292B"
    },
    dark: {
      bg: "#191B1C",
      swatches: ["#191B1C", "#0E5A52", "#7A2438", "#4C4F50"],
      grid: "rgba(236, 239, 239, 0.22)",
      zeroLine: "rgba(236, 239, 239, 0.12)",
      track1Label: "#5AD3C2",
      track2Label: "#FF94A2",
      track3Label: "#ECEFEF",
      wave1: "#35C4B1",
      wave2: "#FF7A8C",
      wave3: "#ECEFEF"
    }
  },
  "cvd-achromat": {
    light: {
      bg: "#DEDDDA",
      swatches: ["#DEDDDA", "#A09F9C", "#F9F8F6", "#C4C3C0"],
      grid: "rgba(22, 22, 21, 0.25)",
      zeroLine: "rgba(22, 22, 21, 0.12)",
      track1Label: "#0E0E0D",
      track2Label: "#3A3937",
      track3Label: "#161615",
      wave1: "#0E0E0D",
      wave2: "#4A4947",
      wave3: "#161615"
    },
    dark: {
      bg: "#141414",
      swatches: ["#141414", "#5A5958", "#0F0F0F", "#403F3E"],
      grid: "rgba(225, 224, 221, 0.22)",
      zeroLine: "rgba(225, 224, 221, 0.12)",
      track1Label: "#F2F1EE",
      track2Label: "#C9C8C5",
      track3Label: "#E1E0DD",
      wave1: "#F2F1EE",
      wave2: "#B0AFAC",
      wave3: "#E1E0DD"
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

/** Sprache beim allerersten Besuch: auf lauscher.app/en Englisch, auf /fr Französisch usw., sonst Deutsch. Genauso im Kopf von index.html */
function getFirstVisitLanguage() {
  return typeof window !== "undefined" ? normalizeAppLanguage(window.location?.pathname?.slice(1)) : "de";
}

function loadVisualPrefs() {
  try {
    if (typeof localStorage === "undefined") {
      return { appearance: "system", theme: "waldlichtung", language: getFirstVisitLanguage(), autoNextAfterCorrect: true, playCorrectAnswerAudio: true, playWrongAnswerCompare: true, onboardingDone: true, explorerMode: false, explorerPinHash: "" };
    }
    const raw = localStorage.getItem(VISUAL_PREFS_STORAGE_KEY);
    if (!raw) {
      const hasProfile = Boolean(localStorage.getItem(PERSONAL_PROFILE_STORAGE_KEY));
      // Ohne gespeicherte Wahl folgt Hell/Dunkel dem Gerät
      return { appearance: "system", theme: "waldlichtung", language: hasProfile ? "de" : getFirstVisitLanguage(), autoNextAfterCorrect: true, playCorrectAnswerAudio: true, playWrongAnswerCompare: true, onboardingDone: hasProfile, explorerMode: false, explorerPinHash: "" };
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
      // Seit dem 29.12.2026 anfangs an. Ein gespeichertes „aus“ bleibt, auch wenn es noch der alte Standard war.
      playWrongAnswerCompare: parsed?.playWrongAnswerCompare !== false,
      onboardingDone: parsed?.onboardingDone !== false,
      explorerMode: parsed?.explorerMode === true,
      explorerPinHash: pinHash
    };
  } catch (_err) {
    return { appearance: "system", theme: "waldlichtung", language: getFirstVisitLanguage(), autoNextAfterCorrect: true, playCorrectAnswerAudio: true, playWrongAnswerCompare: true, onboardingDone: true, explorerMode: false, explorerPinHash: "" };
  }
}

function sanitizeMasterVolume(val, fallback = MASTER_VOLUME_DEFAULT) {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.round(Math.max(0, Math.min(1, num)) * 100) / 100;
}

function loadMasterVolume() {
  try {
    if (typeof localStorage === "undefined") return MASTER_VOLUME_DEFAULT;
    const raw = localStorage.getItem(MASTER_VOLUME_STORAGE_KEY);
    if (typeof raw === "string" && raw.trim() !== "") {
      const parsed = Number(raw);
      if (Number.isFinite(parsed)) {
        return sanitizeMasterVolume(parsed, MASTER_VOLUME_DEFAULT);
      }
    }
    // Frische Installation (oder nach App-Reset vor abgeschlossenem Assistenten): neuer Standard 85 %.
    // Bestehende Installationen, die vor Einführung der Speicherung aktualisiert wurden, behalten
    // den bisherigen Standard 67 %, bis der Nutzer den Regler selbst bewegt.
    if (isFirstRunOnboardingNeeded()) return MASTER_VOLUME_DEFAULT;
    return MASTER_VOLUME_LEGACY_DEFAULT;
  } catch (_err) {
    return MASTER_VOLUME_DEFAULT;
  }
}

function saveMasterVolume(val) {
  const safe = sanitizeMasterVolume(val, MASTER_VOLUME_DEFAULT);
  try {
    if (typeof localStorage === "undefined") return safe;
    localStorage.setItem(MASTER_VOLUME_STORAGE_KEY, String(safe));
    syncNativeStorageMirror();
  } catch (_err) {}
  return safe;
}

function clearMasterVolumeForAppReset() {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(MASTER_VOLUME_STORAGE_KEY);
    }
  } catch (_err) {}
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
    const masterVolume = localStorage.getItem(MASTER_VOLUME_STORAGE_KEY);
    if (!visual && !profile && !customThemes && !reminders) return;
    // Eine Zustimmung zur Übungsstatistik gilt nur für den Speicher dieser Installation, gespiegelt wird nur das Nein
    const practiceStats = getPracticeStatsChoice() === "off" ? "off" : null;
    const payload = JSON.stringify({ v: 1, visual, profile, customThemes, reminders, practiceStats, masterVolume });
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
    if (typeof parsed.masterVolume === "string" && parsed.masterVolume.trim() !== "") {
      localStorage.setItem(MASTER_VOLUME_STORAGE_KEY, parsed.masterVolume);
    }
    if (parsed.practiceStats === "off") localStorage.setItem(PRACTICE_STATS_STORAGE_KEY, "off");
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
  explorerPinHash = (typeof state !== "undefined" ? (state?.settings?.explorerPinHash || "") : ""),
  playWrongAnswerCompare = (typeof state !== "undefined" ? state?.settings?.playWrongAnswerCompare : true)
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
    playWrongAnswerCompare: playWrongAnswerCompare !== false,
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
  explorerPinHash = (typeof state !== "undefined" ? (state?.settings?.explorerPinHash || "") : ""),
  playWrongAnswerCompare = (typeof state !== "undefined" ? state?.settings?.playWrongAnswerCompare : true)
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
      explorerPinHash,
      playWrongAnswerCompare
    );
    localStorage.setItem(VISUAL_PREFS_STORAGE_KEY, JSON.stringify(payload));
    syncNativeStorageMirror();
  } catch (_err) {
    notifyStorageSaveFailed();
  }
}
