#!/usr/bin/env python3
"""
Lauscher • Projekt-Prüfskript (Syntax, i18n- & Knowledge-Parität, Mobile-Bundle).

Verwendung:
    python3 scripts/check-project.py             # Komplettprüfung inkl. Bundle-Check
    python3 scripts/check-project.py --no-bundle # Ohne Bundle-Check (z. B. vor Rebuild)
    python3 scripts/check-project.py --strict    # Auch i18n/Knowledge-Hinweise als Fehler werten
    python3 scripts/check-project.py --dev       # DE+EN-first: fehlende 19 Zielsprachen nur als Hinweis werten
    python3 scripts/check-project.py --no-tests  # Ohne Logik-Tests (statische Wächter laufen trotzdem, < 1 s)
    python3 scripts/check-project.py --tier=deep # Logik-Tests inkl. Tiefen-Fuzzing (vor Releases)
    python3 scripts/check-project.py --no-contrast # Ohne WCAG-Kontrastprüfung gegen die Baseline (~3 s)

Nur Python-Standardbibliothek + lokales Node.js, keine Abhängigkeiten.
"""

import argparse
from concurrent.futures import ThreadPoolExecutor
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path
from typing import Optional

SCRIPTS_DIR = str(Path(__file__).resolve().parent)
if SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, SCRIPTS_DIR)

SCRIPT_SRC_RE = re.compile(r'<script\b[^>]*\s(?:data-lazy-)?src="([^"]+)"[^>]*></script>')
STYLESHEET_HREF_RE = re.compile(r'<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+)"[^>]*>')
DATA_I18N_ATTR_RE = re.compile(r'\bdata-i18n(?:-(?:title|placeholder|aria))?="([^"]+)"')
SKIP_SYNTAX_PREFIXES = ("samples/",)
SKIP_SYNTAX_EXACT = {"tone.js"}


def find_node() -> str:
    for candidate in (shutil.which("node"), "/usr/local/bin/node", "/opt/homebrew/bin/node"):
        if candidate and Path(candidate).is_file():
            return candidate
    sys.exit("Fehler: 'node' wurde nicht gefunden.")


def extract_index_assets(index_html: str) -> tuple[list[str], list[str]]:
    scripts = [
        s for s in SCRIPT_SRC_RE.findall(index_html)
        if not re.match(r"^(https?:|//|data:)", s, re.I)
    ]
    styles = [
        s for s in STYLESHEET_HREF_RE.findall(index_html)
        if not re.match(r"^(https?:|//|data:)", s, re.I)
    ]
    return scripts, styles


def check_files_exist(root: Path, paths: list[str], errors: list[str]) -> None:
    for rel in paths:
        if not (root / rel).is_file():
            hint = " (Audio-Samples liegen im privaten Repo: scripts/samples.sh pull)" if rel.startswith("samples/") else ""
            errors.append(f"Datei aus index.html fehlt: {rel}{hint}")


SYNTAX_CHECK_SCRIPT = r"""
// Kompiliert jede Datei einzeln als klassisches Skript (wie der Browser sie lädt) – ein Node-Prozess statt einem pro Datei
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const root = process.argv[1];
const files = JSON.parse(process.argv[2]);
const failures = [];
for (const rel of files) {
  try {
    new vm.Script(fs.readFileSync(path.join(root, rel), "utf8"), { filename: rel });
  } catch (err) {
    const where = (String(err.stack || "").split("\n").find(l => l.includes(rel)) || rel).trim();
    failures.push({ rel, message: `${where}\n${err.name}: ${err.message}` });
  }
}
process.stdout.write(JSON.stringify(failures));
"""


