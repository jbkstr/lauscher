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
# Kleine Maskottchen-Posen & EN-Fallback: laden erst nach dem Start, gehören offline aber zur App-Hülle
PRECACHED_LAZY_SCRIPTS = {"samples/mascot-start-bundle.js", "samples/mascot-bundle.js", "i18n/dist/lang-en.js"}
# Kern-Schriftschnitte, die im <head> nicht mehr alle vorgeladen werden, offline aber sofort bereitliegen sollen
PRECACHED_FONTS = {
    "css/fonts/LauscherSans/LauscherSans-Medium.woff2",
    "css/fonts/LauscherSans/LauscherSans-SemiBold.woff2",
}
# Übungs-Skripte (js/lazy-modules.js): ebenso, sie laden bei jedem Start gleich nach der Startseite
LAZY_GROUP_SCRIPT_RE = re.compile(r'<script\b[^>]*\sdata-lazy-group="[^"]+"[^>]*\sdata-lazy-src="([^"]+)"[^>]*></script>')
LAZY_SCRIPT_RE = re.compile(r'<script\b[^>]*\sdata-lazy-src="([^"]+)"[^>]*></script>')
PRELOAD_FONT_RE = re.compile(r'<link\b[^>]*\brel="preload"[^>]*\bhref="([^"]+\.(?:woff2|ttf))(?:\?[^"]*)?"[^>]*>')
VERSION_NAME_RE = re.compile(r'\bname\s*:\s*"([^"]+)"')
VERSION_BUILD_RE = re.compile(r'\bbuild\s*:\s*(\d+)')

LEGAL_PAGES = ("imprint.html", "privacy.html", "terms.html", "licenses.html")

# Downloadseite für Android: wird veröffentlicht, aber nie zwischengespeichert. Version und Prüfsumme der APK sind so immer
# aktuell, und ohne Netz gäbe es dort ohnehin nichts zu laden. /android leitet .github/cloudflare/_redirects auf die Datei.
ANDROID_PAGE = "android.html"
ANDROID_PAGE_DIR = "android-page"
# Seite für Lehrkräfte (/lehrkraefte und /teachers): ebenso
TEACHERS_PAGE = "teachers.html"
TEACHERS_PAGE_DIR = "teachers-page"
ONLINE_PAGES = (
    "./android", "./android.html", "./en/android",
    "./lehrkraefte", "./teachers", "./teachers.html", "./en/teachers",
    "./entdecken", "./discover.html", "./en/discover",
    "./en/imprint", "./en/privacy", "./en/terms", "./en/licenses",
    "./404.html", "./robots.txt", "./sitemap.xml", "./llms.txt",
    "./share-preview.jpg", "./share-preview-teachers.jpg", "./share-preview-android.jpg",
    "./share-preview-discover.jpg", "./share-preview-knowledge.jpg",
)
KNOWLEDGE_PAGES = (
    "./wissen", "./knowledge",
    "./nachschlagewerk", "./en/reference",
    "./werkzeuge", "./en/tools",
    "./ueben", "./en/practice",
    "./en/knowledge", "./fr/knowledge", "./es/knowledge", "./it/knowledge", "./nl/knowledge",
    "./da/knowledge", "./no/knowledge", "./pl/knowledge", "./cs/knowledge", "./hu/knowledge",
    "./sv/knowledge", "./tr/knowledge", "./el/knowledge", "./fi/knowledge", "./pt/knowledge",
    "./ja/knowledge", "./ko/knowledge", "./uk/knowledge", "./ur/knowledge", "./ar/knowledge",
)  # samt allen Seiten darunter (scripts/build-knowledge-pages.js, build-content-pages.js)
ANDROID_DOWNLOADS = "./android/"  # darunter liegt die APK selbst (.github/cloudflare/apk-download.js)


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


def collect_online_only_assets(root: Path) -> list[str]:
    """Dateien, die online gehen, aber nicht in die Caches des Service Workers gehören."""
    rels = []
    for page, folder, extensions in (
        (ANDROID_PAGE, ANDROID_PAGE_DIR, {".webp", ".js"}),
        (TEACHERS_PAGE, TEACHERS_PAGE_DIR, {".webp", ".svg", ".js"}),
        ("discover.html", "discover-page", {".css", ".js", ".m4a"}),
    ):
        if (root / page).is_file():
            rels.append(page)
            rels.extend(f.relative_to(root).as_posix() for f in sorted((root / folder).iterdir())
                        if f.is_file() and f.suffix.lower() in extensions)
    return rels


def collect_assets(root: Path) -> list[str]:
    """Alle Dateien, die veröffentlicht werden (Allowlist für deploy.yml)."""
    return collect_app_assets(root) + collect_online_only_assets(root)


