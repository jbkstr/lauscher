#!/usr/bin/env python3
"""Lauscher • Batch-Werkzeug für DE+EN-first-Übersetzungen (i18n/*.js).

Ermöglicht es, neue Features zuerst sauber in DE + EN zu bauen (mit `finish.py --dev`)
und danach alle noch offenen Einträge für die 19 Zielsprachen (fr, es, it, nl, da, no, pl, uk, ur, tr, ar, sv, el, fi, pt, ja, cs, ko, hu)
als kompaktes JSON zu extrahieren, in einem Rutsch (z. B. über ein schnelles Modell)
zu übersetzen und sicher, formatierungstreu und platzhalter-geprüft wieder einzupflegen.

Unterbefehle:
    python3 scripts/i18n-batch.py status                       # Kurzübersicht fehlender Zielsprachen
    python3 scripts/i18n-batch.py extract [--out todo.json]    # Fehlende Einträge als JSON exportieren
    python3 scripts/i18n-batch.py prompt  [--out prompt.txt]   # Fertigen Übersetzungs-Prompt + JSON erzeugen
    python3 scripts/i18n-batch.py apply todo.json [--dry-run]  # Übersetzungen validieren, einfügen & build-i18n

Nur Python-Standardbibliothek + lokales Node.js.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import glossary  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
TARGET_LANGS = ("fr", "es", "it", "nl", "da", "no", "pl", "uk", "ur", "tr", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu")
ALL_LANGS = ("de", "en") + TARGET_LANGS
PLACEHOLDER_RE = re.compile(r"\{([a-zA-Z0-9_]+)(?:\|[^{}]+)?\}")
SUSPICIOUS_RE = re.compile(r"\bundefined\b|\bNaN\b|\$\{|\{\{|\}\}")

# Standard-Zuordnung Quell-JS -> passende i18n/phrases-*.js Datei
PHRASE_TARGET_BY_SOURCE = {
    "js/midi.js": "i18n/phrases-midi.js",
    "js/midi-play.js": "i18n/phrases-midi.js",
    "js/sing-match.js": "i18n/phrases-sing.js",
    "js/sing-melody.js": "i18n/phrases-sing.js",
    "js/sing-sight.js": "i18n/phrases-sing.js",
    "js/pitch-capture.js": "i18n/phrases-sing.js",
    "js/warmup.js": "i18n/phrases-tools.js",
    "js/metronome.js": "i18n/phrases-tools.js",
    "js/tuner.js": "i18n/phrases-tools.js",
    "js/tuner-dsp.js": "i18n/phrases-tools.js",
    "js/freeplay.js": "i18n/phrases-tools.js",
    "js/fretboard.js": "i18n/phrases-tools.js",
    "js/tablature.js": "i18n/phrases-tools.js",
    "js/tab-read.js": "i18n/phrases-exercises.js",
    "js/tab-ear.js": "i18n/phrases-exercises.js",
    "js/tab-symbols.js": "i18n/phrases-exercises.js",
    "js/tab-chords.js": "i18n/phrases-exercises.js",
    "js/tab-input.js": "i18n/phrases-exercises.js",
    "js/tab-place.js": "i18n/phrases-exercises.js",
    "js/tab-dictation.js": "i18n/phrases-exercises.js",
    "js/piano-guide.js": "i18n/phrases-tools.js",
    "js/piano-comping.js": "i18n/phrases-tools.js",
    "js/knowledge-figures.js": "i18n/phrases-tools.js",
    "js/knowledge-figures-chords.js": "i18n/phrases-tools.js",
    "js/knowledge-figures-cadences.js": "i18n/phrases-tools.js",
    "js/knowledge-figures-lines.js": "i18n/phrases-tools.js",
    "js/knowledge-figures-scales.js": "i18n/phrases-tools.js",
    "js/knowledge-figures-keys.js": "i18n/phrases-tools.js",
    "js/knowledge-figures-rhythm.js": "i18n/phrases-tools.js",
    "js/knowledge-figures-notation.js": "i18n/phrases-tools.js",
    "js/knowledge-figures-marks.js": "i18n/phrases-tools.js",
    "js/knowledge-figures-tablature.js": "i18n/phrases-tools.js",
    "js/knowledge-figures-sound.js": "i18n/phrases-tools.js",
    "js/knowledge-figures-physics.js": "i18n/phrases-tools.js",
    "js/knowledge-figures-intonation.js": "i18n/phrases-tools.js",
    "js/knowledge-figures-production.js": "i18n/phrases-tools.js",
    "js/guide-figures.js": "i18n/phrases-tools.js",
    "js/guide-figures-harmony.js": "i18n/phrases-tools.js",
    "js/guide-figures-chords.js": "i18n/phrases-tools.js",
    "js/guide-figures-scales.js": "i18n/phrases-tools.js",
    "js/guide-figures-rhythm.js": "i18n/phrases-tools.js",
    "js/guide-figures-warmup.js": "i18n/phrases-tools.js",
    "js/guide-figures-tablature.js": "i18n/phrases-tools.js",
    "js/guide-figures-tab-exercises.js": "i18n/phrases-tools.js",
    "js/guide-figures-notation.js": "i18n/phrases-tools.js",
    "js/guide-figures-production.js": "i18n/phrases-tools.js",
    "js/drone.js": "i18n/phrases-tools.js",
    "js/nashville.js": "i18n/phrases-tools.js",
    "js/capo.js": "i18n/phrases-tools.js",
    "js/transpose.js": "i18n/phrases-tools.js",
    "js/rhythm-wheel.js": "i18n/phrases-tools.js",
    "audio.js": "i18n/phrases-exercises.js",
    "js/audio-voices.js": "i18n/phrases-exercises.js",
    "js/audio-demos.js": "i18n/phrases-exercises.js",
    "js/audio-studio.js": "i18n/phrases-exercises.js",
    "js/exercises.js": "i18n/phrases-exercises.js",
    "js/melody-staff.js": "i18n/phrases-exercises.js",
    "js/sing-along.js": "i18n/phrases-exercises.js",
    "js/voice-listening.js": "i18n/phrases-exercises.js",
    "js/notation-two-voice.js": "i18n/phrases-exercises.js",
    "js/melody-chords.js": "i18n/phrases-exercises.js",
    "js/cadence-dictation.js": "i18n/phrases-exercises.js",
    "js/exercise-stage.js": "i18n/phrases-exercises.js",
    "js/exercise-notation.js": "i18n/phrases-exercises.js",
    "js/generators.js": "i18n/phrases-exercises.js",
    "js/review-memory.js": "i18n/phrases-exercises.js",
    "js/root-choice.js": "i18n/phrases-exercises.js",
    "js/notation-generators.js": "i18n/phrases-exercises.js",
    "js/playback.js": "i18n/phrases-exercises.js",
    "js/tap-latency.js": "i18n/phrases-exercises.js",
    "js/rhythm-tap.js": "i18n/phrases-exercises.js",
    "js/listen-only.js": "i18n/phrases-exercises.js",
    "js/musical-moments.js": "i18n/phrases-exercises.js",
    "js/musical-moments-melody.js": "i18n/phrases-exercises.js",
    "js/musical-moments-rhythm.js": "i18n/phrases-exercises.js",
    "js/stage-moments.js": "i18n/phrases-exercises.js",
    "js/exam.js": "i18n/phrases-exercises.js",
    "js/exam-setup.js": "i18n/phrases-exercises.js",
    "js/exam-review.js": "i18n/phrases-exercises.js",
    "js/categories.js": "i18n/phrases-exercises.js",
    "js/categories-progress.js": "i18n/phrases-exercises.js",
    "js/categories-intervals.js": "i18n/phrases-exercises.js",
    "js/categories-quickmix.js": "i18n/phrases-exercises.js",
    "js/categories-notation.js": "i18n/phrases-exercises.js",
    "js/themes-mascot.js": "i18n/phrases-core.js",
    "js/notation.js": "i18n/phrases-exercises.js",
    "js/notation-terms.js": "i18n/phrases-exercises.js",
    "js/notation-intervals.js": "i18n/phrases-exercises.js",
    "js/entry-editor.js": "i18n/phrases-exercises.js",
    "js/notation-entry.js": "i18n/phrases-exercises.js",
    "js/notation-melody-entry.js": "i18n/phrases-exercises.js",
    "js/notation-rhythm-entry.js": "i18n/phrases-exercises.js",
    "js/notation-melody-dictation.js": "i18n/phrases-exercises.js",
    "js/notation-chord-entry.js": "i18n/phrases-exercises.js",
    "js/notation-scale-entry.js": "i18n/phrases-exercises.js",
    "js/notation-theory.js": "i18n/phrases-exercises.js",
    "js/soundstage.js": "i18n/phrases-exercises.js",
    "js/studio-shared.js": "i18n/phrases-exercises.js",
    "js/studio-eq.js": "i18n/phrases-exercises.js",
    "js/studio-balance.js": "i18n/phrases-exercises.js",
    "js/studio-reverb.js": "i18n/phrases-exercises.js",
    "js/studio-comp.js": "i18n/phrases-exercises.js",
    "js/why-sound.js": "i18n/phrases-exercises.js",
    "js/intonation.js": "i18n/phrases-exercises.js",
    "js/modulation.js": "i18n/phrases-exercises.js",
    "js/phrase-listening.js": "i18n/phrases-exercises.js",
    "js/daily-round.js": "i18n/phrases-exercises.js",
    "js/home-return.js": "i18n/phrases-exercises.js",
    "js/closing-music.js": "i18n/phrases-exercises.js",
    "js/listening-pause.js": "i18n/phrases-exercises.js",
    "js/practice-mix.js": "i18n/phrases-exercises.js",
    "js/practice-insights.js": "i18n/phrases-exercises.js",
    "js/learning-paths.js": "i18n/phrases-exercises.js",
    "js/path-check.js": "i18n/phrases-exercises.js",
    "js/path-marks.js": "i18n/phrases-exercises.js",
    "js/major-minor-break.js": "i18n/phrases-exercises.js",
    "js/answer-selection.js": "i18n/phrases-exercises.js",
    "js/homework.js": "i18n/phrases-exercises.js",
    "js/settings-share.js": "i18n/phrases-core.js",
    "js/explorer.js": "i18n/phrases-exercises.js",
    "js/tutorial.js": "i18n/phrases-exercises.js",
    "js/inner-hearing.js": "i18n/phrases-exercises.js",
    "js/interval-lesson.js": "i18n/phrases-exercises.js",
    "js/tutorial-recipes.js": "i18n/phrases-exercises.js",
    "js/first-steps.js": "i18n/phrases-exercises.js",
    "js/interval-help.js": "i18n/phrases-exercises.js",
    "js/tempo-display.js": "i18n/phrases-exercises.js",
    "js/mascot-fx.js": "i18n/phrases-exercises.js",
}

ALLOWED_PHRASE_FILES = {
    "i18n/phrases-core.js",
    "i18n/phrases-exercises.js",
    "i18n/phrases-tools.js",
    "i18n/phrases-sing.js",
    "i18n/phrases-midi.js",
}

TRANSLATION_INSTRUCTIONS = (
    f"Übersetze jeden Eintrag in die unter 'missing' genannten Sprachen ({', '.join(TARGET_LANGS)}) "
    "und fülle das jeweilige Feld unter 'translations' aus. "
    "Regeln: (1) Alle {platzhalter} exakt übernehmen, weder umbenennen noch weglassen. "
    "(2) Geschützte Leerzeichen (U+00A0) vor Einheiten (Hz, %, BPM, Min.) und neben Pfeilen (→, ←, ▶) bewahren. "
    "(3) Im Französischen normale Leerzeichen vor : ; ! ? schreiben (applyFrenchTypography setzt U+202F automatisch). "
    "(4) Natürliche, knappe Musik-/UI-Sprache wie im Rest der App; Tonfall und Anrede pro Sprache beachten. "
    "(5) Verbindliches Glossar im Feld 'glossary' (i18n/glossary.json) einhalten – inklusive Fachbegriffen und 'avoid'-Hinweisen. "
    "'variants' sind zusätzlich erlaubt, 'noteNames' legt die Tonnamen für Akkorde, Tonarten und Gesang fest. "
    "Zitierte Namen aus 'labels' (Übungen, Knöpfe, Bereiche) genau so übernehmen, wie sie dort stehen."
)


def find_node() -> str:
    for candidate in (shutil.which("node"), "/usr/local/bin/node", "/opt/homebrew/bin/node"):
        if candidate and Path(candidate).is_file():
            return candidate
    sys.exit("Fehler: 'node' wurde nicht gefunden.")


def placeholders_of(text: str) -> list[str]:
    return sorted(set(PLACEHOLDER_RE.findall(str(text))))


SCAN_NODE_SCRIPT = r"""
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = process.argv[1];
const targetLangs = JSON.parse(process.argv[2]);
const filterFiles = JSON.parse(process.argv[3]);
const includeUnreferenced = process.argv[4] === "1";
const filterSet = filterFiles.length ? new Set(filterFiles) : null;