def check_js_syntax(root: Path, node_bin: str, scripts: list[str], errors: list[str]) -> int:
    checked_files: list[str] = []
    for rel in scripts:
        if rel in SKIP_SYNTAX_EXACT or rel.startswith(SKIP_SYNTAX_PREFIXES):
            continue
        if (root / rel).is_file():
            checked_files.append(rel)

    # Ko-lokalisierte i18n-Quelldateien ebenfalls syntaktisch prüfen (Source of Truth für build-i18n.py)
    extra_files: list[str] = []
    i18n_src_dir = root / "i18n"
    if i18n_src_dir.is_dir():
        for src_file in sorted(i18n_src_dir.glob("*.js")):
            rel = src_file.relative_to(root).as_posix()
            if rel not in checked_files:
                extra_files.append(rel)

    res = subprocess.run(
        [node_bin, "-e", SYNTAX_CHECK_SCRIPT, str(root), json.dumps(checked_files + extra_files)],
        capture_output=True,
        text=True,
    )
    try:
        failures = json.loads(res.stdout or "[]")
    except json.JSONDecodeError:
        failures = [{"rel": "(Syntax-Prüfung)", "message": (res.stderr or res.stdout or "").strip()}]
    if res.returncode != 0 and not failures:
        failures = [{"rel": "(Syntax-Prüfung)", "message": (res.stderr or "").strip()}]
    for f in failures:
        errors.append(f"JS-Syntaxfehler in {f['rel']}:\n{f['message']}")

    # Prüfe zusätzlich auf globale const/let/class-Kollisionen und sequenzielle Lade-Reihenfolge (TDZ/Hoisting)
    if checked_files and not errors:
        collision_script = r"""
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const root = process.argv[1];
const files = JSON.parse(process.argv[2]);
const parts = files.map(f => `\n// === ${f} ===\n` + fs.readFileSync(path.join(root, f), "utf8"));
new vm.Script(parts.join("\n;\n"), { filename: "combined-global-scope.js" });

// Sequenzielle Top-Level-Ausführung in exakter index.html-Reihenfolge (ohne Tone/audio.js)
const stubEl = () => ({
  classList: { add(){}, remove(){}, toggle(){}, contains(){ return false; } },
  style: { setProperty(){}, removeProperty(){} },
  setAttribute(){}, removeAttribute(){}, getAttribute(){ return null; },
  addEventListener(){}, querySelector: () => null, querySelectorAll: () => [],
  appendChild(){}, innerHTML: "", textContent: "", dataset: {}
});
const sandbox = {
  console, Math, Date, JSON, Object, Array, Map, Set, Number, String, Boolean, RegExp, Error, Promise,
  parseInt, parseFloat, isNaN, isFinite, encodeURIComponent, decodeURIComponent,
  setTimeout: () => 0, clearTimeout(){}, setInterval: () => 0, clearInterval(){},
  requestAnimationFrame: () => 0, cancelAnimationFrame(){},
  Float32Array, Uint32Array, Uint8Array,
  window: { addEventListener(){}, matchMedia: () => ({ matches: false, addEventListener(){} }), history: { pushState(){}, replaceState(){} }, location: { hash: "", search: "", href: "http://localhost/" }, innerWidth: 390, innerHeight: 844 },
  document: { documentElement: stubEl(), body: stubEl(), head: stubEl(), addEventListener(){}, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], createElement: () => stubEl() },
  localStorage: { getItem: () => null, setItem(){}, removeItem(){} },
  navigator: { language: "de-DE", languages: ["de-DE"], userAgent: "check-project" },
  performance: { now: () => 0 }
};
sandbox.globalThis = sandbox;
sandbox.self = sandbox;
vm.createContext(sandbox);
for (const rel of files) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), "utf8"), sandbox, { filename: rel });
}
"""
        res = subprocess.run(
            [node_bin, "-e", collision_script, str(root), json.dumps(checked_files)],
            capture_output=True,
            text=True,
        )
        if res.returncode != 0:
            msg = (res.stderr or res.stdout or "").strip()
            errors.append(f"Globale Scope-Kollision oder Lade-Reihenfolge-Fehler:\n{msg}")

    return len(checked_files)


def check_undefined_identifiers(root: Path, scripts: list[str], errors: list[str], index_html: Optional[str] = None) -> None:
    """Aufrufe & typeof-Guards auf Namen, die im gemeinsamen Scope nirgends deklariert sind (scripts/check_identifiers.py)."""
    import check_identifiers  # noqa: E402 (liegt neben diesem Skript)

    raw_sources: dict[str, str] = {}
    for issue in check_identifiers.find_issues(root, scripts, raw_sources=raw_sources):
        errors.append(f"Undefinierter Name: {issue}")
    html = index_html if index_html is not None else (root / "index.html").read_text(encoding="utf-8")
    for issue in check_identifiers.find_dead_dom_ids(root, scripts, html, raw_sources=raw_sources):
        errors.append(f"Tote DOM-ID: {issue}")
    for issue in check_identifiers.find_unused_globals(root, scripts, html, raw_sources=raw_sources):
        errors.append(f"Ungenutzter Name: {issue}")


