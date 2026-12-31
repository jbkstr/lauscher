/**
 * Lauscher • Mehrsprachigkeit (i18n) – Runtime-Engine & ko-lokalisierte Registrierung
 * Standardsprache ist Deutsch ("de"); alle 21 aktiven Sprachen (de, en, fr, es, it, nl, da, no, pl, tr, uk, ur, ar, sv, el, fi, pt, ja, cs, ko, hu)
 * werden in den ko-lokalisierten Dateien unter i18n/*.js gepflegt.
 */

"use strict";

const APP_LANGUAGES = {
  de: {
    code: "de",
    nativeName: "Deutsch",
    defaultNotation: "de",
    defaultIntervalNotation: "de",
    // Motto in der eigenen Sprache für die Sprachwahl im Willkommens-Assistenten – dort sind die
    // übrigen Sprachpakete noch nicht geladen. Muss "app.tagline" in i18n/static.js entsprechen (Logik-Test).
    tagline: "Genauer hinhören.",
    htmlLang: "de",
    available: true,
    placeholder: false
  },
  en: {
    code: "en",
    nativeName: "English",
    defaultNotation: "intl",
    defaultIntervalNotation: "intl",
    tagline: "Listen a little closer.",
    htmlLang: "en",
    available: true,
    placeholder: false
  },
  fr: {
    code: "fr",
    nativeName: "Français",
    defaultNotation: "intl",
    defaultIntervalNotation: "intl",
    tagline: "Écouter d’un peu plus près.",
    htmlLang: "fr",
    available: true,
    placeholder: false
  },
  es: {
    code: "es",
    nativeName: "Español",
    defaultNotation: "intl",
    defaultIntervalNotation: "intl",
    tagline: "Escucha un poco más de cerca.",
    htmlLang: "es",
    available: true,
    placeholder: false
  },
  it: {
    code: "it",
    nativeName: "Italiano",
    defaultNotation: "intl",
    defaultIntervalNotation: "intl",
    tagline: "Ascolta un po’ più da vicino.",
    htmlLang: "it",
    available: true,
    placeholder: false
  },
  nl: {
    code: "nl",
    nativeName: "Nederlands",
    defaultNotation: "intl",
    defaultIntervalNotation: "intl",
    tagline: "Luister iets aandachtiger.",
    htmlLang: "nl",
    available: true,
    placeholder: false
  },
  da: {
    code: "da",
    nativeName: "Dansk",
    defaultNotation: "de",
    defaultIntervalNotation: "intl",
    tagline: "Lyt lidt nærmere.",
    htmlLang: "da",
    available: true,
    placeholder: false
  },
  no: {
    code: "no",
    nativeName: "Norsk",
    defaultNotation: "de",
    defaultIntervalNotation: "intl",
    tagline: "Lytt litt nøyere.",
    htmlLang: "nb",
    available: true,
    placeholder: false
  },
  pl: {
    code: "pl",
    nativeName: "Polski",
    defaultNotation: "de",
    defaultIntervalNotation: "de",
    tagline: "Wsłuchaj się uważniej.",
    htmlLang: "pl",
    available: true,
    placeholder: false
  },
  cs: {
    code: "cs",
    nativeName: "Čeština",
    defaultNotation: "de",
    defaultIntervalNotation: "de",
    tagline: "Poslouchej o kousek pozorněji.",
    htmlLang: "cs",
    available: true,
    placeholder: false
  },
  hu: {
    code: "hu",
    nativeName: "Magyar",
    defaultNotation: "de",
    defaultIntervalNotation: "de",
    tagline: "Fülelj egy kicsit jobban.",
    htmlLang: "hu",
    available: true,
    placeholder: false
  },
  sv: {
    code: "sv",
    nativeName: "Svenska",
    defaultNotation: "intl",
    defaultIntervalNotation: "intl",
    tagline: "Lyssna lite noggrannare.",
    htmlLang: "sv",
    available: true,
    placeholder: false
  },
  tr: {
    code: "tr",
    nativeName: "Türkçe",
    defaultNotation: "intl",
    defaultIntervalNotation: "intl",
    tagline: "Biraz daha dikkatli dinle.",
    htmlLang: "tr",
    available: true,
    placeholder: false
  },
  el: {
    code: "el",
    nativeName: "Ελληνικά",
    defaultNotation: "intl",
    defaultIntervalNotation: "intl",
    tagline: "Άκου λίγο πιο προσεκτικά.",
    htmlLang: "el",
    available: true,
    placeholder: false
  },
  fi: {
    code: "fi",
    nativeName: "Suomi",
    defaultNotation: "de",
    defaultIntervalNotation: "de",
    tagline: "Kuuntele hieman tarkemmin.",
    htmlLang: "fi",
    available: true,
    placeholder: false
  },
  pt: {
    code: "pt",
    nativeName: "Português (Brasil)",
    defaultNotation: "intl",
    defaultIntervalNotation: "de",
    tagline: "Ouça com um pouco mais de atenção.",
    htmlLang: "pt-BR",
    available: true,
    placeholder: false
  },
  ja: {
    code: "ja",
    nativeName: "日本語",
    defaultNotation: "intl",
    defaultIntervalNotation: "intl",
    tagline: "もう少し、耳をすませて。",
    htmlLang: "ja",
    available: true,
    placeholder: false
  },
  ko: {
    code: "ko",
    nativeName: "한국어",
    defaultNotation: "intl",
    defaultIntervalNotation: "intl",
    tagline: "조금 더 귀 기울여 들어요.",
    htmlLang: "ko",
    available: true,
    placeholder: false
  },
  uk: {
    code: "uk",
    nativeName: "Українська",
    defaultNotation: "intl",
    defaultIntervalNotation: "intl",
    tagline: "Прислухайся трохи уважніше.",
    htmlLang: "uk",
    available: true,
    placeholder: false
  },
  ur: {
    code: "ur",
    nativeName: "اردو",
    defaultNotation: "intl",
    defaultIntervalNotation: "intl",
    tagline: "ذرا غور سے سنیں۔",
    htmlLang: "ur",
    dir: "rtl",
    available: true,
    placeholder: false
  },
  ar: {
    code: "ar",
    nativeName: "العربية",
    defaultNotation: "intl",
    defaultIntervalNotation: "intl",
    tagline: "استمع بتركيز أكبر.",
    htmlLang: "ar",
    dir: "rtl",
    available: true,
    placeholder: false
  }
};

function getAvailableLanguages() {
  return Object.keys(APP_LANGUAGES).filter(code => APP_LANGUAGES[code] && APP_LANGUAGES[code].available !== false);
}

const VALID_LANGUAGES = [];
function refreshValidLanguages() {
  VALID_LANGUAGES.length = 0;
  getAvailableLanguages().forEach(code => VALID_LANGUAGES.push(code));
  return VALID_LANGUAGES;
}
refreshValidLanguages();