def collect_app_assets(root: Path) -> list[str]:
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

    splash_dir = root / "samples/splash"
    if splash_dir.is_dir():
        for splash_file in sorted(splash_dir.iterdir()):
            if splash_file.is_file() and splash_file.suffix.lower() == ".webp":
                rel = splash_file.relative_to(root).as_posix()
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
    } - PRECACHED_LAZY_SCRIPTS - set(LAZY_GROUP_SCRIPT_RE.findall(html))
    preloaded_fonts = {
        m for m in PRELOAD_FONT_RE.findall(html)
        if not re.match(r"^(https?:|//|data:)", m, re.I)
    } | PRECACHED_FONTS

    core_rels: list[str] = []
    runtime_rels: list[str] = []
    for rel in rels:
        is_lazy_font = rel.startswith("css/fonts/") and rel.endswith((".woff2", ".ttf")) and rel not in preloaded_fonts
        is_lazy_splash = rel.startswith("samples/splash/metal-")
        if rel in lazy_scripts or is_lazy_font or is_lazy_splash:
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


def runtime_cache_key(root: Path, rel: str) -> str:
    # Frühere Worker konnten alten Modulcode unter dem neuen Hash ablegen.
    # Nur für diese Module den Schlüssel wechseln, damit activate die alten
    # Einträge entfernt und z. B. große Sample-Bundles erhalten bleiben.
    suffix = "&v=2" if rel.startswith("js/") else ""
    return f"./{rel}?h={file_hash(root, rel)}{suffix}"