def check_i18n_and_knowledge(
    root: Path,
    node_bin: str,
    index_html: str,
    i18n_knowledge_scripts: list[str],
    app_scripts: list[str],
    errors: list[str],
    warnings: list[str],
    allow_missing_i18n: bool = False,
) -> dict:
    static_keys = sorted(set(DATA_I18N_ATTR_RE.findall(index_html)))

    node_script = r"""
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = process.argv[1];
const staticKeys = JSON.parse(process.argv[2]);
const loadFiles = JSON.parse(process.argv[3]);
const appScripts = JSON.parse(process.argv[4]);
const allowMissingTargetLangs = process.argv[5] === "1";
const pushLangIssue = (lang, msg) => {
  if (allowMissingTargetLangs && lang !== "de" && lang !== "en") report.warnings.push(msg);
  else report.errors.push(msg);
};

const sandbox = {
  console,
  window: {},
  document: {
    documentElement: { setAttribute() {}, removeAttribute() {}, getAttribute() { return "de"; } },
    querySelectorAll: () => [],
    getElementById: () => null
  },
  localStorage: { getItem: () => null, setItem() {} },
  navigator: { language: "de-DE", languages: ["de-DE"] },
  state: { settings: { language: "de" }, profile: {} }
};
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

for (const rel of loadFiles) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), "utf8"), sandbox, { filename: rel });
}

const deQuotes = vm.runInContext("typeof LAUSCHEBAER_QUOTES !== 'undefined' ? LAUSCHEBAER_QUOTES : []", sandbox);
if (!Array.isArray(deQuotes) || deQuotes.length === 0) {
  throw new Error("LAUSCHEBAER_QUOTES ist leer oder fehlt");
}

const report = {
  errors: [],
  warnings: [],
  stats: {
    staticKeys: staticKeys.length,
    quotesCount: deQuotes.length,
    knowledgeArticles: 0
  }
};

const langs = ["fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"];
const I18N_STATIC = vm.runInContext("I18N_STATIC", sandbox);
const I18N_STATIC_BY_LANG = vm.runInContext("I18N_STATIC_BY_LANG", sandbox);
const LOCALIZED_TABLES_BY_LANG = vm.runInContext("LOCALIZED_TABLES_BY_LANG", sandbox);
const TRANSLATIONS_BY_LANG = vm.runInContext("TRANSLATIONS_BY_LANG", sandbox);

// Meilenstein-Texte: DE/EN-first wie bei den übrigen Sprachpaketen.
const achievementCopy = vm.runInContext("ACHIEVEMENTS_I18N", sandbox);
for (const lang of ["de", "en", ...langs]) {
  const missing = Object.entries(achievementCopy).flatMap(([id, entry]) =>
    ["title", "desc"].filter(field => !entry[field]?.[lang]).map(field => id + "." + field));
  if (missing.length) {
    pushLangIssue(lang, `Fehlende Meilenstein-Texte in ${lang} (${missing.length}): ${missing.join(", ")}`);
  }
}

// 1. Check index.html data-i18n keys across all 21 languages
const missingStaticByLang = { de: [], en: [], fr: [], es: [], it: [], nl: [], da: [], no: [], pl: [], tr: [], uk: [], ur: [], ar: [], sv: [], el: [], fi: [], pt: [], ja: [], cs: [], ko: [], hu: [] };
for (const key of staticKeys) {
  const base = I18N_STATIC[key];
  if (!base || typeof base.de !== "string") missingStaticByLang.de.push(key);
  if (!base || typeof base.en !== "string") missingStaticByLang.en.push(key);
  for (const lang of langs) {
    const ext = I18N_STATIC_BY_LANG[lang];
    const hasExt = ext && typeof ext[key] === "string";
    const hasBase = base && typeof base[lang] === "string";
    if (!hasExt && !hasBase) missingStaticByLang[lang].push(key);
  }
}
for (const [lang, list] of Object.entries(missingStaticByLang)) {
  if (list.length > 0) {
    pushLangIssue(lang, `Fehlende data-i18n Keys in ${lang} (${list.length}): ${list.slice(0, 8).join(", ")}${list.length > 8 ? " …" : ""}`);
  }
}

// 2. Eine fehlende Übersetzung darf die folgenden Gedanken nicht verschieben.
for (const lang of ["de", "en", ...langs]) {
  const q = lang === "de" ? deQuotes : LOCALIZED_TABLES_BY_LANG[lang]?.quotes;
  if (!Array.isArray(q)) {
    pushLangIssue(lang, `Fehlende quotes-Tabelle in ${lang}`);
  } else if (q.length !== deQuotes.length) {
    pushLangIssue(lang, `LAUSCHEBAER_QUOTES Länge abweichend in ${lang}: ${q.length} statt ${deQuotes.length} (de)`);
  } else {
    const missing = q.filter(item => !item?.cat?.trim() || !item?.text?.trim()).length;
    if (missing) pushLangIssue(lang, `Fehlende Startseiten-Gedanken in ${lang}: ${missing}`);
  }
}

// 3. Check ALL i18n tables parity against en
const enTables = LOCALIZED_TABLES_BY_LANG.en || {};
const tablesToCheck = Object.keys(enTables).filter(k => k !== "quotes");
for (const tbl of tablesToCheck) {
  const refObj = enTables[tbl];
  if (!refObj || typeof refObj !== "object") continue;
  const refKeys = Object.keys(refObj);
  for (const lang of langs) {
    const targetObj = LOCALIZED_TABLES_BY_LANG[lang]?.[tbl];
    if (!targetObj || typeof targetObj !== "object") {
      pushLangIssue(lang, `Fehlende i18n-Tabelle "${tbl}" in ${lang}`);
      continue;
    }
    const missing = refKeys.filter(k => !Object.prototype.hasOwnProperty.call(targetObj, k));
    if (missing.length > 0) {
      pushLangIssue(lang, `Tabelle "${tbl}" in ${lang} fehlen Keys (${missing.length}): ${missing.slice(0, 6).join(", ")}`);
    }
  }
}

// 4. Alle Pakete registrieren dieselbe Datenstruktur, ohne Laufzeit-Fallback.
const knowledge = vm.runInContext("LOCALIZED_KNOWLEDGE_BY_LANG", sandbox);
const base = knowledge.de?.data;
if (!base?.knowledgeArticles?.length || !base?.categoryHelpGuides || !base?.chordsEncyclopedia?.length) {
  throw Error("Deutsche Wissensdaten fehlen");
}
report.stats.knowledgeArticles = base.knowledgeArticles.length;
const knowledgeIds = list => Array.isArray(list) && list.every(item => item?.id)
  ? list.map(item => item.id) : Object.keys(list);
for (const lang of ["en", ...langs]) {
  const localized = knowledge[lang]?.data;
  for (const [key, value] of Object.entries(base)) {
    const target = localized?.[key];
    if (!target || Array.isArray(value) !== Array.isArray(target)) {
      pushLangIssue(lang, `Fehlende Wissensdaten: ${key} (${lang})`);
      continue;
    }
    const found = new Set(knowledgeIds(target));
    const missing = knowledgeIds(value).filter(id => !found.has(id));
    if (missing.length) {
      pushLangIssue(lang, `${key} in ${lang} unvollständig (${missing.length}): ${missing.slice(0, 6).join(", ")}`);
    }
  }
}

// 5. Scan tr("de", "en") / tf("de", "en", ...) calls in app scripts without inline 19-lang map
function extractCallSkeleton(src, openParenIdx) {
  let out = "";
  let depth = 0;
  let quote = null;
  let escaped = false;
  let inLineComment = false;
  let inBlockComment = false;

  for (let i = openParenIdx; i < src.length; i++) {
    const ch = src[i];
    const next = src[i + 1] || "";

    if (inLineComment) {
      if (ch === "\n") inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      if (ch === "*" && next === "/") {
        inBlockComment = false;
        i++;
      }
      continue;
    }
    if (quote) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }

    if (ch === "/" && next === "/") {
      inLineComment = true;
      i++;
      continue;
    }
    if (ch === "/" && next === "*") {
      inBlockComment = true;
      i++;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      out += " ";
      continue;
    }

    out += ch;
    if (ch === "(") {
      depth++;
    } else if (ch === ")") {
      depth--;
      if (depth === 0) break;
    }
  }
  return out;
}

const trCallRe = /\b(?:tr|tf)\(\s*"([^"\\\n]+)"\s*,\s*"([^"\\\n]+)"\s*(\)|,)/g;
const missingTrByLang = { fr: new Set(), es: new Set(), it: new Set(), nl: new Set(), da: new Set(), no: new Set(), pl: new Set(), tr: new Set(), uk: new Set(), ur: new Set(), ar: new Set(), sv: new Set(), el: new Set(), fi: new Set(), pt: new Set(), ja: new Set(), cs: new Set(), ko: new Set(), hu: new Set() };
for (const rel of appScripts) {
  const src = fs.readFileSync(path.join(root, rel), "utf8");
  let m;
  while ((m = trCallRe.exec(src)) !== null) {
    const deStr = m[1];
    const enStr = m[2];
    const tail = m[3];
    let hasInlineMap = false;
    if (tail !== ")") {
      const openParenIdx = src.indexOf("(", m.index);
      const callSkeleton = openParenIdx >= 0 ? extractCallSkeleton(src, openParenIdx) : "";
      hasInlineMap = langs.every(lang => new RegExp(`\\b${lang}\\s*:`).test(callSkeleton));
    }
    if (hasInlineMap) continue;
    for (const lang of langs) {
      const dict = TRANSLATIONS_BY_LANG[lang] || {};
      if (!Object.prototype.hasOwnProperty.call(dict, deStr) && !Object.prototype.hasOwnProperty.call(dict, enStr)) {
        missingTrByLang[lang].add(deStr);
      }
    }
  }
}
for (const lang of langs) {
  const missing = [...missingTrByLang[lang]];
  if (missing.length > 0) {
    report.warnings.push(`tr()/tf()-Strings ohne Eintrag in TR_${lang.toUpperCase()} (${missing.length}): ${missing.slice(0, 4).map(s => JSON.stringify(s)).join(", ")}${missing.length > 4 ? " …" : ""}`);
  }
}

// Texte, die ein Sprachpaket kennt und die App nutzt, müssen in allen Paketen stehen. Fängt Schlüssel,
// die erst zur Laufzeit an tr() gehen (z. B. titleDe/titleEn) und sonst still auf Englisch zurückfallen.
const appSource = appScripts.map(rel => fs.readFileSync(path.join(root, rel), "utf8")).join("\n");
const phraseKeys = new Set(langs.flatMap(lang => Object.keys(TRANSLATIONS_BY_LANG[lang] || {})));
// O(1)-Schnelltreffer über alle doppelten String-Literale; nur der kleine Rest prüft per includes() (z. B. in Template-HTML).
const doubleQuotedLiterals = new Set();
const litRe = /"(?:[^"\\\n]|\\.)*"/g;
let litMatch;
while ((litMatch = litRe.exec(appSource)) !== null) doubleQuotedLiterals.add(litMatch[0]);
const usedPhraseKeys = [...phraseKeys].filter(key => {
  const quoted = JSON.stringify(key);
  return doubleQuotedLiterals.has(quoted) || appSource.includes(quoted);
});
for (const lang of langs) {
  const dict = TRANSLATIONS_BY_LANG[lang] || {};
  const missing = usedPhraseKeys.filter(key => !Object.prototype.hasOwnProperty.call(dict, key));
  if (missing.length > 0) {
    pushLangIssue(lang, `Genutzte Texte ohne ${lang}-Übersetzung (${missing.length}): ${missing.slice(0, 4).map(s => JSON.stringify(s)).join(", ")}${missing.length > 4 ? " …" : ""}`);
  }
}

process.stdout.write(JSON.stringify(report));
"""

    res = subprocess.run(
        [
            node_bin,
            "-e",
            node_script,
            str(root),
            json.dumps(static_keys),
            json.dumps(i18n_knowledge_scripts),
            json.dumps(app_scripts),
            "1" if allow_missing_i18n else "0",
        ],
        capture_output=True,
        text=True,
    )
    if res.returncode != 0:
        errors.append(f"i18n/Knowledge-Prüfung abgebrochen:\n{(res.stderr or res.stdout).strip()}")
        return {}
    data = json.loads(res.stdout)
    errors.extend(data.get("errors", []))
    warnings.extend(data.get("warnings", []))
    return data.get("stats", {})


