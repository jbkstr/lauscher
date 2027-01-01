// Lauscher • Node-Teil von build-knowledge.py. Nur die Quellen laufen in der Build-VM.
// Funktionen bleiben echte JS-Funktionen, auch im CSP-geschützten Mobile-Bundle.
"use strict";
const fs = require("node:fs");
const vm = require("node:vm");
const { langs, files, cardCount } = JSON.parse(fs.readFileSync(0, "utf8"));

const sources = files.map(file => new vm.Script(fs.readFileSync(file, "utf8"), { filename: file }));
const dataKeys = {
  INTERVAL_ENCYCLOPEDIA: "intervalEncyclopedia",
  INTERVALS_REFERENCE_COPY: "intervalsReferenceCopy",
  CADENCE_ENCYCLOPEDIA: "cadenceEncyclopedia",
  CADENCES_REFERENCE_COPY: "cadencesReferenceCopy",
  CHORDS_ENCYCLOPEDIA: "chordsEncyclopedia",
  CHORDS_REFERENCE_COPY: "chordsReferenceCopy",
  KEYS_REFERENCE_COPY: "keysReferenceCopy",
  CIRCLE_REFERENCE_COPY: "circleReferenceCopy",
  RHYTHM_REFERENCE_COPY: "rhythmReferenceCopy",
  NOTATION_REFERENCE_COPY: "notationReferenceCopy",
  PRODUCTION_REFERENCE_COPY: "productionReferenceCopy",
  PHYSICS_REFERENCE_COPY: "physicsReferenceCopy",
  MELODY_REFERENCE_COPY: "melodyReferenceCopy",
  COUNTERPOINT_REFERENCE_COPY: "counterpointReferenceCopy",
  INTONATION_REFERENCE_COPY: "intonationReferenceCopy",
  TABLATURE_REFERENCE_COPY: "tablatureReferenceCopy",
  SOLFEGE_REFERENCE_COPY: "solfegeReferenceCopy",
  VOCALS_REFERENCE_COPY: "vocalsReferenceCopy",
  SING_AND_PLAY_REFERENCE_COPY: "singAndPlayReferenceCopy",
  ARRANGING_REFERENCE_COPY: "arrangingReferenceCopy",
  SOLFEGE_STEPS: "solfegeSteps",
  SOLFEGE_STEPS_MINOR: "solfegeStepsMinor",
  KNOWLEDGE_ARTICLES: "knowledgeArticles",
  PHYSICS_WAVE_EXPLANATIONS: "physicsWaveExplanations",
  PHYSICS_OVERTONES: "physicsOvertones",
  CATEGORY_HELP_GUIDES: "categoryHelpGuides",
  GUIDE_COPY: "guideCopy",
  RHYTHM_INSTRUMENTS_DATA: "rhythmInstruments",
  INSTRUMENT_MODULES_DATA: "instrumentModules",
  MODES_ENCYCLOPEDIA: "modesEncyclopedia",
  MODES_REFERENCE_COPY: "modesReferenceCopy",
  KEYS_CIRCLE_DATA: "keysCircleData"
};

// Nur vom Compiler erzeugte Ausdrücke dürfen ungequotet in die Ausgabe.
class Expression {
  constructor(code) { this.code = code; }
}

function serialize(value) {
  if (value instanceof Expression) return value.code;
  if (typeof value === "function") return value.toString();
  if (Array.isArray(value)) return "[" + value.map(serialize).join(",") + "]";
  if (value && typeof value === "object") {
    return "{" + Object.entries(value).filter(([, v]) => v !== undefined)
      .map(([k, v]) => JSON.stringify(k) + ":" + serialize(v)).join(",") + "}";
  }
  if (value === undefined || (typeof value === "number" && !Number.isFinite(value))) throw Error("Ungültiger Datenwert");
  return JSON.stringify(value);
}