SW_TEMPLATE = r"""// Lauscher • Service Worker (automatisch erzeugt von scripts/build-sw.py – nicht von Hand bearbeiten)
//
// Zwei hash-versionierte Caches:
// - App-Shell (PRECACHE_CACHE_NAME): Core-Code, Styles, aktive Fonts, Standard-Maskottchen & Icons – beim Install
//   nur geänderte/fehlende Hashes nachladen (Delta-Update statt Komplett-Download) und beim Activate aufräumen.
// - Runtime-Assets (RUNTIME_CACHE_NAME): Audio-Samples, HD-/Metal-Maskottchen, Wissens-/Sprachpakete, Rechtstexte
//   & Zusatz-Fonts – Cache-First beim ersten Bedarf unter Inhalts-Hash-Schlüssel.
const CACHE_PREFIX = "lauscher-";
const CACHE_NAME = __CACHE_NAME__;
const PRECACHE_CACHE_NAME = "lauscher-precache";
const RUNTIME_CACHE_NAME = "lauscher-runtime";
const PRECACHE_URLS = __PRECACHE_URLS__;
// Core-Asset → inhalts-versionierter Cache-Schlüssel (für Delta-Updates ohne Version-Skew)
const PRECACHE_KEYS = __PRECACHE_KEYS__;
// Lazy-Asset → dieselbe versionierte URL für HTTP-Abruf und Cache Storage.
// Sonst kann der HTTP-Cache eine ältere Datei für den neuen Schlüssel liefern.
const RUNTIME_CACHE_KEYS = __RUNTIME_CACHE_KEYS__;

const PRECACHE_KEY_BY_HREF = new Map(
  Object.entries(PRECACHE_KEYS).map(([url, key]) => [new URL(url, self.location).href, key])
);
if (PRECACHE_KEYS["./index.html"]) {
  PRECACHE_KEY_BY_HREF.set(new URL("./", self.location).href, PRECACHE_KEYS["./index.html"]);
}

const RUNTIME_KEY_BY_HREF = new Map(
  Object.entries(RUNTIME_CACHE_KEYS).map(([url, key]) => [new URL(url, self.location).href, key])
);

// Seiten, die immer frisch aus dem Netz kommen (Android-Download, Lehrkräfte). Ohne Netz erscheint die App.
const ONLINE_PAGE_HREFS = new Set(__ONLINE_PAGES__.map((url) => new URL(url, self.location).href));
// Wissensartikel als Seiten (/wissen/…, /knowledge/…), ebenso
const KNOWLEDGE_PAGE_HREFS = __KNOWLEDGE_PAGES__.map((url) => new URL(url, self.location).href);
// Mit Schrägstrich am Ende (/lehrkraefte/) leitet erst der Server um, deshalb auch diese Adressen dorthin lassen
const isOnlinePage = (address) => {
  const href = address.replace(/\/+$/, "");
  return ONLINE_PAGE_HREFS.has(href) || KNOWLEDGE_PAGE_HREFS.some((page) => href === page || href.startsWith(`${page}/`));
};
// Die APK lädt der Browser selbst. Sonst käme beim Antippen die App statt der Datei.
const DOWNLOADS_HREF = new URL(__DOWNLOADS__, self.location).href;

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

// Die Seite hat die Datei gerade ohne Hash geladen: In Chrome und Firefox liegt sie unter derselben Adresse noch im
// HTTP-Cache, große Klänge kommen so nicht zweimal aus dem Netz. Gilt nur, wenn der Inhalt zum Hash passt, sonst null.
async function refetchLoadedFile(rel, runtimeKey) {
  const response = await fetch(rel, { cache: "force-cache" });
  if (!response.ok) return null;
  const digest = await crypto.subtle.digest("SHA-256", await response.clone().arrayBuffer());
  const hash = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  return hash.slice(0, 12) === new URL(runtimeKey, self.location).searchParams.get("h") ? response : null;
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const precache = await caches.open(PRECACHE_CACHE_NAME);
    const entries = Object.entries(PRECACHE_KEYS);
    await runQueue(entries, 6, async ([url, versionedKey]) => {
      const existing = await precache.match(versionedKey);
      if (existing) return;
      await precache.put(versionedKey, await fetchForCache(url));
    });
    // Version-Skew vermeiden: nur sofort aktivieren, wenn keine offenen Fenster auf einer älteren Version laufen
    const openClients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (openClients.length === 0) {
      await self.skipWaiting();
    }
  })());
});

const RELOAD_ANSWER_MS = 1000;

/** Fragt ein Fenster (app.js, CAN_RELOAD). Ohne Antwort ist es eingefroren oder noch auf einer Fassung ohne diese Frage: kein Grund zu warten */
function canReloadWindow(client) {
  return new Promise((resolve) => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => resolve(true), RELOAD_ANSWER_MS);
    channel.port1.onmessage = (answer) => {
      clearTimeout(timer);
      resolve(answer.data !== false);
    };
    client.postMessage({ type: "CAN_RELOAD" }, [channel.port2]);
  });
}

async function hasVisibleWindow() {
  const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  return windows.some((client) => client.visibilityState === "visible");
}

self.addEventListener("message", (event) => {
  if (!event.data) return;
  if (event.data.type === "SKIP_WAITING") {
    // Mit onlyIfHidden (tryActivatePendingPwaUpdate, app.js) nie aktivieren, solange irgendein Fenster sichtbar ist
    event.waitUntil((async () => {
      if (event.data.onlyIfHidden) {
        if (await hasVisibleWindow()) return;
        const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
        // Alle Fenster laden neu: Steckt ein anderes mitten in Übung, Prüfung oder Bearbeitung, wartet die neue Fassung weiter
        const others = windows.filter((client) => client.id !== event.source?.id);
        if (!(await Promise.all(others.map(canReloadWindow))).every(Boolean)) return;
        if (others.length && await hasVisibleWindow()) return;
      }
      await self.skipWaiting();
    })());
    return;
  }
  if (event.data.type === "WARM_RUNTIME" && Array.isArray(event.data.urls)) {
    const urls = [...new Set(event.data.urls)].filter((rel) => typeof rel === "string" && RUNTIME_CACHE_KEYS[rel]);
    event.waitUntil((async () => {
      const runtime = await caches.open(RUNTIME_CACHE_NAME);
      for (const rel of urls) {
        const runtimeKey = RUNTIME_CACHE_KEYS[rel];
        if (await runtime.match(runtimeKey)) continue;
        try {
          const response = (event.data.loaded && await refetchLoadedFile(rel, runtimeKey)) || await fetch(runtimeKey);
          if (response && response.ok) await runtime.put(runtimeKey, response);
        } catch (_) {}
      }
    })());
  }
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== PRECACHE_CACHE_NAME && key !== RUNTIME_CACHE_NAME)
        .map((key) => caches.delete(key))
    );
    // Veraltete Precache- und Runtime-Asset-Versionen entfernen
    const pruneCache = async (cacheName, keyMap) => {
      const cache = await caches.open(cacheName);
      const wanted = new Set(Object.values(keyMap).map((key) => new URL(key, self.location).href));
      const entries = await cache.keys();
      await Promise.all(
        entries
          .filter((req) => !wanted.has(new URL(req.url, self.location).href))
          .map((req) => cache.delete(req))
      );
    };
    await Promise.all([
      pruneCache(PRECACHE_CACHE_NAME, PRECACHE_KEYS),
      pruneCache(RUNTIME_CACHE_NAME, RUNTIME_CACHE_KEYS)
    ]);
  })());
});

// Wartet beim Öffnen oder Neuladen schon eine neue Fassung, bekommt die Seite gleich diese: Der Browser löst diesen Worker sonst
// mitten im Laden ab, dann fehlen Dateien und offline bleibt die App leer. Die Zwischenseite lädt neu, sobald der neue übernommen hat.
const HANDOVER_PAGE = `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="color-scheme" content="light dark"><script>
  var go = function () { go = function () {}; location.reload(); };
  navigator.serviceWorker.addEventListener("controllerchange", function () { go(); });
  setTimeout(function () { go(); }, 600);
</script></head><body></body></html>`;
const HANDOVER_MAX_TRIES = 3; // danach lieber die bisherige Fassung als eine leere Seite
let handoverTries = 0;

async function takeHandover() {
  const waiting = self.registration?.waiting;
  if (!waiting && self.serviceWorker?.state !== "redundant") return null;
  if (handoverTries >= HANDOVER_MAX_TRIES) return null;
  if (waiting) {
    // Ein sichtbares Fenster ist die neu ladende Seite selbst. Ein verdecktes ist ein anderer Tab, der nicht mit neu laden soll.
    const windows = await self.clients.matchAll({ type: "window" });
    if (windows.length > 1 || windows.some((client) => client.visibilityState !== "visible")) return null;
    waiting.postMessage({ type: "SKIP_WAITING" });
  }
  handoverTries += 1;
  return new Response(HANDOVER_PAGE, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const hrefNoQuery = url.origin + url.pathname;
  if (hrefNoQuery.startsWith(DOWNLOADS_HREF)) return;

  if (request.mode === "navigate") {
    if (isOnlinePage(hrefNoQuery)) {
      event.respondWith(fetch(request).catch(async () => {
        const precache = await caches.open(PRECACHE_CACHE_NAME);
        return (await precache.match(PRECACHE_KEYS["./index.html"])) || Response.error();
      }));
      return;
    }
    const navKey = PRECACHE_KEY_BY_HREF.get(hrefNoQuery) || PRECACHE_KEYS["./index.html"];
    event.respondWith(
      takeHandover().catch(() => null).then((handover) => handover || caches.open(PRECACHE_CACHE_NAME).then((precache) =>
        (navKey ? precache.match(navKey) : Promise.resolve(null)).then((cached) => {
          if (cached) return cached;
          const indexKey = PRECACHE_KEYS["./index.html"];
          return (indexKey ? precache.match(indexKey) : Promise.resolve(null))
            .then((indexCached) => indexCached || fetch(request));
        })
      ))
    );
    return;
  }

  const precacheKey = PRECACHE_KEY_BY_HREF.get(hrefNoQuery);
  if (precacheKey) {
    event.respondWith(
      caches.open(PRECACHE_CACHE_NAME).then((precache) =>
        precache.match(precacheKey).then((cached) => cached || fetch(request))
      )
    );
    return;
  }

  const runtimeKey = RUNTIME_KEY_BY_HREF.get(hrefNoQuery);
  if (runtimeKey) {
    event.respondWith((async () => {
      const runtime = await caches.open(RUNTIME_CACHE_NAME);
      const cached = await runtime.match(runtimeKey);
      if (cached) return cached;
      const response = await fetch(runtimeKey);
      if (response && response.ok) {
        runtime.put(runtimeKey, response.clone()).catch(() => {});
      }
      return response;
    })());
    return;
  }

  event.respondWith(fetch(request));
});
"""