const I18N_STATIC = {};
const TRANSLATIONS_BY_LANG = Object.create(null);
const I18N_STATIC_BY_LANG = Object.create(null);
const LOCALIZED_TABLES_BY_LANG = Object.create(null);
const LAUSCHEBAER_QUOTES = [];
const ACHIEVEMENTS_I18N = {};
const ACHIEVEMENT_TITLES_I18N = {};
const ACHIEVEMENTS_UI_I18N = {};
const NOTATION_TERMS_I18N = {};
const NOTATION_FLOW_I18N = {};
const NOTATION_REF_UI_I18N = {};

const _loadedI18nLangs = new Set();
const _i18nLazyLoads = {};

function isLanguageAvailable(lang) {
  const clean = typeof lang === "string" ? lang.trim().toLowerCase() : "";
  return Boolean(clean && APP_LANGUAGES[clean] && APP_LANGUAGES[clean].available !== false);
}

function normalizeAppLanguage(lang) {
  const clean = typeof lang === "string" ? lang.trim().toLowerCase() : "";
  return isLanguageAvailable(clean) ? clean : "de";
}

function getLanguageConfig(lang = getAppLanguage()) {
  const code = normalizeAppLanguage(lang);
  return APP_LANGUAGES[code] || APP_LANGUAGES.de;
}

/** Großschreibung nach den Regeln der App-Sprache: Griechisch ohne Akzente (ΕΛΑΣΣΟΝΑ), Türkisch mit İ. */
function toAppUpperCase(text) {
  return String(text).toLocaleUpperCase(getLanguageConfig().htmlLang);
}

/**
 * Registriert ein komplettes Sprachpaket (weiterhin unterstützt für optionale externe Bundles).
 */
function registerLanguageBundle(langCode, bundle = {}) {
  const clean = typeof langCode === "string" ? langCode.trim().toLowerCase() : "";
  const code = APP_LANGUAGES[clean] ? clean : normalizeAppLanguage(langCode);
  const prev = APP_LANGUAGES[code] || {};
  const meta = bundle.meta && typeof bundle.meta === "object" ? bundle.meta : {};
  APP_LANGUAGES[code] = {
    ...prev,
    ...meta,
    code,
    available: bundle.available !== false,
    placeholder: false
  };
  refreshValidLanguages();
  if (bundle.staticStrings && typeof bundle.staticStrings === "object") {
    I18N_STATIC_BY_LANG[code] = {
      ...(I18N_STATIC_BY_LANG[code] || {}),
      ...bundle.staticStrings
    };
  }
  if (bundle.phrases && typeof bundle.phrases === "object") {
    TRANSLATIONS_BY_LANG[code] = {
      ...(TRANSLATIONS_BY_LANG[code] || {}),
      ...bundle.phrases
    };
  }
  if (bundle.tables && typeof bundle.tables === "object") {
    LOCALIZED_TABLES_BY_LANG[code] = {
      ...(LOCALIZED_TABLES_BY_LANG[code] || {}),
      ...bundle.tables
    };
  }
}

/**
 * Registriert ko-lokalisierte statische UI-Strings (data-i18n):
 * { "key": { de: "...", en: "...", fr: "...", es: "...", pl: "...", uk: "...", ur: "..." } }
 */
function registerColocatedStatic(entries) {
  if (!entries || typeof entries !== "object") return;
  for (const [key, byLang] of Object.entries(entries)) {
    if (!byLang || typeof byLang !== "object") continue;
    if (!I18N_STATIC[key]) I18N_STATIC[key] = {};
    if (Object.prototype.hasOwnProperty.call(byLang, "de")) I18N_STATIC[key].de = byLang.de;
    if (Object.prototype.hasOwnProperty.call(byLang, "en")) I18N_STATIC[key].en = byLang.en;
    for (const [lang, text] of Object.entries(byLang)) {
      if (lang === "de" || lang === "en") continue;
      if (!I18N_STATIC_BY_LANG[lang]) I18N_STATIC_BY_LANG[lang] = {};
      I18N_STATIC_BY_LANG[lang][key] = text;
    }
  }
}

/** Direkte Quellenregistrierung wie im Paketbau. Nur DE trägt die Auswahlregeln. */
function registerColocatedQuotes(entries) {
  for (const [id, item] of Object.entries(entries)) {
    if (!item.badge) continue;
    const label = entries[item.badge];
    LAUSCHEBAER_QUOTES.push({ id, badge: item.badge, modes: item.modes, cat: label.de, text: item.de });
    for (const lang of getAvailableLanguages()) {
      if (lang === "de") continue;
      const tables = LOCALIZED_TABLES_BY_LANG[lang] ||= {};
      const quotes = tables.quotes ||= [];
      quotes.push(item[lang] && label[lang] ? { cat: label[lang], text: item[lang] } : null);
    }
  }
}

/**
 * Registriert ko-lokalisierte Katalog-Tabellen:
 * { tableName: { entryKey: { en: ..., fr: ..., es: ..., pl: ..., uk: ..., ur: ... } } }
 */
function registerColocatedTables(tablesByName) {
  if (!tablesByName || typeof tablesByName !== "object") return;
  for (const [tableName, entries] of Object.entries(tablesByName)) {
    if (!entries || typeof entries !== "object") continue;
    for (const [entryKey, byLang] of Object.entries(entries)) {
      if (!byLang || typeof byLang !== "object") continue;
      for (const [lang, val] of Object.entries(byLang)) {
        if (!LOCALIZED_TABLES_BY_LANG[lang]) LOCALIZED_TABLES_BY_LANG[lang] = {};
        if (!LOCALIZED_TABLES_BY_LANG[lang][tableName]) {
          LOCALIZED_TABLES_BY_LANG[lang][tableName] = {};
        }
        LOCALIZED_TABLES_BY_LANG[lang][tableName][entryKey] = val;
      }
    }
  }
}

/**
 * Registriert ko-lokalisierte dynamische tr()/tf()-Phrasen:
 * { "Deutscher Schlüssel": { fr: "...", es: "...", pl: "...", uk: "...", ur: "..." } }
 */
function registerColocatedPhrases(entries) {
  if (!entries || typeof entries !== "object") return;
  for (const [deKey, byLang] of Object.entries(entries)) {
    if (!byLang || typeof byLang !== "object") continue;
    for (const [lang, text] of Object.entries(byLang)) {
      if (!TRANSLATIONS_BY_LANG[lang]) TRANSLATIONS_BY_LANG[lang] = {};
      TRANSLATIONS_BY_LANG[lang][deKey] = text;
    }
  }
}