// 1. i18n-Quellen laden (Source of Truth, unabhängig von i18n/dist)
const staticMap = {};
const quoteKeys = new Set();
const phrasesByKey = {}; // key -> { file, map }

const i18nDir = path.join(root, "i18n");
const sourceFiles = fs.readdirSync(i18nDir)
  .filter(f => f.endsWith(".js"))
  .sort()
  .map(f => "i18n/" + f);

let currentRel = "";
const sandbox = {
  Object, Array, Number, String, Boolean, Math, Date, RegExp, JSON,
  registerColocatedStatic(entries) {
    if (!entries || typeof entries !== "object") return;
    for (const [key, byLang] of Object.entries(entries)) {
      if (!byLang || typeof byLang !== "object") continue;
      staticMap[key] = Object.assign({}, staticMap[key] || {}, byLang);
    }
  },
  registerColocatedPhrases(entries) {
    if (!entries || typeof entries !== "object") return;
    for (const [deKey, byLang] of Object.entries(entries)) {
      if (!byLang || typeof byLang !== "object") continue;
      if (!phrasesByKey[deKey]) {
        phrasesByKey[deKey] = { file: currentRel, map: {} };
      }
      Object.assign(phrasesByKey[deKey].map, byLang);
    }
  },
  registerColocatedQuotes(entries) {
    for (const [key, values] of Object.entries(entries)) {
      quoteKeys.add(key);
      staticMap[key] = values;
    }
  },
  registerColocatedTables() {},
};
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