def render_sw(cache_name: str, core_rels: list[str], precache_keys: dict[str, str], runtime_keys: dict[str, str]) -> str:
    urls = [f"./{rel}" for rel in core_rels]
    return (SW_TEMPLATE
            .replace("__CACHE_NAME__", json.dumps(cache_name))
            .replace("__ONLINE_PAGES__", json.dumps(ONLINE_PAGES))
            .replace("__KNOWLEDGE_PAGES__", json.dumps(KNOWLEDGE_PAGES))
            .replace("__DOWNLOADS__", json.dumps(ANDROID_DOWNLOADS))
            .replace("__PRECACHE_URLS__", json.dumps(urls, indent=2, ensure_ascii=False))
            .replace("__PRECACHE_KEYS__", json.dumps(precache_keys, indent=2, ensure_ascii=False))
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
    rels = collect_app_assets(root)
    core_rels, runtime_rels = split_sw_assets(root, rels)
    precache_keys = {f"./{rel}": f"./{rel}?h={file_hash(root, rel)}" for rel in core_rels}
    runtime_keys = {f"./{rel}": runtime_cache_key(root, rel) for rel in runtime_rels}
    version_tag = read_version_tag(root)
    digest = compute_content_hash(root, core_rels)
    cache_name = f"lauscher-{version_tag}-{digest}"
    result = render_sw(cache_name, core_rels, precache_keys, runtime_keys)

    if args.check:
        current = out.read_text(encoding="utf-8") if out.is_file() else None
        if current == result:
            print(f"✓ sw.js ist aktuell ({len(core_rels)} Core + {len(runtime_rels)} Runtime, {cache_name}).")
            return 0
        print("✗ sw.js ist veraltet. Neu erzeugen mit: python3 scripts/build-sw.py")
        return 1

    out.write_text(result, encoding="utf-8")
    print(f"✓ sw.js erzeugt ({len(core_rels)} Core + {len(runtime_rels)} Runtime, {cache_name}).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
