#!/usr/bin/env python3
"""
Lauscher • Minifiziert HTML- und CSS-Dateien in einem Deploy-Verzeichnis (_site/).

Quellcode im Repository bleibt vollständig unminifiziert (Vanilla HTML/CSS/JS ohne lokale Build-Pflicht).
Dieses Skript läuft nur beim Deploy (.github/workflows/deploy.yml) auf dem gebauten _site/-Ordner,
um HTML-Kommentare, Einrückungen und CSS-Whitespace/Kommentare deterministisch zu entfernen –
ohne externe Abhängigkeiten (reine Python-Standardbibliothek).

Aufruf:
    python3 scripts/minify-site.py --site _site
"""

import argparse
import re
import sys
from pathlib import Path

# Geschützte HTML-Bereiche, die nicht wie normales Markup behandelt werden dürfen
HTML_PROTECTED_RE = re.compile(
    r"(<script\b[^>]*>[\s\S]*?</script>|<style\b[^>]*>[\s\S]*?</style>|<pre\b[^>]*>[\s\S]*?</pre>|<textarea\b[^>]*>[\s\S]*?</textarea>)",
    re.I,
)
STYLE_TAG_RE = re.compile(r"^(<style\b[^>]*>)([\s\S]*?)(</style>)$", re.I)
HTML_COMMENT_RE = re.compile(r"<!--(?!\[if\b)[\s\S]*?-->")

# Struktur-/Block-Tags, vor/nach denen Zeilenumbrüche keinen sichtbaren Wortabstand bilden
BLOCK_TAG_BOUNDARY_RE = re.compile(
    r"\n+(?=<(?:/)?(?:html|head|body|meta|link|title|script|style|noscript|div|section|header|footer|nav|main|article|aside|ul|ol|li|dl|dt|dd|table|thead|tbody|tfoot|tr|td|th|form|fieldset|legend|h[1-6]|p|hr|br|figure|figcaption|details|summary|dialog|template|svg|g|defs|path|rect|circle|ellipse|line|polyline|polygon|clipPath|linearGradient|stop)\b)",
    re.I,
)
AFTER_BLOCK_TAG_RE = re.compile(
    r"(</(?:html|head|body|title|script|style|noscript|div|section|header|footer|nav|main|article|aside|ul|ol|li|dl|dt|dd|table|thead|tbody|tfoot|tr|td|th|form|fieldset|legend|h[1-6]|p|figure|figcaption|details|summary|dialog|template|svg|g|defs|clipPath|linearGradient)>|<(?:meta|link|hr|br)\b[^>]*>)\n+",
    re.I,
)


def minify_css(text: str) -> str:
    """Entfernt CSS-Kommentare und überflüssigen Whitespace unter Erhalt von Strings, url() und calc()."""
    out: list[str] = []
    n = len(text)
    i = 0
    in_url = False
    pending_space = False

    def last_char() -> str:
        return out[-1][-1] if out and out[-1] else ""

    while i < n:
        ch = text[i]

        # CSS-Kommentar /* ... */
        if not in_url and ch == "/" and i + 1 < n and text[i + 1] == "*":
            end = text.find("*/", i + 2)
            i = n if end == -1 else end + 2
            pending_space = True
            continue

        # Strings "..." oder '...' unverändert übernehmen
        if ch in ('"', "'"):
            if pending_space and last_char() not in ("", "{", "}", ";", ",", ":", "("):
                out.append(" ")
            pending_space = False
            quote = ch
            j = i + 1
            while j < n:
                if text[j] == "\\":
                    j += 2
                    continue
                if text[j] == quote:
                    j += 1
                    break
                j += 1
            out.append(text[i:j])
            i = j
            continue

        # url(...) unbeschadet durchlassen (auch unquoted URLs mit / oder :)
        if not in_url and ch in ("u", "U") and text[i : i + 4].lower() == "url(":
            if pending_space and last_char() not in ("", "{", "}", ";", ",", ":", "("):
                out.append(" ")
            pending_space = False
            out.append("url(")
            i += 4
            # Whitespace direkt nach url( überspringen
            while i < n and text[i] in " \t\r\n\f":
                i += 1
            if i < n and text[i] in ('"', "'"):
                # Quoted URL wird von der String-Regel behandelt
                continue
            in_url = True
            continue

        if in_url:
            if ch == ")":
                # Trailing Whitespace vor ) entfernen
                while out and out[-1] in (" ", "\t", "\r", "\n"):
                    out.pop()
                out.append(")")
                in_url = False
                pending_space = False
            elif ch not in "\r\n":
                out.append(ch)
            i += 1
            continue

        # Whitespace kollabieren
        if ch in " \t\r\n\f":
            pending_space = True
            i += 1
            continue

        # Satzzeichen: Space davor nur entfernen, wo es keine CSS-Bedeutung hat.
        # WICHTIG: Niemals Space VOR ':' entfernen (sonst wird `div :is(...)` zu `div:is(...)`!)
        # und niemals Space um '+' oder '-' anfassen (sonst bricht calc(100% - 1rem)!).
        if ch in "{};,":
            if ch == "}" and last_char() == ";":
                # Überflüssiges Semikolon vor schließender Klammer entfernen
                out[-1] = out[-1][:-1]
                if not out[-1]:
                    out.pop()
            pending_space = False
            out.append(ch)
            i += 1
            continue

        if ch == ":":
            if pending_space and last_char() not in ("", "{", "}", ";", ",", "(", "["):
                out.append(" ")
            pending_space = False
            out.append(":")
            i += 1
            continue

        if ch == ">":
            # Kind-Kombinator: Space davor/danach entfernen (außer nach @-Keywords, dort kommt > nicht vor)
            pending_space = False
            out.append(">")
            i += 1
            continue

        if pending_space:
            prev = last_char()
            # Nach diesen Zeichen ist kein trennendes Leerzeichen nötig
            if prev not in ("", "{", "}", ";", ",", ":", ">", "("):
                out.append(" ")
            pending_space = False

        out.append(ch)
        i += 1

    return "".join(out).strip()