for (const rel of sourceFiles) {
  currentRel = rel;
  const code = fs.readFileSync(path.join(root, rel), "utf8");
  vm.runInContext(code, sandbox, { filename: rel });
}

// 2. index.html nach Skripten und data-i18n*-Keys durchsuchen
const indexHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
const scriptRe = /<script\b[^>]*\s(?:data-lazy-)?src="([^"]+)"[^>]*><\/script>/g;
const appScripts = [];
let sm;
while ((sm = scriptRe.exec(indexHtml)) !== null) {
  const s = sm[1];
  if (s === "app.js" || s === "audio.js" || s.startsWith("js/")) {
    if (!appScripts.includes(s)) appScripts.push(s);
  }
}

const dataI18nRe = /\bdata-i18n(?:-(?:title|placeholder|aria))?="([^"]+)"/g;
const indexStaticKeys = new Set();
let dm;
while ((dm = dataI18nRe.exec(indexHtml)) !== null) {
  indexStaticKeys.add(dm[1]);
}

// 3. Präziser Scanner für tr()/tf()-Aufrufe (string- & kommentar-bewusst)
function readStringLiteral(src, i, visit = null) {
  const q = src[i];
  if (q !== '"' && q !== "'" && q !== "`") return null;
  let out = "";
  let dynamic = false;
  let j = i + 1;
  while (j < src.length) {
    const c = src[j];
    if (c === "\\") {
      const n = src[j + 1];
      if (n === "u" && /^[0-9a-fA-F]{4}$/.test(src.slice(j + 2, j + 6))) {
        out += String.fromCharCode(parseInt(src.slice(j + 2, j + 6), 16));
        j += 6;
        continue;
      }
      if (n === "n") out += "\n";
      else if (n === "t") out += "\t";
      else if (n === "r") out += "\r";
      else out += n;
      j += 2;
      continue;
    }
    if (q === "`" && c === "$" && src[j + 1] === "{") {
      dynamic = true;
      j = scanCode(src, j + 2, visit, true);
      continue;
    }
    if (c === q) return { value: out, dynamic, end: j + 1 };
    out += c;
    j++;
  }
  return null;
}

// Durchläuft JavaScript-Code und steigt bei Templates in die Interpolationen ein.
// Bei Bedarf endet der Durchlauf an der zur Interpolation gehörenden schließenden Klammer.
function scanCode(src, start, visit, stopAtBrace = false, visitTemplates = true) {
  let i = start;
  let braces = 0;
  let canStartRegex = true;
  while (i < src.length) {
    const ch = src[i];
    const next = src[i + 1];
    if (/\s/.test(ch)) { i++; continue; }
    if (ch === "/" && next === "/") {
      const end = src.indexOf("\n", i + 2);
      i = end < 0 ? src.length : end + 1;
      continue;
    }
    if (ch === "/" && next === "*") {
      const end = src.indexOf("*/", i + 2);
      i = end < 0 ? src.length : end + 2;
      continue;
    }
    if (ch === "/" && canStartRegex) {
      // Regex-Literale können Anführungszeichen, Backticks und Klammern enthalten.
      const regex = /^\/(?:\\[^\n]|\[(?:\\[^\n]|[^\]\\\n])*\]|[^/\\[\n])+\/[a-z]*/.exec(src.slice(i));
      if (regex) {
        i += regex[0].length;
        canStartRegex = false;
        continue;
      }
    }
    if (ch === "}" && stopAtBrace && braces === 0) return i + 1;
    if (ch === "{") braces++;
    else if (ch === "}") braces--;
    if (visit && visit(i) === false) return i + 1;
    if (ch === '"' || ch === "'" || ch === "`") {
      const lit = readStringLiteral(src, i, visitTemplates ? visit : null);
      i = lit ? lit.end : i + 1;
      canStartRegex = false;
      continue;
    }
    const word = /^[A-Za-z0-9_$]+/.exec(src.slice(i));
    if (word) {
      canStartRegex = /^(return|typeof|case|do|else|in|of|new|delete|void|throw|yield|await)$/.test(word[0]);
      i += word[0].length;
      continue;
    }
    if ((ch === "+" || ch === "-") && next === ch) {
      // Präfix- oder Postfix-Operator: Kontext vor dem Operator bleibt erhalten.
      i += 2;
      continue;
    }
    canStartRegex = "(,=:[!&|?{};+-*%<>~^".includes(ch);
    i++;
  }
  return i;
}