// Französische Typografie: Vor : ; ! ? » und nach « steht ein Leerzeichen, das nicht umbrechen darf,
// sonst landen die Zeichen allein am Zeilenanfang. Die Übersetzungen schreiben ein normales Leerzeichen;
// hier wird es zentral durch ein schmales geschütztes Leerzeichen (U+202F) ersetzt – nur im Text,
// nie innerhalb von HTML-Tags (Attribute bleiben unverändert).
// Ganze Leerraum-Folgen ersetzen (auch Zeilenumbruch + Einrückung in Template-Strings): Bliebe davor ein
// normales Leerzeichen stehen, dürfte der Browser dort trotzdem umbrechen.
const FRENCH_TYPO_BEFORE_RE = /[ \u00A0\t\r\n]+(?=[:;!?»])/g;
const FRENCH_TYPO_AFTER_RE = /«[ \u00A0\t\r\n]+/g;

function applyFrenchTypography(text) {
  if (typeof text !== "string" || !/[:;!?«»]/.test(text)) return text;
  const fixPart = (part) => part
    .replace(FRENCH_TYPO_BEFORE_RE, "\u202F")
    .replace(FRENCH_TYPO_AFTER_RE, "«\u202F");
  if (text.indexOf("<") === -1) return fixPart(text);
  return text.split(/(<[^>]*>)/).map((part) => (part.charAt(0) === "<" ? part : fixPart(part))).join("");
}

/**
 * „D Dorisch“. Ungarisch verbindet Tonnamen und Tongeschlecht mit Bindestrich („D-dór“, aber „D összhangzatos moll“),
 * Deutsch nennt Dur und Moll wie die Tonart: „C-Dur (Ionisch)“, „a-Moll-Pentatonik“, „gis-Moll harmonisch“.
 */
function formatScaleTitle(root, scaleName) {
  const lang = getAppLanguage();
  if (lang === "de") {
    if (scaleName.startsWith("Dur")) return `${root}-${scaleName}`;
    const minorRoot = state?.profile?.notation === "intl" ? root : root.toLowerCase();
    const minorForm = /^(Harmonisch|Melodisch) Moll$/.exec(scaleName);
    if (minorForm) return `${minorRoot}-Moll ${minorForm[1].toLowerCase()}`;
    return scaleName.startsWith("Moll") ? `${minorRoot}-${scaleName}` : `${root} ${scaleName}`;
  }
  if (lang !== "hu") return `${root} ${scaleName}`;
  const name = scaleName.charAt(0).toLowerCase() + scaleName.slice(1);
  return /^(dúr|moll|ión|dór|fríg|líd|mixolíd|eol|lokriszi)(?![a-zà-ž])/.test(name) ? `${root}-${name}` : `${root} ${name}`;
}

/** „Stufe 4“ für zusammengesetzte Texte. Ungarisch stellt die Zahl voran („4. szint“). */
function formatLevelName(level) {
  return getAppLanguage() === "hu" ? tf("Stufe {n}", "Level {n}", { n: level }) : `${tr("Stufe", "Level")} ${level}`;
}

/**
 * Japanisch: zusammengesetzte Texte wie „レベル 1 (入門)“ ohne Wortabstände und mit breiten Klammern schreiben.
 * Lateinische Klammerinhalte wie „(C–E)“ bleiben, andere Sprachen kommen unverändert zurück.
 */
function joinJapaneseText(text) {
  if (typeof text !== "string" || getAppLanguage() !== "ja") return text;
  return text
    .replace(/ ?\(([^()]*[\u3040-\u30ff\u4e00-\u9fff][^()]*)\)/g, "（$1）")
    .replace(/([\u3040-\u30ff\u4e00-\u9fff]) (?=\d)/g, "$1");
}

// Koreanisch bricht nur zwischen Wörtern um (word-break: keep-all). Hinter ) ’ ” ′ erlaubt der Browser trotzdem einen
// Umbruch, dann stünde die Partikel allein in der nächsten Zeile. Ein Wortverbinder (U+2060) hält beides zusammen,
// ebenso kurze Folgen wie „도~파“ und „솔→미“ sowie Aufzählungen vor dem Mittelpunkt.
function applyKoreanTypography(text) {
  if (typeof text !== "string" || !/[)’”′~→·]/.test(text)) return text;
  const fixPart = (part) => part
    .replace(/\(으\)로|[)’”′](?=[가-힣])/g, (match) => (match.length > 1 ? match : `${match}\u2060`))
    .replace(/([가-힣]♯?)([~→])(?=[가-힣])/g, "$1\u2060$2\u2060")
    .replace(/([가-힣])·(?=[가-힣\d])/g, "$1\u2060·");
  if (text.indexOf("<") === -1) return fixPart(text);
  return text.split(/(<[^>]*>)/).map((part) => (part.charAt(0) === "<" ? part : fixPart(part))).join("")
    .replace(/([)’”′](?:<\/[a-z]+>)+)(?=[가-힣])/g, "$1\u2060");
}

const LANGUAGE_TYPOGRAPHY = { fr: applyFrenchTypography, ko: applyKoreanTypography };
const _typographyCaches = { fr: new WeakMap(), ko: new WeakMap() };

/**
 * Wendet die Typografie einer Sprache (LANGUAGE_TYPOGRAPHY) auf alle Texte eines Objekts/Arrays an, das Ergebnis wird
 * je Objekt gemerkt. Andere Sprachen kommen unverändert zurück. Funktionen in Objekten (z. B. `render: () => \`…\``
 * der Artikel) werden so umhüllt, dass ihr Ergebnis ebenfalls angepasst wird.
 */
function applyLanguageTypographyDeep(value, lang) {
  const fix = LANGUAGE_TYPOGRAPHY[lang];
  if (!fix) return value;
  if (typeof value === "string") return fix(value);
  if (typeof value === "function") {
    const fn = value;
    return function typographyWrapped(...args) {
      return applyLanguageTypographyDeep(fn.apply(this, args), lang);
    };
  }
  if (!value || typeof value !== "object") return value;
  const cached = _typographyCaches[lang].get(value);
  if (cached) return cached;
  let out;
  if (Array.isArray(value)) {
    out = value.map((item) => applyLanguageTypographyDeep(item, lang));
  } else if (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null) {
    out = {};
    for (const [k, v] of Object.entries(value)) out[k] = applyLanguageTypographyDeep(v, lang);
  } else {
    return value;
  }
  _typographyCaches[lang].set(value, out);
  return out;
}

/**
 * Registriert ein von scripts/build-i18n.py erzeugtes Pro-Sprache-Bundle (i18n/dist/lang-*.js).
 * Befüllt exakt dieselben Datenstrukturen wie die ko-lokalisierten Quellen in i18n/*.js.
 */