function compile(lang) {
  const values = {}, shared = {}, renderers = {}, circle = {};
  const code = [];
  const suffix = lang.toUpperCase();
  function put(map, name, value) {
    if (Object.hasOwn(map, name)) throw Error("Doppelter Eintrag: " + name);
    map[name] = value;
  }
  let count = 0;
  function localized(map) {
    count++;
    return map[lang] ?? map.en;
  }
  const context = vm.createContext({
    text: localized,
    html: localized,
    variants: map => map[lang] ?? map.default,
    articleIcon: key => new Expression(`typeof getLauscherIconSVG==="function"?getLauscherIconSVG(${JSON.stringify(key)},{size:24}):""`),
    articleBody: body => new Expression("() => `" + body.replace(/\\|`|\$\{/g, "\\$&") + "`"),
    registerArticle(article) {
      const articles = values.KNOWLEDGE_ARTICLES ??= [];
      if (!article.id || articles.some(a => a.id === article.id)) throw Error("Ungültige Artikel-ID: " + article.id);
      if (typeof article.render !== "function" && !(article.render instanceof Expression)) {
        throw Error(`Artikel ohne Renderer: ${article.id} (${lang})`);
      }
      articles.push(article);
    },
    registerData: (name, value) => put(values, name, value),
    registerEntry: (name, key, value) => put(values[name] ??= {}, key, value),
    registerShared: (name, value) => put(shared, name, value),
    registerCircle: (map, key) => {
      if (!["de", "en", "fr"].includes(lang)) put(circle, key, map[lang]);
    },
    registerRenderers(key, map) {
      // Instrumente verwenden den gemeinsamen deutschen Renderer in knowledge.js.
      if (lang === "de" && ["instrumentModule", "rhythmInstruments"].includes(key)) return;
      const fn = map[lang];
      if (typeof fn !== "function") throw Error(`Renderer fehlt: ${key} (${lang})`);
      if (lang === "de") put(renderers, key, fn);
      else {
        code.push(fn.toString());
        put(renderers, key, new Expression(fn.name));
      }
    }
  });
  for (const script of sources) script.runInContext(context);

  if (count !== cardCount) throw Error("Batch und Compiler erkennen unterschiedlich viele Sprachkarten");

  function declare(name, value) {
    if (!/^[A-Z_]+$/.test(name)) throw Error("Ungültige Konstante: " + name);
    code.push(`const ${name} = ${serialize(value)};`);
    return new Expression(name);
  }
  // Die bestehenden Templates und Werkzeuge referenzieren diese globalen Konstanten.
  if (lang === "de") for (const [name, value] of Object.entries(shared)) declare(name, value);
  const data = {};
  for (const [base, key] of Object.entries(dataKeys)) {
    if (!Object.hasOwn(values, base)) throw Error("Daten fehlen: " + base);
    let name = base;
    if (base === "INSTRUMENT_MODULES_DATA" && ["pl", "uk", "ur"].includes(lang)) name = "INSTRUMENT_MODULES";
    if (lang !== "de" || base.endsWith("_COPY")) name += "_" + suffix;
    data[key] = declare(name, values[base]);
  }
  for (const name of Object.keys(values)) if (!Object.hasOwn(dataKeys, name)) throw Error("Unbekannte Tabelle: " + name);
  const bundle = { data, renderers };
  if (!["de", "en", "fr"].includes(lang)) {
    bundle.circleData = declare("CIRCLE_OF_FIFTHS_" + suffix + "_DATA", circle.circleData);
    bundle.circleRoles = declare("CIRCLE_ROLES_" + suffix, circle.circleRoles);
  }
  code.push(`registerKnowledgeBundle("${lang}",${serialize(bundle)});`);
  const result = code.join("\n").replace(/<\/script/gi, match => "<\\/" + match.slice(2));
  // Auch globale Verweise prüfen, bevor das erste Paket geschrieben wird.
  vm.runInNewContext(result, { registerKnowledgeBundle() {} }, { filename: "knowledge-" + lang + ".js" });
  return result;
}

process.stdout.write(JSON.stringify(Object.fromEntries(langs.map(lang => [lang, compile(lang)]))));