function extractCallSkeleton(src, openParenIdx) {
  let out = "";
  let depth = 0;
  scanCode(src, openParenIdx, i => {
    const ch = src[i];
    if (ch === '"' || ch === "'" || ch === "`") out += " ";
    else {
      // Der Visitor wird nur am Anfang eines Wortes aufgerufen.
      const word = /^[A-Za-z0-9_$]+/.exec(src.slice(i));
      out += (word ? word[0] : ch) + " ";
    }
    if (ch === "(") depth++;
    else if (ch === ")" && --depth === 0) return false;
  }, false, false);
  return out;
}

function skipWs(src, i) {
  while (i < src.length && /\s/.test(src[i])) i++;
  return i;
}

const foundCalls = new Map(); // de -> { de, en, files: Set }
const scanScripts = filterSet ? appScripts.filter(s => filterSet.has(s)) : appScripts;

for (const rel of scanScripts) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) continue;
  const src = fs.readFileSync(full, "utf8");
  scanCode(src, 0, i => {
    if ((src.startsWith("tr(", i) || src.startsWith("tf(", i)) &&
        (i === 0 || !/[A-Za-z0-9_$.]/.test(src[i - 1]))) {
      const openParen = i + 2;
      let p = skipWs(src, openParen + 1);
      const deLit = readStringLiteral(src, p);
      if (deLit && !deLit.dynamic) {
        p = skipWs(src, deLit.end);
        if (src[p] === ",") {
          p = skipWs(src, p + 1);
          const enLit = readStringLiteral(src, p);
          if (enLit && !enLit.dynamic) {
            p = skipWs(src, enLit.end);
            const tail = src[p];
            if (tail === ")" || tail === ",") {
              let hasInlineMap = false;
              if (tail === ",") {
                const skel = extractCallSkeleton(src, openParen);
                hasInlineMap = targetLangs.every(l => new RegExp(`\\b${l}\\s*:`).test(skel));
              }
              if (!hasInlineMap) {
                const deStr = deLit.value;
                const enStr = enLit.value;
                if (!foundCalls.has(deStr)) {
                  foundCalls.set(deStr, { de: deStr, en: enStr, files: new Set() });
                }
                foundCalls.get(deStr).files.add(rel);
              }
            }
          }
        }
      }
    }
  });
}

// 4. Fehlende Phrasen sammeln (aus tr/tf-Aufrufen + unvollständige Einträge in i18n/phrases-*.js)
const missingPhrases = [];
const seenPhraseKeys = new Set();

for (const [deStr, info] of foundCalls.entries()) {
  const existing = phrasesByKey[deStr] || phrasesByKey[info.en] || null;
  const existingMap = existing ? existing.map : {};
  const missing = targetLangs.filter(l => typeof existingMap[l] !== "string" || !existingMap[l].trim());
  if (missing.length > 0) {
    seenPhraseKeys.add(deStr);
    const existingClean = {};
    for (const l of targetLangs) {
      if (typeof existingMap[l] === "string" && existingMap[l].trim()) existingClean[l] = existingMap[l];
    }
    missingPhrases.push({
      key: deStr,
      de: deStr,
      en: info.en,
      existingFile: existing ? existing.file : null,
      sourceFiles: [...info.files].sort(),
      missing,
      existing: existingClean,
    });
  }
}

if (includeUnreferenced && (!filterSet || [...filterSet].some(f => f.startsWith("i18n/phrases-")))) {
  for (const [deKey, rec] of Object.entries(phrasesByKey)) {
    if (seenPhraseKeys.has(deKey)) continue;
    if (filterSet && !filterSet.has(rec.file)) continue;
    const missing = targetLangs.filter(l => typeof rec.map[l] !== "string" || !rec.map[l].trim());
    if (missing.length > 0) {
      const existingClean = {};
      for (const l of targetLangs) {
        if (typeof rec.map[l] === "string" && rec.map[l].trim()) existingClean[l] = rec.map[l];
      }
      missingPhrases.push({
        key: deKey,
        de: deKey,
        en: typeof rec.map.en === "string" ? rec.map.en : "",
        existingFile: rec.file,
        sourceFiles: [],
        missing,
        existing: existingClean,
      });
    }
  }
}

// 5. Fehlende statische Keys (index.html + unvollständige Einträge in i18n/static.js)
const missingStatic = [];
const checkStatic = !filterSet || filterSet.has("index.html") || filterSet.has("i18n/static.js");
const checkQuotes = !filterSet || filterSet.has("i18n/quotes.js");
if (checkStatic || checkQuotes) {
  const allStaticKeys = new Set([...indexStaticKeys, ...Object.keys(staticMap)]);
  for (const key of [...allStaticKeys].sort()) {
    if (quoteKeys.has(key) ? !checkQuotes : !checkStatic) continue;
    const rec = staticMap[key] || {};
    const missingBase = [];
    if (typeof rec.de !== "string" || !rec.de.trim()) missingBase.push("de");
    if (typeof rec.en !== "string" || !rec.en.trim()) missingBase.push("en");
    const missing = targetLangs.filter(l => typeof rec[l] !== "string" || !rec[l].trim());
    if (missing.length > 0 || missingBase.length > 0) {
      const existingClean = {};
      for (const l of targetLangs) {
        if (typeof rec[l] === "string" && rec[l].trim()) existingClean[l] = rec[l];
      }
      missingStatic.push({
        key,
        targetFile: quoteKeys.has(key) ? "i18n/quotes.js" : "i18n/static.js",
        de: typeof rec.de === "string" ? rec.de : "",
        en: typeof rec.en === "string" ? rec.en : "",
        existsInFile: Object.prototype.hasOwnProperty.call(staticMap, key),
        missingBase,
        missing,
        existing: existingClean,
      });
    }
  }
}

// 6. Meilenstein-Texte für status prüfen. Das verschachtelte Format wird separat gepflegt.
const missingAchievements = [];
if (sourceFiles.includes("i18n/achievements.js") &&
    (!filterSet || filterSet.has("i18n/achievements.js"))) {
  const achievements = vm.runInContext("ACHIEVEMENTS_I18N", sandbox);
  for (const [id, entry] of Object.entries(achievements)) {
    for (const field of ["title", "desc"]) {
      const missing = ["de", "en", ...targetLangs].filter(l =>
        typeof entry[field]?.[l] !== "string" || !entry[field][l].trim());
      if (missing.length) missingAchievements.push({ key: id + "." + field, missing });
    }
  }
}