function registerCompiledLanguagePack(langCode, pack = {}) {
  const code = normalizeAppLanguage(langCode);
  if (!pack || typeof pack !== "object") return;
  pack = applyLanguageTypographyDeep(pack, code);

  if (pack.staticStrings && typeof pack.staticStrings === "object") {
    for (const [key, text] of Object.entries(pack.staticStrings)) {
      if (code === "de" || code === "en") {
        if (!I18N_STATIC[key]) I18N_STATIC[key] = {};
        I18N_STATIC[key][code] = text;
      } else {
        if (!I18N_STATIC_BY_LANG[code]) I18N_STATIC_BY_LANG[code] = {};
        I18N_STATIC_BY_LANG[code][key] = text;
      }
    }
  }

  if (pack.phrases && typeof pack.phrases === "object") {
    if (!TRANSLATIONS_BY_LANG[code]) TRANSLATIONS_BY_LANG[code] = {};
    Object.assign(TRANSLATIONS_BY_LANG[code], pack.phrases);
  }

  if (pack.tables && typeof pack.tables === "object") {
    if (!LOCALIZED_TABLES_BY_LANG[code]) LOCALIZED_TABLES_BY_LANG[code] = {};
    for (const [tableName, entries] of Object.entries(pack.tables)) {
      if (!entries || typeof entries !== "object") continue;
      if (!LOCALIZED_TABLES_BY_LANG[code][tableName]) {
        LOCALIZED_TABLES_BY_LANG[code][tableName] = {};
      }
      Object.assign(LOCALIZED_TABLES_BY_LANG[code][tableName], entries);
    }
  }

  if (Array.isArray(pack.quotes)) {
    if (code === "de") {
      LAUSCHEBAER_QUOTES.length = 0;
      pack.quotes.forEach(q => LAUSCHEBAER_QUOTES.push(q));
    } else {
      if (!LOCALIZED_TABLES_BY_LANG[code]) LOCALIZED_TABLES_BY_LANG[code] = {};
      LOCALIZED_TABLES_BY_LANG[code].quotes = pack.quotes.slice();
    }
  }

  if (pack.achievements && typeof pack.achievements === "object") {
    for (const [id, rec] of Object.entries(pack.achievements)) {
      if (!rec || typeof rec !== "object") continue;
      if (!ACHIEVEMENTS_I18N[id]) ACHIEVEMENTS_I18N[id] = { title: {}, desc: {} };
      if (Object.prototype.hasOwnProperty.call(rec, "title")) ACHIEVEMENTS_I18N[id].title[code] = rec.title;
      if (Object.prototype.hasOwnProperty.call(rec, "desc")) ACHIEVEMENTS_I18N[id].desc[code] = rec.desc;
    }
  }

  if (pack.achievementTitles && typeof pack.achievementTitles === "object") {
    for (const [id, text] of Object.entries(pack.achievementTitles)) {
      if (!ACHIEVEMENT_TITLES_I18N[id]) ACHIEVEMENT_TITLES_I18N[id] = {};
      ACHIEVEMENT_TITLES_I18N[id][code] = text;
    }
  }

  if (pack.achievementsUi && typeof pack.achievementsUi === "object") {
    for (const [key, text] of Object.entries(pack.achievementsUi)) {
      if (!ACHIEVEMENTS_UI_I18N[key]) ACHIEVEMENTS_UI_I18N[key] = {};
      ACHIEVEMENTS_UI_I18N[key][code] = text;
    }
  }

  if (pack.notationTerms && typeof pack.notationTerms === "object") {
    for (const [id, rec] of Object.entries(pack.notationTerms)) {
      if (!rec || typeof rec !== "object") continue;
      if (!NOTATION_TERMS_I18N[id]) NOTATION_TERMS_I18N[id] = { short: {}, desc: {} };
      if (Object.prototype.hasOwnProperty.call(rec, "short")) NOTATION_TERMS_I18N[id].short[code] = rec.short;
      if (Object.prototype.hasOwnProperty.call(rec, "desc")) NOTATION_TERMS_I18N[id].desc[code] = rec.desc;
      if (Object.prototype.hasOwnProperty.call(rec, "tip")) {
        if (!NOTATION_TERMS_I18N[id].tip) NOTATION_TERMS_I18N[id].tip = {};
        NOTATION_TERMS_I18N[id].tip[code] = rec.tip;
      }
      if (Object.prototype.hasOwnProperty.call(rec, "term")) {
        if (!NOTATION_TERMS_I18N[id].term) NOTATION_TERMS_I18N[id].term = {};
        NOTATION_TERMS_I18N[id].term[code] = rec.term;
      }
    }
  }

  if (pack.notationFlow && typeof pack.notationFlow === "object") {
    for (const [id, rec] of Object.entries(pack.notationFlow)) {
      if (!rec || typeof rec !== "object") continue;
      if (!NOTATION_FLOW_I18N[id]) NOTATION_FLOW_I18N[id] = { title: {}, prompt: {}, desc: {} };
      if (Object.prototype.hasOwnProperty.call(rec, "title")) NOTATION_FLOW_I18N[id].title[code] = rec.title;
      if (Object.prototype.hasOwnProperty.call(rec, "prompt")) NOTATION_FLOW_I18N[id].prompt[code] = rec.prompt;
      if (Object.prototype.hasOwnProperty.call(rec, "desc")) NOTATION_FLOW_I18N[id].desc[code] = rec.desc;
    }
  }

  if (pack.notationRefUi && typeof pack.notationRefUi === "object") {
    for (const [key, text] of Object.entries(pack.notationRefUi)) {
      if (!NOTATION_REF_UI_I18N[key]) NOTATION_REF_UI_I18N[key] = {};
      NOTATION_REF_UI_I18N[key][code] = text;
    }
  }

  _loadedI18nLangs.add(code);
}

function isI18nLanguageLoaded(lang) {
  return _loadedI18nLangs.has(normalizeAppLanguage(lang));
}

/**
 * Lädt das kompilierte i18n-Sprachpaket einer Sprache (außer DE/EN) nach, falls es noch nicht
 * geladen ist. Im Mobile-Bundle sind alle Sprachen inline eingebettet (kein Platzhalter vorhanden).
 */
function ensureI18nLanguageLoaded(lang, onLoaded) {
  const code = normalizeAppLanguage(lang);
  if (isI18nLanguageLoaded(code)) return false;
  if (typeof document === "undefined" || !document.querySelector) return false;
  const placeholder = document.querySelector(`script[data-lazy-i18n="${code}"][data-lazy-src]`);
  if (!placeholder) return false;
  const entry = _i18nLazyLoads[code];
  if (entry?.done) return false;
  if (!entry) {
    const record = { done: false, callbacks: [] };
    _i18nLazyLoads[code] = record;
    const script = document.createElement("script");
    script.src = placeholder.getAttribute("data-lazy-src");
    script.async = true;
    script.onload = () => {
      record.done = true;
      record.callbacks.splice(0).forEach(fn => {
        try { fn(code); } catch (err) { console.warn("UI-Ansicht nach i18n-Nachladen:", err); }
      });
    };
    script.onerror = () => {
      // Beim nächsten Sprachwechsel bzw. Start erneut versuchen (z. B. offline ohne Cache)
      delete _i18nLazyLoads[code];
      if (typeof script.remove === "function") script.remove();
    };
    document.head.appendChild(script);
  }
  if (typeof onLoaded === "function") _i18nLazyLoads[code].callbacks.push(onLoaded);
  return true;
}