def check_i18n_bundles(root: Path, errors: list[str]) -> None:
    res = subprocess.run(
        [sys.executable, str(root / "scripts" / "build-i18n.py"), "--check"],
        capture_output=True,
        text=True,
    )
    if res.returncode != 0:
        msg = (res.stdout or res.stderr).strip()
        errors.append(f"i18n-Sprachpakete veraltet (build-i18n.py --check):\n{msg}")


def check_knowledge_bundles(root: Path, errors: list[str], warnings: list[str], dev: bool) -> None:
    cmd = [sys.executable, str(root / "scripts/build-knowledge.py"), "--check"]
    if dev:
        cmd.append("--dev")
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode:
        errors.append("Wissenspakete (build-knowledge.py --check):\n" + (res.stdout + res.stderr).strip())
    elif res.stderr.strip():
        warnings.append(res.stderr.strip().removeprefix("⚠ "))


def check_mobile_bundle(root: Path, errors: list[str]) -> None:
    res = subprocess.run(
        [sys.executable, str(root / "scripts" / "build-mobile-bundle.py"), "--check"],
        capture_output=True,
        text=True,
    )
    if res.returncode != 0:
        msg = (res.stderr or res.stdout or "").strip()
        errors.append(f"Mobile-Bundle veraltet (build-mobile-bundle.py --check):\n{msg}")


