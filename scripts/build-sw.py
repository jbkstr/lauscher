#!/usr/bin/env python3
"""
Lauscher • Erzeugt den Service Worker (sw.js) für PWA & Offline-Nutzung.

Liest alle benötigten lokalen Dateien automatisch aus index.html, css/fonts/, css/icons/, icons/
und den Rechtstext-Seiten aus, berechnet einen Inhalts-Hash für die Cache-Version
und schreibt sw.js ins Projekt-Wurzelverzeichnis. Samples (samples/*) landen in einem
eigenen, dauerhaften Cache mit Hash pro Datei, damit Code-Updates sie nicht neu laden.

Aufruf:
    python3 scripts/build-sw.py          # sw.js neu erzeugen
    python3 scripts/build-sw.py --check  # prüfen, ob sw.js aktuell ist (Exit-Code 1 = veraltet)

Nur Python-Standardbibliothek, keine Abhängigkeiten.
"""

import argparse
import hashlib
import json
import re
import sys
from pathlib import Path

STYLESHEET_RE = re.compile(r'<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+)"[^>]*>')
SCRIPT_RE = re.compile(r'<script\b[^>]*\s(?:data-lazy-)?src="([^"]+)"[^>]*></script>')
LAZY_SCRIPT_RE = re.compile(r'<script\b[^>]*\sdata-lazy-src="([^"]+)"[^>]*></script>')
PRELOAD_FONT_RE = re.compile(r'<link\b[^>]*\brel="preload"[^>]*\bhref="([^"]+\.(?:woff2|ttf))(?:\?[^"]*)?"[^>]*>')
VERSION_NAME_RE = re.compile(r'\bname\s*:\s*"([^"]+)"')
VERSION_BUILD_RE = re.compile(r'\bbuild\s*:\s*(\d+)')

LEGAL_PAGES = ("imprint.html", "privacy.html", "terms.html", "licenses.html")


def read_version_tag(root: Path) -> str:
    version_path = root / "version.js"
    if not version_path.is_file():
        return "dev"
    text = version_path.read_text(encoding="utf-8")
    name_m = VERSION_NAME_RE.search(text)
    build_m = VERSION_BUILD_RE.search(text)
    name = name_m.group(1) if name_m else "dev"
    build = f"b{build_m.group(1)}" if build_m else "b0"
    return f"{name}-{build}"


def collect_assets(root: Path) -> list[str]:
    index_path = root / "index.html"
    if not index_path.is_file():
        sys.exit(f"Fehler: {index_path} nicht gefunden.")
    html = index_path.read_text(encoding="utf-8")

    rels: list[str] = ["index.html"]
    if (root / "manifest.webmanifest").is_file():
        rels.append("manifest.webmanifest")

    for page in LEGAL_PAGES:
        if (root / page).is_file():
            rels.append(page)

    for pattern in (STYLESHEET_RE, SCRIPT_RE):
        for match in pattern.findall(html):
            if re.match(r"^(https?:|//|data:)", match, re.I):
                continue
            if match.startswith("knowledge/") and not match.startswith("knowledge/dist/"):
                sys.exit(f"Fehler: Wissensquelle statt Sprachpaket in index.html: {match}")
            if match not in rels:
                rels.append(match)

    fonts_root = root / "css/fonts"
    if fonts_root.is_dir():
        for font_file in sorted(fonts_root.rglob("*.woff2")):
            rel = font_file.relative_to(root).as_posix()
            if rel not in rels:
                rels.append(rel)

    for icons_dir in (root / "icons", root / "css/icons"):
        if not icons_dir.is_dir():
            continue
        for icon_file in sorted(icons_dir.iterdir()):
            if icon_file.is_file() and icon_file.suffix.lower() in {".png", ".jpg", ".jpeg", ".svg", ".webp"}:
                rel = icon_file.relative_to(root).as_posix()
                if rel not in rels:
                    rels.append(rel)

    missing = [rel for rel in rels if not (root / rel).is_file()]
    if missing:
        sys.exit(f"Fehler: Dateien für Service-Worker-Cache fehlen: {', '.join(missing[:6])}")

    return rels


def split_sw_assets(root: Path, rels: list[str]) -> tuple[list[str], list[str]]:
    """Trennt Assets in Core-Precache (Install) und inhalts-versionierten Runtime-Cache (On-Demand).

    Alle per data-lazy-src markierten Dateien (Audio-Samples, HD-/Metal-Maskottchen, Lazy-Sprachen)
    sowie nicht vorgeladene Fonts (z. B. Kursiv-Schnitte) landen im Runtime-Cache, damit die
    Service-Worker-Installation auch bei schwachem Mobilfunk klein, schnell und stabil bleibt.
    """
    html = (root / "index.html").read_text(encoding="utf-8")
    lazy_scripts = {
        m for m in LAZY_SCRIPT_RE.findall(html)
        if not re.match(r"^(https?:|//|data:)", m, re.I)
    }
    preloaded_fonts = {
        m for m in PRELOAD_FONT_RE.findall(html)
        if not re.match(r"^(https?:|//|data:)", m, re.I)
    }

    core_rels: list[str] = []
    runtime_rels: list[str] = []
    for rel in rels:
        is_lazy_font = rel.startswith("css/fonts/") and rel.endswith((".woff2", ".ttf")) and rel not in preloaded_fonts
        if rel in lazy_scripts or is_lazy_font:
            runtime_rels.append(rel)
        else:
            core_rels.append(rel)
    return core_rels, runtime_rels


def compute_content_hash(root: Path, rels: list[str]) -> str:
    h = hashlib.sha256()
    for rel in rels:
        h.update(rel.encode("utf-8"))
        h.update(b"\0")
        h.update((root / rel).read_bytes())
        h.update(b"\0")
    return h.hexdigest()[:12]


