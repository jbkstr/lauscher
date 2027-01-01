#!/usr/bin/env python3
"""
Lauscher • Startadressen je Sprache und Sitemap für lauscher.app

Suchmaschinen und Messenger lesen nur die Adresse und den Kopf der Seite, nicht die in der App gewählte Sprache. Deshalb hat jede
Sprache außer Deutsch eine eigene Adresse (/en, /fr …): dieselbe App, aber Titel, Beschreibung und Vorschau in dieser Sprache.
Die Texte stehen in i18n/start-pages.json. /teachers ist genauso die englische Fassung von /lehrkraefte.

Läuft nur in .github/workflows/deploy.yml, nachdem _redirects und _headers kopiert sind, und schreibt in den Zielordner:
  - en.html, fr.html … und teachers-en.html
  - die Adressen in _redirects und _headers
  - sitemap.xml mit allen Seiten aus _redirects, neue Seiten stehen also von selbst darin

Aufruf:
  python3 scripts/build-language-pages.py --site _site
  python3 scripts/build-language-pages.py --list     (Sprachen mit eigener Startadresse)
"""
from __future__ import annotations

import argparse
import html as html_lib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://lauscher.app/"
HTML_LANG = {"no": "nb", "pt": "pt-BR"}  # wie htmlLang in i18n.js
RTL = {"ar", "ur"}
DEFAULT_LANG = "en"  # zeigt Google Menschen, deren Sprache fehlt
HEADER = "  Cache-Control: public, max-age=0, must-revalidate, no-transform"  # Gründe in _headers


def load_texts() -> dict:
    return json.loads((ROOT / "i18n" / "start-pages.json").read_text(encoding="utf-8"))


def build_page(html: str, lang: str, path: str, text: dict[str, str], source: str) -> str:
    """Setzt den Kopf in der Zielsprache ein. Bricht ab, wenn eine Stelle fehlt oder mehrfach vorkommt."""
    attrs = f'{HTML_LANG.get(lang, lang)}"' + (' dir="rtl"' if lang in RTL else "")
    escaped = {key: html_lib.escape(value) for key, value in text.items()}
    changes = [
        (r'(<html lang=")de"(>)', attrs),
        (r"(<title>)[^<]*(</title>)", escaped["title"]),
        (r'(<meta name="description" content=")[^"]*(">)', escaped["description"]),
        (r'(<link rel="canonical" href=")[^"]*(">)', SITE + path),
        (r'(<meta property="og:title" content=")[^"]*(">)', escaped["title"]),
        (r'(<meta property="og:description" content=")[^"]*(">)', escaped["description"]),
        (r'(<meta property="og:url" content=")[^"]*(">)', SITE + path),
        (r'(<meta property="og:locale" content=")[^"]*(">)', text["locale"]),
        (r'(<meta property="og:image:alt" content=")[^"]*(">)', escaped["imageAlt"]),
    ]
    for pattern, value in changes:
        html, count = re.subn(pattern, lambda m: m[1] + value + m[2], html)
        if count != 1:
            raise SystemExit(f"Fehler: {source}: {pattern} kommt {count}-mal vor, erwartet ist einmal.")
    return html


def build_sitemap(pages: list[str], languages: list[str]) -> str:
    """Alle Seiten. Die Startadressen verweisen aufeinander, damit Google je Sprache die passende zeigt."""
    links = [("de", "")] + [(HTML_LANG.get(lang, lang), lang) for lang in languages] + [("x-default", DEFAULT_LANG)]
    alternates = "".join(f'\n    <xhtml:link rel="alternate" hreflang="{code}" href="{SITE}{path}"/>' for code, path in links)
    entries = []
    for page in pages:
        extra = f"{alternates}\n  " if page == "" or page in languages else ""
        entries.append(f"  <url><loc>{SITE}{page}</loc>{extra}</url>\n")
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
            + "".join(entries) + "</urlset>\n")


def build_site(site: Path) -> None:
    texts = load_texts()
    languages = list(texts["app"])
    index = (site / "index.html").read_text(encoding="utf-8")
    teachers = (site / "teachers.html").read_text(encoding="utf-8")
    for lang, text in texts["app"].items():
        (site / f"{lang}.html").write_text(build_page(index, lang, lang, text, "index.html"), encoding="utf-8")
    (site / "teachers-en.html").write_text(
        build_page(teachers, "en", "teachers", texts["teachers"]["en"], "teachers.html"), encoding="utf-8")

    with (site / "_redirects").open("a", encoding="utf-8") as file:
        file.write("".join(f"/{lang} /{lang}.html 200\n" for lang in languages))
    with (site / "_headers").open("a", encoding="utf-8") as file:
        file.write("".join(f"/{lang}\n{HEADER}\n" for lang in languages))

    pages = re.findall(r"^/(\S*) /\S+\.html 200$", (site / "_redirects").read_text(encoding="utf-8"), re.M)
    (site / "sitemap.xml").write_text(build_sitemap(pages, languages), encoding="utf-8")
    print(f"✓ {len(languages)} Startadressen und sitemap.xml mit {len(pages)} Seiten")


def main() -> int:
    parser = argparse.ArgumentParser(description="Erzeugt Startadressen je Sprache und die Sitemap für lauscher.app.")
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--site", type=Path, help="Ordner mit den fertigen Webdateien")
    group.add_argument("--list", action="store_true", help="nur die Sprachen mit eigener Startadresse ausgeben")
    args = parser.parse_args()
    if args.list:
        print(" ".join(load_texts()["app"]))
    else:
        build_site(args.site)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