def check_pwa(root: Path, node_bin: str, errors: list[str]) -> None:
    manifest_path = root / "manifest.webmanifest"
    if not manifest_path.is_file():
        errors.append("PWA-Manifest fehlt: manifest.webmanifest")
    else:
        try:
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
            for icon in manifest.get("icons", []):
                src = icon.get("src", "")
                if src and not (root / src).is_file():
                    errors.append(f"Icon aus manifest.webmanifest fehlt: {src}")
        except json.JSONDecodeError as exc:
            errors.append(f"Ungültiges JSON in manifest.webmanifest: {exc}")

    sw_path = root / "sw.js"
    if not sw_path.is_file():
        errors.append("Service Worker fehlt: sw.js (erzeugen mit: python3 scripts/build-sw.py)")
        return

    syn = subprocess.run([node_bin, "--check", str(sw_path)], capture_output=True, text=True)
    if syn.returncode != 0:
        errors.append(f"JS-Syntaxfehler in sw.js:\n{(syn.stderr or syn.stdout or '').strip()}")
        return

    res = subprocess.run(
        [sys.executable, str(root / "scripts" / "build-sw.py"), "--check"],
        capture_output=True,
        text=True,
    )
    if res.returncode != 0:
        msg = (res.stderr or res.stdout or "").strip()
        errors.append(f"Service Worker veraltet (build-sw.py --check):\n{msg}")