def minify_html(text: str) -> str:
    """Entfernt HTML-Kommentare und Einrückungen; minifiziert eingebettete <style>-Blöcke."""
    parts = HTML_PROTECTED_RE.split(text)
    out: list[str] = []
    for idx, part in enumerate(parts):
        if idx % 2 == 1:
            m = STYLE_TAG_RE.match(part)
            if m:
                out.append(m.group(1) + minify_css(m.group(2)) + m.group(3))
            else:
                out.append(part)
        else:
            cleaned = HTML_COMMENT_RE.sub("", part)
            cleaned = re.sub(r"[ \t]*\r?\n[ \t]*", "\n", cleaned)
            cleaned = re.sub(r"\n{2,}", "\n", cleaned)
            cleaned = BLOCK_TAG_BOUNDARY_RE.sub("", cleaned)
            cleaned = AFTER_BLOCK_TAG_RE.sub(r"\1", cleaned)
            out.append(cleaned)
    return "".join(out).strip() + "\n"


def minify_site(site_dir: Path) -> tuple[int, int, int, int]:
    """Minifiziert alle .html- und .css-Dateien unter site_dir in-place."""
    html_files = sorted(site_dir.rglob("*.html"))
    css_files = sorted(site_dir.rglob("*.css"))
    before_bytes = 0
    after_bytes = 0

    for html_file in html_files:
        raw = html_file.read_text(encoding="utf-8")
        minified = minify_html(raw)
        before_bytes += len(raw.encode("utf-8"))
        after_bytes += len(minified.encode("utf-8"))
        html_file.write_text(minified, encoding="utf-8")

    for css_file in css_files:
        raw = css_file.read_text(encoding="utf-8")
        minified = minify_css(raw)
        before_bytes += len(raw.encode("utf-8"))
        after_bytes += len(minified.encode("utf-8"))
        css_file.write_text(minified, encoding="utf-8")

    return len(html_files), len(css_files), before_bytes, after_bytes


def main() -> int:
    parser = argparse.ArgumentParser(description="Minifiziert HTML- und CSS-Dateien in _site/ für das Deploy.")
    parser.add_argument("--site", type=Path, required=True, help="Zielverzeichnis (z. B. _site)")
    args = parser.parse_args()

    site_dir = args.site.resolve()
    if not site_dir.is_dir():
        sys.exit(f"Fehler: Verzeichnis nicht gefunden: {site_dir}")

    n_html, n_css, before, after = minify_site(site_dir)
    saved = before - after
    pct = (saved / before * 100.0) if before else 0.0
    print(
        f"✓ Minifiziert ({n_html} HTML, {n_css} CSS): "
        f"{before / 1024:.1f} KiB → {after / 1024:.1f} KiB "
        f"(−{saved / 1024:.1f} KiB / −{pct:.1f} %)."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
