// Lauscher • Inhalt vor und nach einem Umbau vergleichen. Im jeweiligen Checkout ausführen:
// node scripts/dump-knowledge.js /tmp/before.json
// node scripts/dump-knowledge.js /tmp/after.json /tmp/before.json
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const { loadAppSandbox } = require(path.resolve("scripts/tests/lib/sandbox"));
const [output, baseline] = process.argv.slice(2);
if (!output || (baseline && path.resolve(output) === path.resolve(baseline))) {
  throw Error("Aufruf: node scripts/dump-knowledge.js ausgabe.json [vergleich.json]");
}

const app = loadAppSandbox();
const index = fs.readFileSync("index.html", "utf8");
const files = [...index.matchAll(/src="(knowledge[^"]*\.js)"/g)].map(m => m[1]);
const data = {};
const rendered = {};
// Auch die im alten Format nicht registrierten DE/EN/FR-Daten und Einzelrenderer erfassen.
for (const file of files) {
  const code = fs.readFileSync(file, "utf8");
  for (const [, name] of code.matchAll(/^(?:const|function) (\w+)/gm)) {
    if ((/^[A-Z]/.test(name) && name !== "LOCALIZED_KNOWLEDGE_BY_LANG") || /_[A-Z]{2}$/.test(name)) {
      data[name] = vm.runInContext(name, app);
    }
  }
}

const references = [
  "Physics", "Rhythm", "Vocals", "Modes", "Keys", "SingAndPlay", "CircleOfFifths",
  "Notation", "Arranging", "Chords", "Production", "Melody", "Counterpoint", "Intonation", "Tablature"
];
for (const lang of ["de", "en", "fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"]) {
  app.getAppLanguage = () => lang;
  const pages = rendered[lang] = {};
  for (const article of app.getLocalizedKnowledgeArticles()) pages[article.id] = article.render();
  for (const key of Object.keys(data.CATEGORY_HELP_GUIDES)) pages["guide-" + key] = app.getLocalizedCategoryHelpGuide(key);
  for (const key of Object.keys(data.INSTRUMENT_MODULES_DATA)) pages["instrument-" + key] = app.renderInstrumentModuleHTML(key);
  for (const name of references) pages[name] = app["render" + name + "ReferenceHTML"]();
  pages.intervals = app.getLocalizedIntervalNamingGuideHTML();
  pages.rhythmInstruments = app.renderRhythmInstrumentsHTML();
  for (let i = 0; i < 12; i++) {
    pages["circle-" + i] = app.renderCircleOfFifthsToolHTML(i, i % 2 ? "minor" : "major", ["chords", "modulation", "signatures"][i % 3]);
  }
}

// JSON würde Funktionen stillschweigend entfernen. Auch dynamische Hörbeispiele exakt vergleichen.
const json = JSON.stringify({ data, rendered }, (key, value) => {
  if (typeof value === "function") return { $function: value.toString() };
  if (value === undefined || (typeof value === "number" && !Number.isFinite(value))) throw Error(key);
  return value;
});
fs.writeFileSync(output, json);
console.log(`${Object.keys(data).length} Datenstrukturen und Funktionen, ${Object.keys(rendered).length} Sprachen, ` +
  `${Object.values(rendered).reduce((n, pages) => n + Object.keys(pages).length, 0)} gerenderte Ausgaben.`);
if (baseline) {
  const before = JSON.parse(fs.readFileSync(baseline, "utf8"));
  const after = JSON.parse(json);
  for (const group of Object.keys(before)) {
    for (const key of Object.keys(before[group])) assert.deepStrictEqual(after[group][key], before[group][key], key);
  }
  assert.deepStrictEqual(after, before);
  console.log("✓ deepStrictEqual: 0 Unterschiede.");
}