def check_legal_pages(root: Path, errors: list[str]) -> None:
    url_re = re.compile(r'url\(\s*["\']?([^"\')]+)["\']?\s*\)')
    for page in ("imprint.html", "privacy.html", "terms.html", "licenses.html"):
        p = root / page
        if not p.is_file():
            errors.append(f"Öffentliche Rechtstext-Seite fehlt: {page}")
            continue
        html = p.read_text(encoding="utf-8")
        refs = (
            SCRIPT_SRC_RE.findall(html)
            + STYLESHEET_HREF_RE.findall(html)
            + url_re.findall(html)
        )
        for ref in refs:
            clean = ref.strip().split("?")[0].split("#")[0]
            if not clean or re.match(r"^(https?:|//|data:)", clean, re.I):
                continue
            if not (root / clean).is_file():
                errors.append(f"In {page} referenzierte Datei fehlt: {clean}")


TEST_SUMMARY_RE = re.compile(r"✓\s+(\d+)\s+Logik-Tests bestanden")


def check_logic_tests(root: Path, node_bin: str, errors: list[str], tier: str = "standard", suites: "Optional[str]" = None,
                      label: str = "Logik-Tests") -> int:
    """Startet scripts/run-tests.js (Tier/Suiten wie angegeben) und liefert die Zahl bestandener Tests."""
    test_script = root / "scripts" / "run-tests.js"
    if not test_script.is_file():
        errors.append("scripts/run-tests.js fehlt")
        return 0
    cmd = [node_bin, str(test_script), f"--tier={tier}", "--quiet"]
    if suites:
        cmd.append(f"--suite={suites}")
    res = subprocess.run(cmd, capture_output=True, text=True)
    out = (res.stdout or "") + (res.stderr or "")
    if res.returncode != 0:
        errors.append(f"{label} fehlgeschlagen ({' '.join(cmd[1:]).replace(str(root) + os.sep, '')}):\n{out.strip()}")
        return 0
    m = TEST_SUMMARY_RE.search(res.stdout or "")
    if not m:
        # Ohne Abschlusszeile ist unklar, ob überhaupt Tests liefen (z. B. Runner vorzeitig beendet)
        errors.append(f"{label}: keine Abschlusszeile „✓ N Logik-Tests bestanden“ gefunden:\n{out.strip()[-2000:]}")
        return 0
    return int(m.group(1))


CONTRAST_BASELINE_REL = "scripts/css-contrast-baseline.json"


def check_css_contrast(root: Path, errors: list[str]) -> "Optional[dict]":
    """WCAG-Kontrast aller Themes (scripts/check-css-contrast.py) – nur Verstöße, die nicht in der Baseline stehen, sind Fehler."""
    script = root / "scripts" / "check-css-contrast.py"
    baseline = root / CONTRAST_BASELINE_REL
    if not script.is_file() or not baseline.is_file():
        errors.append(f"Kontrastprüfung: scripts/check-css-contrast.py oder {CONTRAST_BASELINE_REL} fehlt")
        return None
    res = subprocess.run([sys.executable, str(script), "--json", "--report", "--baseline", str(baseline)],
                         capture_output=True, text=True, cwd=root)
    try:
        data = json.loads(res.stdout)
    except ValueError:
        errors.append(f"Kontrastprüfung lieferte kein JSON:\n{((res.stdout or '') + (res.stderr or '')).strip()[-2000:]}")
        return None
    info = data.get("baseline") or {}
    stale = data.get("stale_exceptions") or []
    if stale:
        errors.append("WCAG-Kontrast: veraltete Ausnahmen in scripts/check-css-contrast.py entfernen: " + "; ".join(stale))
    new_rows = [r for r in data.get("failures", []) if not r.get("baseline") and r.get("category") in
                ("token-core", "token-pair", "token-ui", "rule", "status-misuse", "focus",
                  "opacity", "placeholder", "composite", "focus-lost")]
    if new_rows:
        grouped: dict = {}
        for r in new_rows:
            key = (r["category"], r["where"], r["what"])
            g = grouped.setdefault(key, {"variants": [], "worst": r})
            g["variants"].append(r["variant"])
            if r.get("ratio") is not None and (g["worst"].get("ratio") is None or r["ratio"] < g["worst"]["ratio"]):
                g["worst"] = r
        lines = []
        for (cat, where, what), g in list(grouped.items())[:15]:
            w = g["worst"]
            ratio = f"{w['ratio']:.2f}:1 < {w['target']}" if w.get("ratio") is not None else (w.get("note") or "")
            lines.append(f"    [{cat}] {where} {what[:90]} – {ratio} ({w.get('fg')} auf {w.get('bg')}, {len(g['variants'])} Varianten)")
        if len(grouped) > 15:
            lines.append(f"    … {len(grouped) - 15} weitere (python3 scripts/check-css-contrast.py --by rule --baseline {CONTRAST_BASELINE_REL})")
        errors.append(
            f"WCAG-Kontrast: {len(grouped)} neue Regeln/Paare mit Verstößen ({len(new_rows)} Theme-Varianten, nicht in {CONTRAST_BASELINE_REL}) – Farben korrigieren; "
            "nur bewusst hingenommene per --write-baseline übernehmen:\n" + "\n".join(lines))
    return info