process.stdout.write(JSON.stringify({
  phrases: missingPhrases, static: missingStatic, achievements: missingAchievements,
}));
"""


def choose_phrase_target(item: dict) -> str:
    if item.get("existingFile"):
        return item["existingFile"]
    for src in item.get("sourceFiles", []):
        if src in PHRASE_TARGET_BY_SOURCE:
            return PHRASE_TARGET_BY_SOURCE[src]
    return "i18n/phrases-core.js"


def scan_missing(root: Path, filter_files: list[str] | None = None, include_unreferenced: bool = False, *, for_status: bool = False) -> dict:
    node_bin = find_node()
    norm_filters = []
    for p in (filter_files or []):
        path = Path(p)
        if not path.is_absolute() and (root / path).exists():
            path = root / path
        rel = os.path.relpath(path.absolute(), root) if path.exists() else p
        norm_filters.append(rel.replace("\\", "/"))

    res = subprocess.run(
        [
            node_bin,
            "-e",
            SCAN_NODE_SCRIPT,
            str(root),
            json.dumps(TARGET_LANGS),
            json.dumps(norm_filters),
            "1" if include_unreferenced else "0",
        ],
        capture_output=True,
        text=True,
    )
    if res.returncode != 0:
        sys.exit(f"Fehler beim Scannen der i18n-Quellen:\n{(res.stderr or res.stdout).strip()}")
    raw = json.loads(res.stdout)

    phrases_out = []
    for item in raw.get("phrases", []):
        ph = placeholders_of(item["de"])
        translations = {lang: item["existing"].get(lang, "") for lang in item["missing"]}
        phrases_out.append({
            "key": item["key"],
            "de": item["de"],
            "en": item["en"],
            "targetFile": choose_phrase_target(item),
            "sourceFiles": item["sourceFiles"],
            "placeholders": ph,
            "missing": item["missing"],
            "translations": translations,
        })

    static_out = []
    for item in raw.get("static", []):
        ph = placeholders_of(item["de"] or item["en"])
        translations = {lang: item["existing"].get(lang, "") for lang in item["missing"]}
        entry = {
            "key": item["key"],
            "de": item["de"],
            "en": item["en"],
            "targetFile": item["targetFile"],
            "placeholders": ph,
            "missing": item["missing"],
            "translations": translations,
        }
        if item.get("missingBase"):
            entry["missingBase"] = item["missingBase"]
        static_out.append(entry)

    result = {
        "instructions": TRANSLATION_INSTRUCTIONS,
        "phrases": phrases_out,
        "static": static_out,
    }
    if not for_status:
        items = (*phrases_out, *static_out)
        excerpt = glossary.glossary_for_batch(
            root, [lang for item in items for lang in item.get("missing") or []], [item["de"] for item in items])
        if excerpt:
            result["glossary"] = excerpt
    if for_status:
        result["achievements"] = raw["achievements"]
    return result


def strip_json_fences(text: str) -> str:
    stripped = text.strip()
    m = re.match(r"^```(?:json)?\s*\n(.*?)\n```\s*$", stripped, flags=re.S | re.I)
    return m.group(1).strip() if m else stripped


def validate_payload(payload: dict, allow_partial: bool = False) -> list[str]:
    errors: list[str] = []
    if not isinstance(payload, dict):
        return ["Eingabe muss ein JSON-Objekt mit 'phrases' und/oder 'static' sein."]

    for section in ("phrases", "static"):
        items = payload.get(section, [])
        if items is None:
            continue
        if not isinstance(items, list):
            errors.append(f"'{section}' muss eine Liste sein.")
            continue
        for idx, item in enumerate(items):
            prefix = f"{section}[{idx}]"
            if not isinstance(item, dict):
                errors.append(f"{prefix}: Eintrag muss ein Objekt sein.")
                continue
            key = item.get("key")
            de = item.get("de", key if section == "phrases" else "")
            if not isinstance(key, str) or not key:
                errors.append(f"{prefix}: 'key' fehlt oder ist leer.")
                continue
            target = item.get("targetFile") or ("i18n/static.js" if section == "static" else "i18n/phrases-core.js")
            if section == "static" and target not in ("i18n/static.js", "i18n/quotes.js"):
                errors.append(f"{prefix} ({key}): ungültige targetFile '{target}' für static.")
            if section == "phrases" and target not in ALLOWED_PHRASE_FILES:
                errors.append(f"{prefix} ({key}): ungültige targetFile '{target}' (erlaubt: {', '.join(sorted(ALLOWED_PHRASE_FILES))}).")

            trans = item.get("translations")
            if not isinstance(trans, dict):
                errors.append(f"{prefix} ({key}): 'translations' muss ein Objekt sein.")
                continue

            req_langs = item.get("missing") if isinstance(item.get("missing"), list) else list(TARGET_LANGS)
            ref_placeholders = placeholders_of(de or item.get("en", ""))

            for lang, val in trans.items():
                if lang not in ALL_LANGS:
                    errors.append(f"{prefix} ({key}): unbekannte Sprache '{lang}'.")
                    continue
                if val is None or (isinstance(val, str) and not val.strip()):
                    if not allow_partial and lang in req_langs:
                        errors.append(f"{prefix} ({key}) [{lang}]: Übersetzung fehlt/leer.")
                    continue
                if not isinstance(val, str):
                    errors.append(f"{prefix} ({key}) [{lang}]: Wert muss ein String sein.")
                    continue
                if SUSPICIOUS_RE.search(val):
                    errors.append(f"{prefix} ({key}) [{lang}]: verdächtiger Inhalt ({val[:60]}).")
                got_ph = placeholders_of(val)
                if ref_placeholders != got_ph:
                    errors.append(
                        f"{prefix} ({key}) [{lang}]: Platzhalter {got_ph} statt {ref_placeholders} ({val[:60]})."
                    )

            if not allow_partial:
                for lang in req_langs:
                    val = trans.get(lang)
                    if not isinstance(val, str) or not val.strip():
                        msg = f"{prefix} ({key}) [{lang}]: Übersetzung fehlt/leer."
                        if msg not in errors:
                            errors.append(msg)

    return errors


def find_top_level_entry_block(src: str, key: str) -> tuple[int, int] | None:
    """Findet in den äußeren Objekten aller registerColocated*({ ... }) den Bereich { ... } für `key`.

    Gibt (open_brace_idx, close_brace_idx) zurück oder None, falls der Schlüssel noch nicht existiert.
    """
    for m in re.finditer(r"registerColocated(?:Phrases|Static|Quotes)\s*\(\s*\{", src):
        span = find_entry_in_object(src, key, m.end())
        if span is not None:
            return span
    return None


def find_entry_in_object(src: str, key: str, start: int) -> tuple[int, int] | None:
    """Sucht `key` im Objekt, dessen Inhalt bei `start` beginnt."""
    i = start
    n = len(src)
    depth = 1
    in_line = False
    in_block = False

    def read_js_string(pos: int) -> tuple[str, int] | None:
        q = src[pos]
        if q not in ('"', "'"):
            return None
        out = []
        j = pos + 1
        while j < n:
            c = src[j]
            if c == "\\":
                if j + 1 >= n:
                    return None
                nxt = src[j + 1]
                if nxt == "u" and re.match(r"^[0-9a-fA-F]{4}$", src[j + 2:j + 6]):
                    out.append(chr(int(src[j + 2:j + 6], 16)))
                    j += 6
                    continue
                esc_map = {"n": "\n", "t": "\t", "r": "\r", "\\": "\\", '"': '"', "'": "'"}
                out.append(esc_map.get(nxt, nxt))
                j += 2
                continue
            if c == q:
                return "".join(out), j + 1
            out.append(c)
            j += 1
        return None

    while i < n and depth >= 1:
        ch = src[i]
        nxt = src[i + 1] if i + 1 < n else ""
        if in_line:
            if ch == "\n":
                in_line = False
            i += 1
            continue
        if in_block:
            if ch == "*" and nxt == "/":
                in_block = False
                i += 2
                continue
            i += 1
            continue
        if ch == "/" and nxt == "/":
            in_line = True
            i += 2
            continue
        if ch == "/" and nxt == "*":
            in_block = True
            i += 2
            continue
        if depth == 1 and ch in ('"', "'"):
            parsed = read_js_string(i)
            if parsed is None:
                i += 1
                continue
            found_key, after_str = parsed
            p = after_str
            while p < n and src[p] in " \t\r\n":
                p += 1
            if p < n and src[p] == ":":
                p += 1
                while p < n and src[p] in " \t\r\n":
                    p += 1
                if p < n and src[p] == "{":
                    open_b = p
                    # Bis zur passenden schließenden Klammer laufen
                    b_depth = 1
                    q_pos = open_b + 1
                    q_line = False
                    q_block = False
                    while q_pos < n and b_depth > 0:
                        qc = src[q_pos]
                        qn = src[q_pos + 1] if q_pos + 1 < n else ""
                        if q_line:
                            if qc == "\n":
                                q_line = False
                            q_pos += 1
                            continue
                        if q_block:
                            if qc == "*" and qn == "/":
                                q_block = False
                                q_pos += 2
                                continue
                            q_pos += 1
                            continue
                        if qc == "/" and qn == "/":
                            q_line = True
                            q_pos += 2
                            continue
                        if qc == "/" and qn == "*":
                            q_block = True
                            q_pos += 2
                            continue
                        if qc in ('"', "'"):
                            sp = read_js_string(q_pos)
                            q_pos = sp[1] if sp else q_pos + 1
                            continue
                        if qc == "{":
                            b_depth += 1
                        elif qc == "}":
                            b_depth -= 1
                            if b_depth == 0:
                                break
                        q_pos += 1
                    if found_key == key:
                        return open_b, q_pos
                    i = q_pos + 1
                    continue
            i = after_str
            continue
        if ch in ('"', "'"):
            parsed = read_js_string(i)
            i = parsed[1] if parsed else i + 1
            continue
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
        i += 1
    return None


def js_str(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def insert_into_existing_block(src: str, open_b: int, close_b: int, lang_values: dict[str, str], is_static: bool) -> tuple[str, int]:
    """Ergänzt fehlende Sprachzeilen sauber im bestehenden { ... }-Block."""
    body = src[open_b + 1:close_b]
    order = ALL_LANGS if is_static else TARGET_LANGS
    to_add: list[tuple[str, str]] = []
    for lang in order:
        if lang not in lang_values:
            continue
        val = lang_values[lang]
        if not isinstance(val, str) or not val.strip():
            continue
        # Nicht überschreiben, falls diese Sprache bereits im Block steht
        if re.search(rf"(?:^|[\s,{{]){re.escape(lang)}\s*:", body):
            continue
        to_add.append((lang, val))

    if not to_add:
        return src, 0

    before_close = src[:close_b]
    after_close = src[close_b:]
    stripped = before_close.rstrip()
    trailing_ws = before_close[len(stripped):]

    needs_comma = stripped and not stripped.endswith(("{", ","))
    prefix = stripped + ("," if needs_comma else "")
    add_lines = "\n" + ",\n".join(f"    {lang}: {js_str(val)}" for lang, val in to_add)
    closing_indent = "\n  " if "\n" in trailing_ws else "\n  "
    return prefix + add_lines + closing_indent + after_close, len(to_add)


def append_new_entries(src: str, entries: list[tuple[str, dict[str, str]]], is_static: bool) -> str:
    """Hängt neue Einträge sauber vor dem abschließenden `});` an."""
    m = re.search(r"\n\s*\}\s*\)\s*;\s*$", src)
    if not m:
        raise ValueError("Abschließendes `});` am Dateiende nicht gefunden.")

    head = src[:m.start()].rstrip()
    tail = src[m.start():]
    order = ALL_LANGS if is_static else TARGET_LANGS

    blocks = []
    for key, values in entries:
        prop_lines = [f"    {lang}: {js_str(values[lang])}" for lang in order if lang in values and values[lang].strip()]
        block = f"  {js_str(key)}: {{\n" + ",\n".join(prop_lines) + "\n  }"
        blocks.append(block)

    needs_comma = head and not head.endswith(("{", ","))
    sep = ",\n" if needs_comma else "\n"
    return head + sep + ",\n".join(blocks) + tail


def verify_js_syntax(root: Path, rel_paths: list[str]) -> list[str]:
    node_bin = find_node()
    script = r"""
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const root = process.argv[1];
const files = JSON.parse(process.argv[2]);
const errs = [];
for (const rel of files) {
  try {
    new vm.Script(fs.readFileSync(path.join(root, rel), "utf8"), { filename: rel });
  } catch (e) {
    errs.push(`${rel}: ${e.name}: ${e.message}`);
  }
}
process.stdout.write(JSON.stringify(errs));
"""
    res = subprocess.run([node_bin, "-e", script, str(root), json.dumps(rel_paths)], capture_output=True, text=True)
    if res.returncode != 0:
        return [(res.stderr or res.stdout).strip()]
    return json.loads(res.stdout or "[]")


def apply_payload(root: Path, payload: dict, *, dry_run: bool = False, no_build: bool = False, allow_partial: bool = False) -> int:
    errors = validate_payload(payload, allow_partial=allow_partial)
    if errors:
        print(f"✗ {len(errors)} Validierungsfehler – keine Dateien geändert:", file=sys.stderr)
        for e in errors[:25]:
            print(f"  - {e}", file=sys.stderr)
        if len(errors) > 25:
            print(f"  … und {len(errors) - 25} weitere.", file=sys.stderr)
        return 1

    # Sanfte Glossar-Hinweise (kein harter Blocker, da Kontext/Ausnahmen möglich)
    glossary_notes: list[str] = []
    if glossary.glossary_path(root).is_file():
        try:
            g_data = glossary.load_glossary(root)
            for section in ("phrases", "static"):
                for item in payload.get(section, []) or []:
                    key = item.get("key", "")
                    for lang, val in (item.get("translations") or {}).items():
                        if isinstance(val, str) and val.strip():
                            for msg in glossary.find_avoid_warnings(g_data, lang, val):
                                glossary_notes.append(f"{section} ({key}) [{lang}]: {msg}")
        except (OSError, ValueError):
            pass
    if glossary_notes:
        print(f"⚠ {len(glossary_notes)} Glossar-Hinweis(e) (kein Blocker – bitte kurz prüfen):")
        for note in glossary_notes[:20]:
            print(f"  - {note}")
        if len(glossary_notes) > 20:
            print(f"  … und {len(glossary_notes) - 20} weitere.")

    # Nach Zieldatei gruppieren
    by_file: dict[str, list[tuple[bool, str, dict[str, str]]]] = {}
    for section, is_static in (("phrases", False), ("static", True)):
        for item in payload.get(section, []) or []:
            target = item.get("targetFile") or ("i18n/static.js" if is_static else "i18n/phrases-core.js")
            values = {}
            if is_static:
                if isinstance(item.get("de"), str) and item["de"].strip():
                    values["de"] = item["de"]
                if isinstance(item.get("en"), str) and item["en"].strip():
                    values["en"] = item["en"]
            for lang, val in (item.get("translations") or {}).items():
                if isinstance(val, str) and val.strip():
                    values[lang] = val
            if not values:
                continue
            by_file.setdefault(target, []).append((is_static, item["key"], values))

    if not by_file:
        print("✓ Keine einzupflegenden Einträge gefunden.")
        return 0

    originals: dict[str, str] = {}
    updated: dict[str, str] = {}
    summary_lines: list[str] = []

    for rel, items in sorted(by_file.items()):
        path = root / rel
        if not path.is_file():
            print(f"✗ Zieldatei nicht gefunden: {rel}", file=sys.stderr)
            return 1
        src = path.read_text(encoding="utf-8")
        originals[rel] = src
        new_entries: list[tuple[str, dict[str, str]]] = []
        updated_existing = 0
        added_langs = 0
        is_static_file = rel == "i18n/static.js"

        for is_static, key, values in items:
            span = find_top_level_entry_block(src, key)
            if span is not None:
                src, count = insert_into_existing_block(src, span[0], span[1], values, is_static)
                if count > 0:
                    updated_existing += 1
                    added_langs += count
            elif rel == "i18n/quotes.js":
                print(f"Fehler: unbekannter Gedanke {key} in {rel}", file=sys.stderr)
                return 1
            else:
                new_entries.append((key, values))

        if new_entries:
            src = append_new_entries(src, new_entries, is_static_file)

        if src != originals[rel]:
            updated[rel] = src
            parts = []
            if new_entries:
                parts.append(f"+{len(new_entries)} neu")
            if updated_existing:
                parts.append(f"{updated_existing} ergänzt (+{added_langs} Sprachen)")
            summary_lines.append(f"  {rel}: {', '.join(parts)}")

    if not updated:
        print("✓ Alle übergebenen Übersetzungen sind bereits vorhanden – nichts geändert.")
        return 0

    if dry_run:
        print(f"Lauscher • i18n-batch apply [dry-run] – {len(updated)} Datei(en):")
        for line in summary_lines:
            print(line)
        return 0

    # Schreiben + sofortige Syntaxprüfung (bei Fehler Rollback)
    for rel, content in updated.items():
        (root / rel).write_text(content, encoding="utf-8")

    syntax_errs = verify_js_syntax(root, sorted(updated.keys()))
    if syntax_errs:
        for rel, orig in originals.items():
            if rel in updated:
                (root / rel).write_text(orig, encoding="utf-8")
        print("✗ Syntaxfehler nach dem Einfügen – alle Dateien zurückgerollt:", file=sys.stderr)
        for e in syntax_errs:
            print(f"  - {e}", file=sys.stderr)
        return 1

    print(f"✓ Eingepflegt in {len(updated)} Datei(en):")
    for line in summary_lines:
        print(line)

    if not no_build:
        res = subprocess.run([sys.executable, str(root / "scripts" / "build-i18n.py"), "--root", str(root)],
                             capture_output=True, text=True)
        if res.returncode != 0:
            print("✗ build-i18n.py fehlgeschlagen:", file=sys.stderr)
            print((res.stderr or res.stdout).strip(), file=sys.stderr)
            return res.returncode
        print(f"  {res.stdout.strip()}")

    return 0


def cmd_status(root: Path, filter_files: list[str], include_unreferenced: bool = False) -> int:
    data = scan_missing(root, filter_files, include_unreferenced=include_unreferenced, for_status=True)
    p_count = len(data["phrases"])
    s_count = len(data["static"])
    achievements = data["achievements"]
    if p_count == 0 and s_count == 0 and not achievements:
        print(f"✓ Alle geprüften i18n-Einträge (Phrasen, data-i18n, Startseite & Meilensteine) sind in allen {len(ALL_LANGS)} Sprachen vollständig.")
        return 0
    print(f"⚠ Offene i18n-Übersetzungen: {p_count} Phrasen, {s_count} statische Keys, {len(achievements)} Meilenstein-Texte.")
    by_target: dict[str, int] = {}
    for item in data["phrases"]:
        by_target[item["targetFile"]] = by_target.get(item["targetFile"], 0) + 1
    for item in data["static"]:
        by_target[item["targetFile"]] = by_target.get(item["targetFile"], 0) + 1
    for target, cnt in sorted(by_target.items()):
        print(f"  - {target}: {cnt}")
    if achievements:
        print(f"  - i18n/achievements.js: {len(achievements)} (manuell ergänzen)")
        for item in achievements:
            print(f"    {item['key']}: {', '.join(item['missing'])}")
    if p_count or s_count:
        print("  Exportieren mit: python3 scripts/i18n-batch.py extract --out /tmp/i18n-todo.json")
    return 0


def cmd_extract(root: Path, filter_files: list[str], out_path: str | None, include_unreferenced: bool = False) -> int:
    data = scan_missing(root, filter_files, include_unreferenced=include_unreferenced)
    total = len(data["phrases"]) + len(data["static"])
    if total == 0:
        print(f"✓ Alle exportierbaren i18n-Einträge sind in allen {len(ALL_LANGS)} Sprachen vollständig – nichts zu exportieren.")
        return 0
    text = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    if out_path:
        Path(out_path).write_text(text, encoding="utf-8")
        print(f"✓ {total} offene Einträge ({len(data['phrases'])} Phrasen, {len(data['static'])} statisch) → {out_path}")
    else:
        sys.stdout.write(text)
    return 0


def cmd_prompt(root: Path, filter_files: list[str], out_path: str | None, include_unreferenced: bool = False) -> int:
    data = scan_missing(root, filter_files, include_unreferenced=include_unreferenced)
    total = len(data["phrases"]) + len(data["static"])
    if total == 0:
        print(f"✓ Alle exportierbaren i18n-Einträge sind in allen {len(ALL_LANGS)} Sprachen vollständig – kein Prompt nötig.")
        return 0
    prompt_text = (
        "Du übersetzt UI-Texte für die Gehörbildungs- und Musiktheorie-App „Lauscher“.\n"
        f"{TRANSLATION_INSTRUCTIONS}\n"
        "Gib ausschließlich das vollständige, gültige JSON-Objekt mit ausgefüllten 'translations'-Feldern zurück "
        "(ohne Erklärtext davor oder danach).\n\n"
        + json.dumps(data, ensure_ascii=False, indent=2)
        + "\n"
    )
    if out_path:
        Path(out_path).write_text(prompt_text, encoding="utf-8")
        print(f"✓ Übersetzungs-Prompt für {total} Einträge → {out_path}")
    else:
        sys.stdout.write(prompt_text)
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="DE+EN-first Batch-Übersetzungswerkzeug für Lauscher (i18n/*.js).")
    parser.add_argument("--root", type=Path, default=ROOT, help="Projektordner (Standard: Repo-Wurzel)")
    sub = parser.add_subparsers(dest="command", required=True)

    p_status = sub.add_parser("status", help="Zeigt Anzahl noch fehlender Zielsprachen-Einträge")
    p_status.add_argument("--file", dest="files", action="append", default=[], help="Nur diese Quelldatei(en) prüfen")
    p_status.add_argument("--include-unreferenced", action="store_true", help="Auch ungenutzte Teil-Einträge in i18n/phrases-*.js anzeigen")

    p_extract = sub.add_parser("extract", help="Exportiert fehlende Übersetzungen als kompaktes JSON")
    p_extract.add_argument("--out", help="Zieldatei für JSON (Standard: stdout)")
    p_extract.add_argument("--file", dest="files", action="append", default=[], help="Nur diese Quelldatei(en) prüfen")
    p_extract.add_argument("--include-unreferenced", action="store_true", help="Auch ungenutzte Teil-Einträge in i18n/phrases-*.js einschließen")

    p_prompt = sub.add_parser("prompt", help="Erzeugt einen fertigen Übersetzungs-Prompt inkl. JSON")
    p_prompt.add_argument("--out", help="Zieldatei für den Prompt (Standard: stdout)")
    p_prompt.add_argument("--file", dest="files", action="append", default=[], help="Nur diese Quelldatei(en) prüfen")
    p_prompt.add_argument("--include-unreferenced", action="store_true", help="Auch ungenutzte Teil-Einträge in i18n/phrases-*.js einschließen")

    p_apply = sub.add_parser("apply", help="Validiert und übernimmt ausgefülltes JSON in i18n/*.js")
    p_apply.add_argument("input", help="Pfad zur ausgefüllten JSON-Datei (oder '-' für stdin)")
    p_apply.add_argument("--dry-run", action="store_true", help="Nur prüfen und anzeigen, nichts schreiben")
    p_apply.add_argument("--no-build", action="store_true", help="build-i18n.py danach nicht automatisch starten")
    p_apply.add_argument("--partial", action="store_true", help="Auch teilweise ausgefüllte Sprachen zulassen")

    args = parser.parse_args()
    root = args.root.resolve()

    if args.command == "status":
        return cmd_status(root, args.files, include_unreferenced=args.include_unreferenced)
    if args.command == "extract":
        return cmd_extract(root, args.files, args.out, include_unreferenced=args.include_unreferenced)
    if args.command == "prompt":
        return cmd_prompt(root, args.files, args.out, include_unreferenced=args.include_unreferenced)
    if args.command == "apply":
        raw_text = sys.stdin.read() if args.input == "-" else Path(args.input).read_text(encoding="utf-8")
        try:
            payload = json.loads(strip_json_fences(raw_text))
        except json.JSONDecodeError as exc:
            print(f"✗ Ungültiges JSON in {args.input}: {exc}", file=sys.stderr)
            return 1
        return apply_payload(root, payload, dry_run=args.dry_run, no_build=args.no_build, allow_partial=args.partial)

    return 0


if __name__ == "__main__":
    sys.exit(main())