def file_hash(root: Path, rel: str) -> str:
    return hashlib.sha256((root / rel).read_bytes()).hexdigest()[:12]


SW_TEMPLATE = r"""// Lauscher • Service Worker (automatisch erzeugt von scripts/build-sw.py – nicht von Hand bearbeiten)
//
// Zwei Caches:
// - App-Shell (CACHE_NAME): Core-Code, Styles, aktive Fonts, Standard-Maskottchen & Icons – beim Install precacht.
// - Runtime-Assets (RUNTIME_CACHE_NAME): Audio-Samples, HD-/Metal-Maskottchen, optionale Sprachen & Zusatz-Fonts –
//   Cache-First beim ersten Bedarf unter einem Inhalts-Hash-Schlüssel, damit Code-Updates unveränderte große Dateien
//   nicht neu herunterladen und die SW-Installation auch bei schwachem Netz stabil bleibt.
const CACHE_PREFIX = "lauscher-";
const CACHE_NAME = __CACHE_NAME__;
const RUNTIME_CACHE_NAME = "lauscher-runtime";
const PRECACHE_URLS = __PRECACHE_URLS__;
// Lazy-Asset → inhalts-versionierter Cache-Schlüssel
const RUNTIME_CACHE_KEYS = __RUNTIME_CACHE_KEYS__;

const RUNTIME_KEY_BY_HREF = new Map(
  Object.entries(RUNTIME_CACHE_KEYS).map(([url, key]) => [new URL(url, self.location).href, key])
);

async function runQueue(items, concurrency, task) {
  const queue = items.slice();
  const worker = async () => {
    while (queue.length > 0) await task(queue.shift());
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, queue.length) }, worker));
}

async function fetchForCache(url) {
  const response = await fetch(new Request(url, { cache: "reload" }));
  if (!response.ok) throw new Error(`Precache fehlgeschlagen (${response.status}): ${url}`);
  return response;
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const shell = await caches.open(CACHE_NAME);
    await runQueue(PRECACHE_URLS, 6, async (url) => {
      await shell.put(url, await fetchForCache(url));
    });
    // Version-Skew vermeiden: nur sofort aktivieren, wenn keine offenen Fenster auf einer älteren Version laufen
    const openClients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (openClients.length === 0) {
      await self.skipWaiting();
    }
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME && key !== RUNTIME_CACHE_NAME)
        .map((key) => caches.delete(key))
    );
    // Veraltete Runtime-Asset-Versionen entfernen
    const runtime = await caches.open(RUNTIME_CACHE_NAME);
    const wanted = new Set(Object.values(RUNTIME_CACHE_KEYS).map((key) => new URL(key, self.location).href));
    const entries = await runtime.keys();
    await Promise.all(entries.filter((req) => !wanted.has(req.url)).map((req) => runtime.delete(req)));
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      caches.open(CACHE_NAME).then((shell) =>
        shell.match(request, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          return shell.match("./index.html").then((indexCached) => indexCached || fetch(request));
        })
      )
    );
    return;
  }

  const runtimeKey = RUNTIME_KEY_BY_HREF.get(url.origin + url.pathname);
  if (runtimeKey) {
    event.respondWith((async () => {
      const runtime = await caches.open(RUNTIME_CACHE_NAME);
      const cached = await runtime.match(runtimeKey);
      if (cached) return cached;
      const response = await fetch(request);
      if (response && response.ok) {
        runtime.put(runtimeKey, response.clone()).catch(() => {});
      }
      return response;
    })());
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then((shell) =>
      shell.match(request, { ignoreSearch: true }).then((cached) => cached || fetch(request))
    )
  );
});
"""


def render_sw(cache_name: str, core_rels: list[str], runtime_keys: dict[str, str]) -> str:
    urls = ["./"] + [f"./{rel}" for rel in core_rels]
    return (SW_TEMPLATE
            .replace("__CACHE_NAME__", json.dumps(cache_name))
            .replace("__PRECACHE_URLS__", json.dumps(urls, indent=2, ensure_ascii=False))
            .replace("__RUNTIME_CACHE_KEYS__", json.dumps(runtime_keys, indent=2, ensure_ascii=False)))


def main() -> int:
    parser = argparse.ArgumentParser(description="Erzeugt sw.js für PWA & Offline-Betrieb.")
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parent.parent,
                        help="Projektordner (Standard: Elternordner von scripts/)")
    parser.add_argument("--check", action="store_true",
                        help="Nichts schreiben, nur prüfen, ob sw.js aktuell ist")
    args = parser.parse_args()

    root = args.root.resolve()
    out = root / "sw.js"
    rels = collect_assets(root)
    core_rels, runtime_rels = split_sw_assets(root, rels)
    runtime_keys = {f"./{rel}": f"./{rel}?h={file_hash(root, rel)}" for rel in runtime_rels}
    version_tag = read_version_tag(root)
    digest = compute_content_hash(root, core_rels)
    cache_name = f"lauscher-{version_tag}-{digest}"
    result = render_sw(cache_name, core_rels, runtime_keys)

    if args.check:
        current = out.read_text(encoding="utf-8") if out.is_file() else None
        if current == result:
            print(f"✓ sw.js ist aktuell ({len(core_rels) + 1} Core + {len(runtime_rels)} Runtime, {cache_name}).")
            return 0
        print("✗ sw.js ist veraltet. Neu erzeugen mit: python3 scripts/build-sw.py")
        return 1

    out.write_text(result, encoding="utf-8")
    print(f"✓ sw.js erzeugt ({len(core_rels) + 1} Core + {len(runtime_rels)} Runtime, {cache_name}).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