def check_glossary(root: Path, errors: list[str], warnings: list[str], allow_missing_targets: bool = False) -> Optional[dict]:
    """Prüft i18n/glossary.json (Struktur, Vollständigkeit, Widersprüche) und gleicht die App-Texte damit ab (Hinweise)."""
    import glossary  # noqa: E402 (liegt neben diesem Skript)

    g_errors, g_warnings, stats = glossary.validate_glossary(root, allow_missing_targets=allow_missing_targets)
    errors.extend(g_errors)
    warnings.extend(g_warnings)
    if not g_errors:
        warnings.extend(f"Glossar-Abgleich: {finding}" for finding in glossary.audit_app_texts(root))
    return stats


def main() -> int:
    parser = argparse.ArgumentParser(description="Prüft Syntax, i18n/Knowledge-Parität, PWA, Tests und Bundle-Stand.")
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parent.parent)
    parser.add_argument("--no-bundle", action="store_true", help="Bundle-Check überspringen")
    parser.add_argument("--no-tests", action="store_true",
                        help="Logik-Tests überspringen (die statischen Wächter --suite=guards laufen trotzdem, < 1 s)")
    parser.add_argument("--tier", choices=("fast", "standard", "deep"), default="standard",
                        help="Test-Tier für run-tests.js (Standard: standard; vor Releases: deep)")
    parser.add_argument("--strict", action="store_true", help="Alle Hinweise (tr/tf & Knowledge-Lücken) als Fehler werten")
    parser.add_argument("--dev", "--allow-missing-i18n", dest="dev", action="store_true",
                        help="DE+EN-first: fehlende Einträge in den 19 Zielsprachen (fr…ar) nur als Hinweis statt Fehler werten")
    parser.add_argument("--no-contrast", action="store_true", help="WCAG-Kontrastprüfung (check-css-contrast.py) überspringen")
    args = parser.parse_args()
    if args.dev and args.strict:
        parser.error("--dev und --strict schließen sich aus.")

    root = args.root.resolve()
    node_bin = find_node()
    index_path = root / "index.html"
    if not index_path.is_file():
        sys.exit(f"Fehler: {index_path} nicht gefunden.")
    index_html = index_path.read_text(encoding="utf-8")

    errors: list[str] = []
    warnings: list[str] = []

    scripts, styles = extract_index_assets(index_html)
    check_files_exist(root, scripts + styles, errors)

    i18n_knowledge_scripts = [
        s for s in scripts
        if s == "i18n.js" or s.startswith("i18n/") or s.startswith("i18n-") or s == "knowledge.js" or s.startswith("knowledge/dist/")
    ]
    app_scripts = [s for s in scripts if s == "app.js" or s.startswith("js/")]

    def run_isolated(fn):
        local_errors: list[str] = []
        local_warnings: list[str] = []
        value = fn(local_errors, local_warnings)
        return value, local_errors, local_warnings

    # Unabhängige Prüfungen parallel ausführen; Ergebnisse danach in fester Reihenfolge einsammeln.
    max_workers = max(2, min(8, os.cpu_count() or 4))
    with ThreadPoolExecutor(max_workers=max_workers) as pool:
        fut_syntax = pool.submit(run_isolated, lambda e, _w: check_js_syntax(root, node_bin, scripts, e))
        fut_i18n_kn = pool.submit(
            run_isolated,
            lambda e, w: check_i18n_and_knowledge(
                root, node_bin, index_html, i18n_knowledge_scripts, app_scripts, e, w,
                allow_missing_i18n=args.dev,
            ),
        )
        fut_i18n_b = pool.submit(run_isolated, lambda e, _w: check_i18n_bundles(root, e))
        fut_kn_b = pool.submit(run_isolated, lambda e, w: check_knowledge_bundles(root, e, w, args.dev))
        fut_glossary = pool.submit(run_isolated, lambda e, w: check_glossary(root, e, w, allow_missing_targets=args.dev))
        fut_mobile = None if args.no_bundle else pool.submit(run_isolated, lambda e, _w: check_mobile_bundle(root, e))
        fut_pwa = pool.submit(run_isolated, lambda e, _w: check_pwa(root, node_bin, e))
        fut_legal = pool.submit(run_isolated, lambda e, _w: check_legal_pages(root, e))
        fut_contrast = None if args.no_contrast else pool.submit(run_isolated, lambda e, _w: check_css_contrast(root, e))

        js_checked, syntax_errors, _ = fut_syntax.result()
        errors.extend(syntax_errors)
        core_js_ok = not errors

        fut_undef = None
        fut_tests = None
        # Logik-Tests nur bei echten JS-Syntax-/Datei-Fehlern überspringen – nicht z. B. wegen veraltetem Bundle
        if core_js_ok:
            fut_undef = pool.submit(run_isolated, lambda e, _w: check_undefined_identifiers(root, scripts, e, index_html=index_html))
            if args.no_tests:
                # Statische Wächter (CSS-/A11y-Regeln, i18n-Platzhalter, Wissens-Verweise, Architektur-Listen) sind billig
                # und fangen genau die Fehler reiner CSS-/Text-Änderungen – deshalb auch mit --no-tests
                fut_tests = pool.submit(
                    run_isolated,
                    lambda e, _w: check_logic_tests(root, node_bin, e, tier="fast", suites="guards", label="Statische Wächter"),
                )
            else:
                fut_tests = pool.submit(
                    run_isolated,
                    lambda e, _w: check_logic_tests(root, node_bin, e, tier=args.tier),
                )

        if fut_undef is not None:
            _, sub_e, sub_w = fut_undef.result()
            errors.extend(sub_e)
            warnings.extend(sub_w)

        stats, sub_e, sub_w = fut_i18n_kn.result()
        errors.extend(sub_e)
        warnings.extend(sub_w)

        for fut in (fut_i18n_b, fut_kn_b):
            _, sub_e, sub_w = fut.result()
            errors.extend(sub_e)
            warnings.extend(sub_w)

        glossary_stats, sub_e, sub_w = fut_glossary.result()
        errors.extend(sub_e)
        warnings.extend(sub_w)

        for fut in (fut_mobile, fut_pwa, fut_legal):
            if fut is not None:
                _, sub_e, sub_w = fut.result()
                errors.extend(sub_e)
                warnings.extend(sub_w)

        contrast_info = None
        if fut_contrast is not None:
            contrast_info, sub_e, sub_w = fut_contrast.result()
            errors.extend(sub_e)
            warnings.extend(sub_w)

        tests_passed = 0
        guards_passed = 0
        if fut_tests is not None:
            count, sub_e, sub_w = fut_tests.result()
            errors.extend(sub_e)
            warnings.extend(sub_w)
            if args.no_tests:
                guards_passed = count
            else:
                tests_passed = count

    if args.strict and warnings:
        errors.extend(warnings)
        warnings = []

    if warnings:
        print(f"⚠ {len(warnings)} Hinweise:")
        for w in warnings:
            print(f"  - {w}")
        if args.dev:
            print("ℹ Dev-Modus: fehlende Zielsprachen vorhanden – den Nutzer fragen, ob sie jetzt per `scripts/i18n-batch.py` bzw. `scripts/knowledge-batch.py` ergänzt werden sollen.")

    if contrast_info and contrast_info.get("stale"):
        # Nur Information (auch unter --strict kein Fehler): behobene Verstöße aus der Baseline streichen
        print(f"ℹ Kontrast-Baseline: {len(contrast_info['stale'])} Einträge sind behoben – neu schreiben mit "
              f"python3 scripts/check-css-contrast.py --report --write-baseline {CONTRAST_BASELINE_REL}")

    if errors:
        print(f"✗ {len(errors)} Fehler gefunden:", file=sys.stderr)
        for e in errors:
            print(f"  - {e}", file=sys.stderr)
        return 1

    if tests_passed:
        test_summary = f", {tests_passed} Logik-Tests (Tier {args.tier})"
    elif guards_passed:
        test_summary = f", {guards_passed} statische Wächter, Logik-Tests übersprungen"
    else:
        test_summary = ""
    print(
        f"✓ Projekt-Check bestanden: {js_checked} JS-Dateien, "
        f"{stats.get('staticKeys', '?')} data-i18n-Keys (21 Sprachen), "
        f"{stats.get('quotesCount', '?')} Quotes, "
        f"{stats.get('knowledgeArticles', '?')} Wissensartikel"
        + (f", Glossar ({glossary_stats['terms']} Begriffe)" if glossary_stats and glossary_stats.get("terms") else "")
        + f"{test_summary}"
        + (f", Kontrast ohne neue Verstöße ({contrast_info.get('known', 0)} bekannte in der Baseline)" if contrast_info else "")
        + (" (ohne Bundle-Check)" if args.no_bundle else ", Bundle aktuell")
        + "."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
