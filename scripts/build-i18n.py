#!/usr/bin/env python3
"""
Lauscher • Erzeugt kompakte Pro-Sprache-Bundles (i18n/dist/lang-*.js) aus den ko-lokalisierten Quellen (i18n/*.js).

Die ko-lokalisierten Dateien unter i18n/*.js bleiben die einzige bearbeitete Quelle (Source of Truth).
Dieses Skript teilt sie nach Sprache auf, sodass im Web beim Start nur noch DE + EN (bzw. die aktive Sprache)
geladen werden müssen und die übrigen Sprachen erst bei Bedarf nachladen.

Aufruf:
    python3 scripts/build-i18n.py          # i18n/dist/lang-*.js neu erzeugen
    python3 scripts/build-i18n.py --check  # prüfen, ob alle Bundles aktuell sind (Exit-Code 1 = veraltet)

Nur Python-Standardbibliothek + lokales Node.js, keine Abhängigkeiten.
"""

import argparse
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

LANGUAGES = ("de", "en", "fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu")
PREFERRED_SOURCE_ORDER = (
    "static.js",
    "quotes.js",
    "tables.js",
    "phrases-core.js",
    "phrases-exercises.js",
    "phrases-tools.js",
    "phrases-sing.js",
    "phrases-midi.js",
    "notation-terms.js",
    "achievements.js",
)


def find_node() -> str:
    for candidate in (shutil.which("node"), "/usr/local/bin/node", "/opt/homebrew/bin/node"):
        if candidate and Path(candidate).is_file():
            return candidate
    sys.exit("Fehler: 'node' wurde nicht gefunden.")


def list_source_files(root: Path) -> list[str]:
    i18n_dir = root / "i18n"
    if not i18n_dir.is_dir():
        sys.exit(f"Fehler: {i18n_dir} nicht gefunden.")
    found = {p.name for p in i18n_dir.glob("*.js") if p.is_file()}
    ordered = [name for name in PREFERRED_SOURCE_ORDER if name in found]
    for name in sorted(found):
        if name not in ordered:
            ordered.append(name)
    if not ordered:
        sys.exit(f"Fehler: Keine i18n/*.js Quelldateien in {i18n_dir} gefunden.")
    return [f"i18n/{name}" for name in ordered]


def extract_packs(root: Path, node_bin: str, source_files: list[str]) -> dict[str, dict]:
    node_script = r"""
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = process.argv[1];
const langs = JSON.parse(process.argv[2]);
const sourceFiles = JSON.parse(process.argv[3]);

const packs = {};
for (const lang of langs) {
  packs[lang] = {
    staticStrings: {},
    phrases: {},
    tables: {},
    quotes: [],
    achievements: {},
    achievementTitles: {},
    achievementsUi: {},
    notationTerms: {},
    notationFlow: {},
    notationRefUi: {}
  };
}

function ensurePack(lang) {
  return Object.prototype.hasOwnProperty.call(packs, lang) ? packs[lang] : null;
}

const sandbox = {
  Object, Array, Number, String, Boolean, Math, Date, RegExp, JSON,
  registerColocatedStatic(entries) {
    if (!entries || typeof entries !== "object") return;
    for (const [key, byLang] of Object.entries(entries)) {
      if (!byLang || typeof byLang !== "object") continue;
      for (const [lang, text] of Object.entries(byLang)) {
        const p = ensurePack(lang);
        if (p) p.staticStrings[key] = text;
      }
    }
  },
  registerColocatedQuotes(entries) {
    for (const [id, item] of Object.entries(entries)) {
      if (!item.badge) continue;
      const label = entries[item.badge];
      if (!label || label.badge) throw new Error("Unbekannte Rubrik: " + item.badge);
      for (const lang of langs) {
        // Lücken behalten ihren Platz. Im Dev-Modus greift der englische Ersatz pro Gedanke.
        const q = item[lang] && label[lang] ? { cat: label[lang], text: item[lang] } : null;
        if (lang === "de" && q) Object.assign(q, { id, badge: item.badge, modes: item.modes });
        packs[lang].quotes.push(q);
      }
    }
  },
  registerColocatedTables(tablesByName) {
    if (!tablesByName || typeof tablesByName !== "object") return;
    for (const [tableName, entries] of Object.entries(tablesByName)) {
      if (!entries || typeof entries !== "object") continue;
      for (const [entryKey, byLang] of Object.entries(entries)) {
        if (!byLang || typeof byLang !== "object") continue;
        for (const [lang, val] of Object.entries(byLang)) {
          const p = ensurePack(lang);
          if (!p) continue;
          if (!p.tables[tableName]) p.tables[tableName] = {};
          p.tables[tableName][entryKey] = val;
        }
      }
    }
  },
  registerColocatedPhrases(entries) {
    if (!entries || typeof entries !== "object") return;
    for (const [deKey, byLang] of Object.entries(entries)) {
      if (!byLang || typeof byLang !== "object") continue;
      for (const [lang, text] of Object.entries(byLang)) {
        const p = ensurePack(lang);
        if (p) p.phrases[deKey] = text;
      }
    }
  }
};
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

for (const rel of sourceFiles) {
  const code = fs.readFileSync(path.join(root, rel), "utf8");
  vm.runInContext(code, sandbox, { filename: rel });
}

function splitTwoLevel(obj, targetField, subFields) {
  if (!obj || typeof obj !== "object") return;
  for (const [id, entry] of Object.entries(obj)) {
    if (!entry || typeof entry !== "object") continue;
    for (const lang of langs) {
      const rec = {};
      let hasAny = false;
      for (const field of subFields) {
        const map = entry[field];
        if (map && typeof map === "object" && Object.prototype.hasOwnProperty.call(map, lang)) {
          rec[field] = map[lang];
          hasAny = true;
        }
      }
      if (hasAny) packs[lang][targetField][id] = rec;
    }
  }
}

function splitOneLevel(obj, targetField) {
  if (!obj || typeof obj !== "object") return;
  for (const [id, map] of Object.entries(obj)) {
    if (!map || typeof map !== "object") continue;
    for (const lang of langs) {
      if (Object.prototype.hasOwnProperty.call(map, lang)) {
        packs[lang][targetField][id] = map[lang];
      }
    }
  }
}

splitTwoLevel(vm.runInContext("typeof ACHIEVEMENTS_I18N !== 'undefined' ? ACHIEVEMENTS_I18N : null", sandbox), "achievements", ["title", "desc"]);
splitOneLevel(vm.runInContext("typeof ACHIEVEMENT_TITLES_I18N !== 'undefined' ? ACHIEVEMENT_TITLES_I18N : null", sandbox), "achievementTitles");
splitOneLevel(vm.runInContext("typeof ACHIEVEMENTS_UI_I18N !== 'undefined' ? ACHIEVEMENTS_UI_I18N : null", sandbox), "achievementsUi");
splitTwoLevel(vm.runInContext("typeof NOTATION_TERMS_I18N !== 'undefined' ? NOTATION_TERMS_I18N : null", sandbox), "notationTerms", ["term", "short", "desc", "tip"]);
splitTwoLevel(vm.runInContext("typeof NOTATION_FLOW_I18N !== 'undefined' ? NOTATION_FLOW_I18N : null", sandbox), "notationFlow", ["title", "prompt", "desc"]);
splitOneLevel(vm.runInContext("typeof NOTATION_REF_UI_I18N !== 'undefined' ? NOTATION_REF_UI_I18N : null", sandbox), "notationRefUi");

// Leere Abschnitte weglassen, damit die Bundles möglichst kompakt bleiben
for (const lang of langs) {
  const p = packs[lang];
  for (const key of Object.keys(p)) {
    const val = p[key];
    if (Array.isArray(val) ? val.length === 0 : Object.keys(val).length === 0) {
      delete p[key];
    }
  }
}

process.stdout.write(JSON.stringify(packs));
"""
    res = subprocess.run(
        [node_bin, "-e", node_script, str(root), json.dumps(LANGUAGES), json.dumps(source_files)],
        capture_output=True,
        text=True,
    )
    if res.returncode != 0:
        sys.exit(f"Fehler beim Extrahieren der i18n-Quellen:\n{(res.stderr or res.stdout).strip()}")
    return json.loads(res.stdout)