function readStoredAppLanguage() {
  try {
    if (typeof localStorage === "undefined") return "de";
    const raw = localStorage.getItem("lauschebaer_visual_prefs_v1");
    if (!raw) return "de";
    const parsed = JSON.parse(raw);
    return parsed && parsed.language ? normalizeAppLanguage(parsed.language) : "de";
  } catch (_e) {
    return "de";
  }
}

function getAppLanguage() {
  try {
    if (typeof state !== "undefined" && state?.settings?.language && VALID_LANGUAGES.includes(state.settings.language)) {
      return state.settings.language;
    }
  } catch (_tdz) {
    // Ignore TDZ ReferenceError while `const state = new AppState()` is still initializing.
  }
  if (typeof document !== "undefined" && document.documentElement) {
    const attr = document.documentElement.getAttribute("data-lang") || document.documentElement.lang;
    if (attr && VALID_LANGUAGES.includes(attr)) return attr;
  }
  return readStoredAppLanguage();
}

function isEnglishLang() {
  return getAppLanguage() === "en";
}

function tr(deText, enText, extraMap = null) {
  const lang = getAppLanguage();
  if (lang === "de") return deText;
  if (lang === "en") return enText;
  if (extraMap && typeof extraMap === "object" && Object.prototype.hasOwnProperty.call(extraMap, lang)) {
    return LANGUAGE_TYPOGRAPHY[lang] ? LANGUAGE_TYPOGRAPHY[lang](extraMap[lang]) : extraMap[lang];
  }
  const dict = TRANSLATIONS_BY_LANG[lang];
  if (dict) {
    if (Object.prototype.hasOwnProperty.call(dict, deText)) return dict[deText];
    if (Object.prototype.hasOwnProperty.call(dict, enText)) return dict[enText];
  }
  return enText;
}

/**
 * Wählt die Wortform zu einer Zahl.
 * Polnisch, Ukrainisch: forms = [1, 2–4, 5+], z. B. ["półton", "półtony", "półtonów"]. 12–14 zählen wie 5+.
 * Im Ukrainischen steht auch nach 21, 31 … die erste Form, im Polnischen nur nach 1.
 * Arabisch: forms = [1, 2, 3–10, 0 und 11+], auch 103–110 zählen wie 3–10.
 */
function pickPluralForm(count, forms) {
  const n = Math.abs(Number(count));
  const tens = n % 100;
  if (forms.length === 4) {
    if (n === 1 || n === 2) return forms[n - 1];
    return tens >= 3 && tens <= 10 ? forms[2] : forms[3];
  }
  // Tschechisch: nur 1 und genau 2 bis 4, ab 5 immer die dritte Form (21, 22 … půltónů).
  if (getAppLanguage() === "cs") return n === 1 ? forms[0] : (n >= 2 && n <= 4 ? forms[1] : forms[2]);
  const ones = n % 10;
  if (n === 1 || (ones === 1 && tens !== 11 && getAppLanguage() === "uk")) return forms[0];
  return ones >= 2 && ones <= 4 && (tens < 12 || tens > 14) ? forms[1] : forms[2];
}

/**
 * Setzt {name} ein. {n|półton|półtony|półtonów} wählt in Übersetzungen die Wortform zur Zahl n.
 * # steht darin für die Zahl selbst: Arabisch schreibt sie bei 1 und 2 nicht als Ziffer.
 */
function tf(deTemplate, enTemplate, vars = {}, extraMap = null) {
  const tpl = tr(deTemplate, enTemplate, extraMap);
  return resolveSentenceForms(String(tpl).replace(/\{([a-zA-Z0-9_]+)(?:\|([^{}]+))?\}/g, (_m, k, forms) => {
    if (!Object.prototype.hasOwnProperty.call(vars, k)) return "";
    return forms ? pickPluralForm(vars[k], forms.split("|")).replace("#", String(vars[k])) : String(vars[k]);
  }));
}

/** Wortformen, die erst nach dem Einsetzen feststehen: koreanische Partikeln und der ungarische Artikel. */
function resolveSentenceForms(text) {
  return resolveHungarianArticles(resolveKoreanParticles(text));
}

/**
 * Beginnt das gesprochene Wort auf Ungarisch mit einem Vokal? Tonnamen (F-dúr, Esz), Akkordsymbole (Fm7),
 * römische Stufen (V = ötödik) und Zahlen (1, 5) zählen so, wie man sie liest.
 */
function startsWithHungarianVowel(text) {
  const word = String(text).replace(/<[^>]*>/g, "").replace(/^[\s„”»«"'’(\[\u2060\u2066-\u2069]+/, "");
  const number = /^\d+/.exec(word)?.[0];
  if (number) return number[0] === "5" || (number[0] === "1" && number.length % 3 === 1);
  const roman = /^[IViv]+(?![A-Za-zÀ-ž])/.exec(word)?.[0].toUpperCase();
  if (roman) return roman === "I" || roman === "V";
  if (/^[FLMNRSXYflmnrsxy](?:m|maj|min|dim|aug|sus|add)?(?![A-Za-zÀ-ž])/.test(word)) return true;
  return /^[aáeéiíoóöőuúüű]/i.test(word);
}

/** Ungarisch: „a(z) {key}“ nach dem Einsetzen auf „a“ oder „az“ kürzen. */
function resolveHungarianArticles(text) {
  if (getAppLanguage() !== "hu" || !text.includes("(z)")) return text;
  return text.replace(/(^|[^A-Za-zÀ-ž])([Aa])\(z\)(?=\s)/g, (match, before, article, offset) =>
    `${before}${article}${startsWithHungarianVowel(text.slice(offset + match.length)) ? "z" : ""}`);
}

const KOREAN_PARTICLE_PATTERN = /([^\s])(은\(는\)|이\(가\)|을\(를\)|과\(와\)|\(으\)로|이에요\(예요\)|이었어요\(였어요\)|이어야\(여야\))/g;
const KOREAN_PARTICLE_FORMS = {
  "은(는)": ["은", "는"], "이(가)": ["이", "가"], "을(를)": ["을", "를"], "과(와)": ["과", "와"], "(으)로": ["으로", "로"],
  "이에요(예요)": ["이에요", "예요"], "이었어요(였어요)": ["이었어요", "였어요"], "이어야(여야)": ["이어야", "여야"]
};

/**
 * Endlaut eines gesprochenen koreanischen Worts: "" für Vokal, "l" für ㄹ, "c" für andere Konsonanten, null wenn unklar.
 * Tonnamen (C, F♯, B♭3), Akkordkürzel (Am7) und Zahlen zählen so, wie man sie auf Koreanisch spricht.
 */
function getKoreanFinalSound(text) {
  const plain = String(text).replace(/<[^>]*>/g, "").replace(/[\u200B\u2060\u2066-\u2069]/g, "");
  // Ein Klammerzusatz wird nicht mitgesprochen: „장3도 (M3)“ endet auf 도.
  const word = plain.replace(/[\s’”'"]+$/, "").replace(/\s*\([^()]*\)$/, "").replace(/[\s’”'")\]]+$/, "");
  const last = word.slice(-1);
  const code = last.charCodeAt(0) - 0xAC00;
  if (code >= 0 && code < 11172) return code % 28 === 0 ? "" : code % 28 === 8 ? "l" : "c";
  if (/(?:^|[^A-Za-z])dB$/.test(word)) return "l";
  if (/(?:Hz|ms|%)$/.test(word)) return "";
  if (/[178]/.test(last)) return "l";
  if (/[036♯#♭]/.test(last)) return "c";
  if (/[2459°]/.test(last)) return "";
  if (/(?:^|[^A-Za-z])[A-KO-QS-Z]m?$/.test(word) || /[♯♭]m$/.test(word)) return "";
  if (/(?:^|[^a-z])[LR]$/.test(word)) return "l";
  if (/(?:^|[^a-z])[MN]$/.test(word)) return "c";
  return null;
}

/** Koreanisch: „{note}은(는)“ nach dem Einsetzen auf die Partikel kürzen, die zum Endlaut passt. */
function resolveKoreanParticles(text) {
  if (getAppLanguage() !== "ko") return text;
  return applyKoreanTypography(text.replace(KOREAN_PARTICLE_PATTERN, (match, prev, particle, offset) => {
    const sound = getKoreanFinalSound(text.slice(0, offset) + prev);
    if (sound === null) return match;
    const closed = sound === "c" || (sound === "l" && particle !== "(으)로");
    return prev + KOREAN_PARTICLE_FORMS[particle][closed ? 0 : 1];
  }));
}

/** Grundton eines Akkords. Finnisch, Portugiesisch, Japanisch und Koreanisch unterscheiden ihn (pohjasävel, fundamental, 根音, 근음) vom Grundton einer Tonleiter (perussävel, tônica, 主音, 으뜸음). */
function getChordRootLabel(enText = "Root") {
  const own = { fi: "Pohjasävel", pt: "Fundamental", ja: "根音", ko: "근음" };
  return enText === "Chord Root" ? tr("Grundton", "Chord Root", own) : tr("Grundton", "Root", own);
}

function setElementLocalizedText(el, text) {
  if (!el || typeof text !== "string") return;
  if (el.dataset?.i18nStacked === "1" || el.classList?.contains("opt-btn-stacked")) {
    const m = text.match(/^(.*?)\s*(\([^()]+\)|（[^（）]+）)$/);
    if (m && typeof document !== "undefined" && typeof document.createElement === "function") {
      el.innerHTML = "";
      const mainSpan = document.createElement("span");
      mainSpan.className = "opt-btn-line-main";
      mainSpan.textContent = m[1].trim();
      const subSpan = document.createElement("span");
      subSpan.className = "opt-btn-line-sub";
      subSpan.textContent = m[2].trim();
      el.appendChild(mainSpan);
      el.appendChild(subSpan);
      return;
    }
  }
  if (!el.children || el.children.length === 0) {
    el.textContent = text;
    return;
  }
  const nodes = Array.from(el.childNodes || []);
  let updated = false;
  for (const n of nodes) {
    if (n.nodeType === 3 && n.textContent && n.textContent.trim().length > 0) {
      n.textContent = text;
      updated = true;
      break;
    }
  }
  if (!updated) el.textContent = text;
}

function getStaticI18nText(key, lang = getAppLanguage()) {
  const activeLang = normalizeAppLanguage(lang);
  const ext = I18N_STATIC_BY_LANG[activeLang];
  if (ext && Object.prototype.hasOwnProperty.call(ext, key)) {
    return ext[key];
  }
  const entry = I18N_STATIC[key];
  if (!entry) return null;
  if (Object.prototype.hasOwnProperty.call(entry, activeLang)) {
    return entry[activeLang];
  }
  return entry.en ?? entry.de ?? null;
}

function getLanguageSoonLabel(activeLang = getAppLanguage()) {
  const active = normalizeAppLanguage(activeLang);
  const extText = I18N_STATIC_BY_LANG[active]?.["settings.langSoon"];
  if (typeof extText === "string" && extText.length > 0) return extText;
  const entry = I18N_STATIC["settings.langSoon"];
  return (entry && (entry[active] || entry.en || entry.de)) || "demnächst";
}

function getOrderedDropdownLanguages(activeLang = getAppLanguage()) {
  const active = normalizeAppLanguage(activeLang);
  const soonTag = getLanguageSoonLabel(active);
  const restCodes = Object.keys(APP_LANGUAGES)
    .filter(code => code !== active)
    .sort((a, b) => {
      const nameA = APP_LANGUAGES[a]?.nativeName || a;
      const nameB = APP_LANGUAGES[b]?.nativeName || b;
      return nameA.localeCompare(nameB, active, { sensitivity: "base" });
    });

  return [active, ...restCodes].map(code => {
    const cfg = APP_LANGUAGES[code] || { code, nativeName: code, available: false };
    const isPlaceholder = cfg.available === false;
    return {
      code,
      nativeName: cfg.nativeName || code,
      label: isPlaceholder ? `${cfg.nativeName} (${soonTag})` : (cfg.nativeName || code),
      disabled: isPlaceholder,
      selected: code === active
    };
  });
}

function syncLanguageSelectOptions(activeLang = getAppLanguage()) {
  if (typeof document === "undefined") return;
  const langSelect = document.getElementById?.("languageSelect");
  if (!langSelect) return;
  const active = normalizeAppLanguage(activeLang);
  const ordered = getOrderedDropdownLanguages(active);

  if (typeof document.createElement === "function" && typeof langSelect.appendChild === "function") {
    langSelect.innerHTML = "";
    ordered.forEach(item => {
      const opt = document.createElement("option");
      opt.value = item.code;
      opt.textContent = item.label;
      opt.disabled = item.disabled;
      if (item.disabled) opt.setAttribute?.("disabled", "disabled");
      else opt.removeAttribute?.("disabled");
      opt.selected = item.selected;
      langSelect.appendChild(opt);
    });
  }
  langSelect.value = active;
}

function applyStaticDomLanguage(lang = getAppLanguage()) {
  const activeLang = normalizeAppLanguage(lang);
  const langCfg = getLanguageConfig(activeLang);
  const htmlLang = langCfg.htmlLang || activeLang;
  const textDir = langCfg.dir === "rtl" ? "rtl" : "ltr";
  if (typeof document === "undefined") return;

  if (document.documentElement) {
    document.documentElement.lang = htmlLang;
    document.documentElement.dir = textDir;
    document.documentElement.setAttribute("data-lang", activeLang);
  }
  const titleText = getStaticI18nText("app.title", activeLang);
  if (titleText) {
    document.title = titleText;
  }

  document.querySelectorAll?.("[data-i18n]").forEach(el => {
    const key = (el.dataset && el.dataset.i18n) || el.getAttribute?.("data-i18n");
    const text = getStaticI18nText(key, activeLang);
    if (text != null) setElementLocalizedText(el, text);
  });
  document.querySelectorAll?.("[data-i18n-title]").forEach(el => {
    const key = (el.dataset && el.dataset.i18nTitle) || el.getAttribute?.("data-i18n-title");
    const text = getStaticI18nText(key, activeLang);
    if (text != null) el.title = text;
  });
  document.querySelectorAll?.("[data-i18n-aria]").forEach(el => {
    const key = (el.dataset && el.dataset.i18nAria) || el.getAttribute?.("data-i18n-aria");
    const text = getStaticI18nText(key, activeLang);
    if (text != null) el.setAttribute?.("aria-label", text);
  });
  document.querySelectorAll?.("[data-i18n-placeholder]").forEach(el => {
    const key = (el.dataset && el.dataset.i18nPlaceholder) || el.getAttribute?.("data-i18n-placeholder");
    const text = getStaticI18nText(key, activeLang);
    if (text != null) el.placeholder = text;
  });

  syncLanguageSelectOptions(activeLang);
  if (typeof syncHomeworkRoleCopy === "function") syncHomeworkRoleCopy();
}

function getLocalizedTable(tableName, lang = getAppLanguage()) {
  const code = normalizeAppLanguage(lang);
  if (code === "de") return null;
  return LOCALIZED_TABLES_BY_LANG[code]?.[tableName] || null;
}

function getLocalizedTableEntry(tableName, key, lang = getAppLanguage()) {
  const code = normalizeAppLanguage(lang);
  if (code === "de") return null;
  const tbl = LOCALIZED_TABLES_BY_LANG[code]?.[tableName];
  if (tbl && Object.prototype.hasOwnProperty.call(tbl, key)) return tbl[key];
  const enTbl = LOCALIZED_TABLES_BY_LANG.en?.[tableName];
  return (enTbl && Object.prototype.hasOwnProperty.call(enTbl, key)) ? enTbl[key] : null;
}

function localizeEntry(base, patch) {
  if (!base || getAppLanguage() === "de" || !patch) return base;
  return { ...base, ...patch };
}

function localizeEntryByTable(base, tableName, key) {
  const lang = getAppLanguage();
  if (!base || lang === "de") return base;
  const patch = getLocalizedTableEntry(tableName, key, lang);
  return patch ? { ...base, ...patch } : base;
}

function getLocalizedQuote(index) {
  if (getAppLanguage() === "de") return LAUSCHEBAER_QUOTES[index];
  return getLocalizedTable("quotes")?.[index] || LOCALIZED_TABLES_BY_LANG.en?.quotes?.[index] || LAUSCHEBAER_QUOTES[index];
}

function getLocalizedProfileRole(key) {
  const base = PROFILE_ROLE_OPTIONS[key] || PROFILE_ROLE_OPTIONS[PROFILE_ROLE_DEFAULT];
  if (getAppLanguage() === "de") return base;
  const patch = getLocalizedTableEntry("profileRoles", base.key);
  return patch ? { ...base, ...patch } : base;
}

function getLocalizedProfileInstrumentLabel(key) {
  if (getAppLanguage() === "de") return key;
  return getLocalizedTableEntry("profileInstruments", key) || key;
}

function getLocalizedProfileFocus(key) {
  const base = PROFILE_FOCUS_OPTIONS[key] || PROFILE_FOCUS_OPTIONS.allround;
  if (getAppLanguage() === "de") return base;
  const patch = getLocalizedTableEntry("profileFocus", base.key);
  return patch ? { ...base, ...patch } : base;
}

function getLocalizedMixModeLabel(mode) {
  const de = MIX_MODE_CATALOG[mode]?.label || mode;
  if (getAppLanguage() === "de") return de;
  return getLocalizedTableEntry("mixModes", mode) || de;
}

function getLocalizedMixTitle(mix) {
  if (!mix) return tr("Mein Mix", "My Mix");
  const lang = getAppLanguage();
  const deTitle = LOCALIZED_TABLES_BY_LANG.de?.defaultMixTitles?.[mix.id];
  const enTitle = LOCALIZED_TABLES_BY_LANG.en?.defaultMixTitles?.[mix.id];
  if (deTitle || enTitle) {
    const knownTitles = new Set([deTitle, enTitle].filter(Boolean));
    VALID_LANGUAGES.forEach(code => {
      const t = LOCALIZED_TABLES_BY_LANG[code]?.defaultMixTitles?.[mix.id];
      if (typeof t === "string" && t) knownTitles.add(t);
    });
    if (knownTitles.has(mix.title)) {
      if (lang === "de") return deTitle || mix.title;
      const localized = LOCALIZED_TABLES_BY_LANG[lang]?.defaultMixTitles?.[mix.id];
      return (typeof localized === "string" && localized) ? localized : (enTitle || mix.title);
    }
  }
  return mix.title;
}

function getLocalizedKeyName(keyCode) {
  if (getAppLanguage() === "de") return null;
  return getLocalizedTableEntry("keyNames", keyCode);
}

function getLocalizedDegreeDef(degKey) {
  const def = localizeEntryByTable(HARMONIC_DATA.degrees[degKey], "degrees", degKey);
  // Anzeige-Option Funktionssymbole (profile.harmonyLabels): nur „roman“ wechselt, der Schlüssel bleibt.
  // romanNumeral behält die Stufenbezeichnung für Erklärtexte.
  if (def && typeof formatDegreeDisplaySymbol === "function") {
    const shown = formatDegreeDisplaySymbol(degKey, def.roman);
    return { ...def, short: addCaptionBreak(getDegreeCaption(degKey) || def.short), romanNumeral: def.roman, roman: shown };
  }
  return def;
}

const INTERVAL_GERMAN_SYMBOLS = {
  "m2": "k2",
  "M2": "G2",
  "m3": "k3",
  "M3": "G3",
  "m6": "k6",
  "M6": "G6",
  "m7": "k7",
  "M7": "G7",
  "m9": "k9",
  "M9": "G9",
  "m10": "k10",
  "M10": "G10"
};

// Finnisch schreibt pieni/suuri: p3, s3. Das große P steht wie in den anderen Sprachen für reine Intervalle.
const INTERVAL_FINNISH_LETTERS = { k: "p", G: "s" };

/** Brasilianische Kürzel: Zahl vorn, dann menor, maior oder justa (3m, 3M, 5J). TT bleibt. */
function formatBrazilianIntervalSymbol(sym) {
  const match = /^([mMP])(\d+)$/.exec(sym);
  return match ? match[2] + (match[1] === "P" ? "J" : match[1]) : sym;
}

// Tschechisch schreibt alle Kürzel klein und kennzeichnet auch reine Intervalle: č5, v3, m3, zv4, zm5.
const INTERVAL_CZECH_PREFIXES = { P: "č", M: "v", m: "m", A: "zv", d: "zm" };

// Ungarisch: tiszta (T), nagy (N), kis (k), bővített (b), szűkített (sz), also T5, N3, k3, b4, sz5.
const INTERVAL_HUNGARIAN_PREFIXES = { P: "T", M: "N", m: "k", A: "b", d: "sz" };

/**
 * Formats an interval symbol according to the user's interval notation preference
 * ('de' -> P / G / k, in Finnish P / s / p, in Portuguese 5J / 3M / 3m, in Czech č / v / m, in Hungarian T / N / k, 'intl' -> P / M / m).
 */
function formatIntervalSymbol(keyOrSym) {
  const sym = String(keyOrSym || "");
  const useGerman = typeof state !== "undefined" ? state?.profile?.intervalNotation !== "intl" : true;
  if (useGerman && getAppLanguage() === "pt") return formatBrazilianIntervalSymbol(sym);
  if (useGerman && getAppLanguage() === "cs") {
    return sym.replace(/^([PMmAd])(?=\d+$)/, (_m, quality) => INTERVAL_CZECH_PREFIXES[quality]);
  }
  if (useGerman && getAppLanguage() === "hu") {
    return sym.replace(/^([PMmAd])(?=\d+$)/, (_m, quality) => INTERVAL_HUNGARIAN_PREFIXES[quality]);
  }
  const national = useGerman ? INTERVAL_GERMAN_SYMBOLS[sym] : null;
  if (!national) return sym;
  return getAppLanguage() === "fi" ? INTERVAL_FINNISH_LETTERS[national[0]] + national.slice(1) : national;
}

function getLocalizedIntervalDef(key) {
  const base = localizeEntryByTable(HARMONIC_DATA.intervals[key], "intervals", key);
  return base ? { ...base, key: base.key || key, symbol: formatIntervalSymbol(base.symbol || key) } : base;
}

function getLocalizedChordDef(key) {
  return localizeEntryByTable(HARMONIC_DATA.chords[key], "chords", key);
}

function getLocalizedChordInversionDef(key) {
  return localizeEntryByTable(HARMONIC_DATA.chordInversions[key], "chordInversions", key);
}

function getLocalizedSolfegeStepLabel(stepKey, deFallback) {
  if (getAppLanguage() === "de") return deFallback;
  return getLocalizedTableEntry("solfegeStepsLabel", stepKey) || deFallback;
}

function getLocalizedMelodyRange(rangeKey) {
  if (MELODY_RANGE_CONFIG[rangeKey]?.longPhrase) {
    const mode = rangeKey === "long-minor" ? tr("Harmonisch Moll", "Harmonic Minor") : tr("Dur", "Major");
    return { ...MELODY_RANGE_CONFIG[rangeKey], badge: getSolfegeRangeName("full", MELODY_RANGE_CONFIG[rangeKey].tonality), label: `${tr("Lange Phrasen", "Long phrases")} · ${mode}` };
  }
  if (rangeKey === "harmonic-minor") {
    return { ...MELODY_RANGE_CONFIG[rangeKey], badge: getSolfegeRangeName("full", "minor"), label: tr("Harmonisch Moll", "Harmonic Minor") };
  }
  return localizeEntryByTable(MELODY_RANGE_CONFIG[rangeKey], "melodyRanges", rangeKey);
}

function getLocalizedRhythmMeter(meterKey) {
  return localizeEntryByTable(RHYTHM_METERS[meterKey], "rhythmMeters", meterKey);
}

function getLocalizedRhythmCell(cellKey) {
  const cell = RHYTHM_DICTATION_CELLS[cellKey];
  if (cell?.values) return { ...cell, label: getRhythmBarLabel(cell) };
  return localizeEntryByTable(RHYTHM_DICTATION_CELLS[cellKey], "rhythmCells", cellKey);
}

function getLocalizedRhythmTapLevel(lvl) {
  const base = RHYTHM_TAP_LEVELS[lvl];
  if (!base || getAppLanguage() === "de") return base;
  const label = getLocalizedTableEntry("rhythmTapLevels", lvl);
  return label ? { ...base, label } : base;
}

function getLocalizedRhythmGroove(key) {
  return localizeEntryByTable(RHYTHM_GROOVE_STYLES[key], "rhythmGrooves", key);
}

function getLocalizedRhythmOffbeat(key) {
  return localizeEntryByTable(RHYTHM_OFFBEAT_POSITIONS[key], "rhythmOffbeats", key);
}

function getLocalizedRhythmMicroTiming(key) {
  return localizeEntryByTable(RHYTHM_MICRO_TIMING_OPTIONS[key], "rhythmMicro", key);
}

function getLocalizedProdFreq(key) {
  return localizeEntryByTable(PROD_FREQUENCIES[key], "prodFreqs", key);
}

function getLocalizedProdLevelLabel(kind, lvl) {
  if (getAppLanguage() === "de") {
    return kind === "tone"
      ? (PROD_TONE_LEVELS[lvl]?.label || "")
      : (PROD_EQ_NOISE_LEVELS[lvl]?.label || "");
  }
  return getLocalizedTableEntry("prodLevelLabels", kind)?.[lvl] || "";
}

function getLocalizedModeDef(key) {
  const entry = localizeEntryByTable(MODES_TRAINING_DATA[key], "modes", key);
  // Kirchentonarten tragen ihre Stufe der Dur-Tonleiter im Namen, z. B. „Dorisch (2)“
  const degree = MODES_TRAINING_DATA[key]?.degree;
  if (!entry || !degree) return entry;
  // baseRoman/degreeTag: Antwort-Kacheln zeigen die Stufe als eigene Zeile unter dem Namen
  return {
    ...entry,
    baseRoman: entry.roman,
    degreeTag: tf("{n}. Stufe", "Degree {n}", { n: degree }),
    roman: `${entry.roman} (${degree})`
  };
}

function getLocalizedModeLevelLabel(kind, lvl) {
  if (getAppLanguage() === "de") {
    const map = kind === "scale" ? MODE_SCALE_LEVELS : (kind === "char" ? MODE_CHAR_LEVELS : MODE_CADENCE_LEVELS);
    return map[lvl]?.label || "";
  }
  return getLocalizedTableEntry("modeLevelLabels", kind)?.[lvl] || "";
}