def render_bundle(lang: str, pack: dict) -> str:
    payload = json.dumps(pack, ensure_ascii=False, separators=(",", ":"))
    # Schutz für Inline-Einbettung in lauscher-mobile.html
    payload = re.sub(r"</script", r"<\\/script", payload, flags=re.I)
    return (
        f"// Lauscher • Kompiliertes Sprachpaket ({lang}) – automatisch erzeugt von scripts/build-i18n.py\n"
        f"// Nicht von Hand bearbeiten! Quelle: i18n/*.js\n"
        f'registerCompiledLanguagePack("{lang}",{payload});\n'
    )


def main() -> int:
    parser = argparse.ArgumentParser(description="Erzeugt Pro-Sprache-Bundles unter i18n/dist/lang-*.js.")
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parent.parent,
                        help="Projektordner (Standard: Elternordner von scripts/)")
    parser.add_argument("--check", action="store_true",
                        help="Nichts schreiben, nur prüfen, ob i18n/dist/lang-*.js aktuell sind")
    args = parser.parse_args()

    root = args.root.resolve()
    node_bin = find_node()
    source_files = list_source_files(root)
    packs = extract_packs(root, node_bin, source_files)
    dist_dir = root / "i18n" / "dist"

    expected_files: dict[Path, str] = {}
    for lang in LANGUAGES:
        expected_files[dist_dir / f"lang-{lang}.js"] = render_bundle(lang, packs.get(lang, {}))

    if args.check:
        stale: list[str] = []
        for path, content in expected_files.items():
            current = path.read_text(encoding="utf-8") if path.is_file() else None
            if current != content:
                stale.append(path.relative_to(root).as_posix())
        if stale:
            print(f"✗ i18n-Bundles veraltet oder fehlen ({len(stale)}): {', '.join(stale[:5])}")
            print("  Neu erzeugen mit: python3 scripts/build-i18n.py")
            return 1
        total_kb = sum(len(c.encode("utf-8")) for c in expected_files.values()) / 1024.0
        print(f"✓ i18n/dist/ ist aktuell ({len(expected_files)} Sprachen, {total_kb:.0f} KB gesamt).")
        return 0

    dist_dir.mkdir(parents=True, exist_ok=True)
    for path, content in expected_files.items():
        path.write_text(content, encoding="utf-8")
    sizes = [f"{lang}:{len(expected_files[dist_dir / f'lang-{lang}.js'].encode('utf-8')) // 1024}KB" for lang in LANGUAGES]
    print(f"✓ i18n/dist/ erzeugt ({len(expected_files)} Sprachen: {', '.join(sizes)}).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
