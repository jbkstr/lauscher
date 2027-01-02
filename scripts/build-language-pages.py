#!/usr/bin/env python3
"""
Lauscher • Startadressen je Sprache, englische Unterseiten (/en/…) und Sitemap für lauscher.app

Suchmaschinen und Messenger lesen nur die Adresse und den Kopf der Seite, nicht die in der App gewählte Sprache. Deshalb hat jede
Sprache außer Deutsch eine eigene Adresse (/en, /fr …): dieselbe App, aber Kopf, sichtbarer Einstiegstext und vorausgewählte
Sprache in dieser Sprache. Ebenso entstehen die englischen Fassungen /en/teachers, /en/android und /en/discover.
Die Texte stehen in i18n/start-pages.json.

Läuft nur in .github/workflows/deploy.yml, nachdem _redirects und _headers kopiert sind, und schreibt in den Zielordner:
  - en.html, fr.html … (sowie aktualisierte index.html mit hreflang-Links)
  - en/teachers.html, en/android.html, en/discover.html (und bereinigte DE-Fassungen ohne ungenutztes EN-Hero-Bild)
  - die Adressen und 301-Trailing-Slash-Regeln in _redirects sowie die Sprach-Einträge in _headers
  - sitemap.xml mit allen 200-Seiten aus _redirects inkl. hreflang und echten <lastmod>-Daten für Wissensseiten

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

EN_SITE_LINKS = (
    '        <nav id="welcomeSiteLinks" class="welcome-site-links" aria-label="About Lauscher" data-i18n-aria="about.title">\n'
    '          <a href="/en/knowledge" data-site-link="en/knowledge" data-i18n="nav.knowledge">Knowledge</a>\n'
    '          <a href="/en/discover" data-site-link="en/discover" data-i18n="about.linkDiscover">Discover Lauscher</a>\n'
    '          <a href="/en/teachers" data-site-link="en/teachers" data-i18n="about.linkTeachers">For teachers</a>\n'
    '          <a href="/en/android" data-site-link="en/android" data-i18n="about.linkGetApp">Get the app</a>\n'
    '          <a href="/imprint.html?lang=en" data-site-link="imprint.html?lang=en" data-i18n="about.linkImprint">Legal notice</a>\n'
    '          <a href="/privacy.html?lang=en" data-site-link="privacy.html?lang=en" data-i18n="about.linkPrivacy">Privacy</a>\n'
    '        </nav>'
)


def load_texts() -> dict:
    return json.loads((ROOT / "i18n" / "start-pages.json").read_text(encoding="utf-8"))


def load_article_lastmods() -> dict[str, str]:
    """Liest echte Änderungsdaten aus knowledge-pages/pages.json für sitemap.xml."""
    path = ROOT / "knowledge-pages" / "pages.json"
    if not path.is_file():
        return {}
    data = json.loads(path.read_text(encoding="utf-8"))
    lastmods: dict[str, str] = {}
    latest = ""
    for entry in data.values():
        mod = entry.get("modified", "")
        if not mod:
            continue
        if mod > latest:
            latest = mod
        if "de" in entry:
            lastmods[f"wissen/{entry['de'][0]}"] = mod
        if "en" in entry:
            lastmods[f"en/knowledge/{entry['en'][0]}"] = mod
    if latest:
        lastmods["wissen"] = latest
        lastmods["en/knowledge"] = latest
    return lastmods


def sub_once(text: str, pattern: str, replacement: str, source: str) -> str:
    out, count = re.subn(pattern, lambda _m: replacement, text, flags=re.S)
    if count != 1:
        raise SystemExit(f"Fehler: {source}: {pattern} kommt {count}-mal vor, erwartet ist einmal.")
    return out


def build_head(html: str, lang: str, path: str, text: dict[str, str], source: str) -> str:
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


def build_hreflang_tags(languages: list[str]) -> str:
    links = [("de", "")] + [(HTML_LANG.get(lang, lang), lang) for lang in languages] + [("x-default", DEFAULT_LANG)]
    return "\n".join(f'  <link rel="alternate" hreflang="{code}" href="{SITE}{path}">' for code, path in links)


def inject_start_hreflangs(html: str, hreflang_tags: str, source: str) -> str:
    pattern = r'(<link rel="canonical" href="[^"]*">)'
    out, count = re.subn(pattern, lambda m: m[1] + "\n" + hreflang_tags, html, count=1)
    if count != 1:
        raise SystemExit(f"Fehler: {source}: canonical nicht gefunden für hreflang-Einfügung.")
    return out


def localize_start_jsonld(html: str, lang: str, path: str, description: str, source: str) -> str:
    """Passt WebApplication-Eintrag im JSON-LD auf die jeweilige Sprach-Startseite an."""
    html_lang = HTML_LANG.get(lang, lang)
    m = re.search(r'(<script type="application/ld\+json">)(.*?)(</script>)', html, re.S)
    if not m:
        raise SystemExit(f"Fehler: {source}: application/ld+json fehlt.")
    data = json.loads(m.group(2))
    graph = data.get("@graph", []) if isinstance(data, dict) else []
    updated = False
    for node in graph:
        if isinstance(node, dict) and node.get("@type") == "WebApplication":
            node["inLanguage"] = html_lang
            node["url"] = SITE + path
            node["description"] = description
            updated = True
    if not updated:
        raise SystemExit(f"Fehler: {source}: WebApplication im JSON-LD fehlt.")
    encoded = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    return html[:m.start(2)] + encoded + html[m.end(2):]


def localize_welcome_screen(html: str, lang: str, text: dict[str, str], source: str) -> str:
    """Lokalisiert Kurz-Einstieg, Link-Streifen und hebt die gewählte Sprache in #welcomeLangList hervor."""
    tagline = text["title"].split("•", 1)[1].strip() if "•" in text["title"] else text["title"]
    desc = text["description"]
    html = sub_once(
        html,
        r'<div id="welcomeStepLang" class="welcome-step">',
        f'<div id="welcomeStepLang" class="welcome-step" data-static-lang="{lang}">',
        source,
    )
    html = sub_once(
        html,
        r'<p id="welcomeIntroTagline" class="welcome-intro-tagline">[^<]*</p>',
        f'<p id="welcomeIntroTagline" class="welcome-intro-tagline">{html_lib.escape(tagline)}</p>',
        source,
    )
    html = sub_once(
        html,
        r'<p id="welcomeIntroDesc" class="welcome-intro-desc">[^<]*</p>',
        f'<p id="welcomeIntroDesc" class="welcome-intro-desc">{html_lib.escape(desc)}</p>',
        source,
    )
    html = sub_once(
        html,
        r'[ \t]*<nav id="welcomeSiteLinks"[\s\S]*?</nav>',
        EN_SITE_LINKS,
        source,
    )
    # Passende Sprache in #welcomeLangList nach oben ziehen und optisch hervorheben
    list_re = re.compile(r'(<div id="welcomeLangList"[^>]*>\n)([\s\S]*?)(\n[ \t]*</div>)')
    m = list_re.search(html)
    if not m:
        raise SystemExit(f"Fehler: {source}: #welcomeLangList nicht gefunden.")
    buttons = re.findall(r'[ \t]*<button type="button" class="welcome-lang-btn" data-welcome-lang="[^"]+".*?</button>', m.group(2))
    target_idx = next((i for i, b in enumerate(buttons) if f'data-welcome-lang="{lang}"' in b), -1)
    if target_idx < 0:
        raise SystemExit(f"Fehler: {source}: Sprach-Button für {lang} fehlt in #welcomeLangList.")
    chosen = buttons.pop(target_idx).replace('class="welcome-lang-btn"', 'class="welcome-lang-btn is-suggested"', 1)
    reordered = "\n".join([chosen] + buttons)
    return html[:m.start(2)] + reordered + html[m.end(2):]


def absolutize_en_subpage_paths(html: str) -> str:
    """Schreibt relative Asset- und Rechtstext-Pfade für Seiten unter /en/… wurzelrelativ um."""
    html = re.sub(r'url\("(css/fonts/[^"]+)"\)', r'url("/\1")', html)
    html = re.sub(
        r'\b(href|src)="((?:icons|css|android-page|teachers-page|discover-page)/[^"]+)"',
        r'\1="/\2"',
        html,
    )
    html = re.sub(
        r'\bhref="(imprint|privacy|terms|licenses)\.html(?:\?[^"]*)?"',
        r'href="/\1.html?lang=en"',
        html,
    )
    html = html.replace('href="./" data-app-link', 'href="/en" data-app-link')
    return html


def set_lang_nav_current_en(html: str, de_path: str, en_path: str, attr_val: str = "true") -> str:
    html = html.replace(
        f'href="{de_path}" data-lang="de" lang="de" hreflang="de" aria-current="{attr_val}"',
        f'href="{de_path}" data-lang="de" lang="de" hreflang="de"',
    )
    html = html.replace(
        f'href="{en_path}" data-lang="en" lang="en" hreflang="en"',
        f'href="{en_path}" data-lang="en" lang="en" hreflang="en" aria-current="{attr_val}"',
    )
    return html


def strip_hero_image(html: str, img_pattern: str, source: str) -> str:
    out, count = re.subn(img_pattern, "", html)
    if count != 1:
        raise SystemExit(f"Fehler: {source}: Hero-Bild {img_pattern} kommt {count}-mal vor, erwartet ist einmal.")
    return out


def build_teachers_pages(site: Path, texts: dict) -> None:
    raw = (site / "teachers.html").read_text(encoding="utf-8")
    # DE: ungenutztes EN-Hero-Bild entfernen (spart Preload-Download)
    de_html = strip_hero_image(raw, r'<img class="en" lang="en" src="teachers-page/task-en\.webp"[^>]*>', "teachers.html")
    (site / "teachers.html").write_text(de_html, encoding="utf-8")

    # EN unter /en/teachers
    en_html = build_head(raw, "en", "en/teachers", texts["teachers"]["en"], "teachers.html")
    en_html = absolutize_en_subpage_paths(en_html)
    en_html = set_lang_nav_current_en(en_html, "/lehrkraefte", "/en/teachers", "true")
    en_html = strip_hero_image(en_html, r'<img class="de" src="/teachers-page/task-de\.webp"[^>]*>', "en/teachers.html")
    target = site / "en" / "teachers.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(en_html, encoding="utf-8")


def build_android_pages(site: Path, texts: dict) -> None:
    raw = (site / "android.html").read_text(encoding="utf-8")
    # DE: ungenutztes EN-Hero-Bild entfernen
    de_html = strip_hero_image(raw, r'<img class="en" lang="en" src="android-page/home-en\.webp"[^>]*>', "android.html")
    (site / "android.html").write_text(de_html, encoding="utf-8")

    # EN unter /en/android
    en_html = build_head(raw, "en", "en/android", texts["android"]["en"], "android.html")
    en_html = absolutize_en_subpage_paths(en_html)
    en_html = set_lang_nav_current_en(en_html, "/android", "/en/android", "true")
    en_html = strip_hero_image(en_html, r'<img class="de" src="/android-page/home-de\.webp"[^>]*>', "en/android.html")
    en_html = sub_once(
        en_html,
        r'"inLanguage":"de","url":"https://lauscher\.app/android"',
        '"inLanguage":"en","url":"https://lauscher.app/en/android"',
        "en/android.html",
    )
    target = site / "en" / "android.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(en_html, encoding="utf-8")


def build_discover_pages(site: Path, texts: dict) -> None:
    raw = (site / "discover.html").read_text(encoding="utf-8")
    # EN unter /en/discover
    en_html = build_head(raw, "en", "en/discover", texts["discover"]["en"], "discover.html")
    en_html = absolutize_en_subpage_paths(en_html)
    en_html = en_html.replace(
        '<a lang="de" href="/entdecken" hreflang="de" aria-label="Deutsch" aria-current="page">DE</a>',
        '<a lang="de" href="/entdecken" hreflang="de" aria-label="Deutsch">DE</a>',
    ).replace(
        '<a lang="en" href="/en/discover" hreflang="en" aria-label="English">EN</a>',
        '<a lang="en" href="/en/discover" hreflang="en" aria-label="English" aria-current="page">EN</a>',
    )
    en_html = en_html.replace('href="./#discover=cadence"', 'href="/en#discover=cadence"')
    en_html = en_html.replace('src="/android-page/folk-de.webp"', 'src="/android-page/folk-en.webp"')
    en_html = en_html.replace(
        'alt="Kadenzen mit vier Akkorden und einer Auswahl von Akkordstufen"',
        'alt="Cadence exercise with four chords and a choice of scale degrees"',
    )
    target = site / "en" / "discover.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(en_html, encoding="utf-8")


def build_sitemap(pages: list[str], languages: list[str], lastmods: dict[str, str]) -> str:
    """Alle Seiten. Die Startadressen verweisen aufeinander, damit Google je Sprache die passende zeigt."""
    links = [("de", "")] + [(HTML_LANG.get(lang, lang), lang) for lang in languages] + [("x-default", DEFAULT_LANG)]
    alternates = "".join(f'\n    <xhtml:link rel="alternate" hreflang="{code}" href="{SITE}{path}"/>' for code, path in links)
    entries = []
    for page in pages:
        lastmod = f"<lastmod>{lastmods[page]}</lastmod>" if page in lastmods else ""
        extra = f"{alternates}\n  " if page == "" or page in languages else ""
        entries.append(f"  <url><loc>{SITE}{page}</loc>{lastmod}{extra}</url>\n")
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
            + "".join(entries) + "</urlset>\n")


def build_site(site: Path) -> None:
    texts = load_texts()
    languages = list(texts["app"])
    hreflang_tags = build_hreflang_tags(languages)

    raw_index = (site / "index.html").read_text(encoding="utf-8")
    de_index = inject_start_hreflangs(raw_index, hreflang_tags, "index.html")
    (site / "index.html").write_text(de_index, encoding="utf-8")

    for lang, text in texts["app"].items():
        page_html = build_head(de_index, lang, lang, text, "index.html")
        page_html = localize_start_jsonld(page_html, lang, lang, text["description"], f"{lang}.html")
        page_html = localize_welcome_screen(page_html, lang, text, f"{lang}.html")
        (site / f"{lang}.html").write_text(page_html, encoding="utf-8")

    build_teachers_pages(site, texts)
    build_android_pages(site, texts)
    build_discover_pages(site, texts)

    en_subpages = ("en/teachers", "en/android", "en/discover")
    with (site / "_redirects").open("a", encoding="utf-8") as file:
        file.write("".join(f"/{sub} /{sub}.html 200\n" for sub in en_subpages))
        file.write("".join(f"/{lang} /{lang}.html 200\n" for lang in languages))

    redirects_text = (site / "_redirects").read_text(encoding="utf-8")
    pages = re.findall(r"^/(\S*) /\S+\.html 200$", redirects_text, re.M)
    # Trailing-Slash-301 für alle Nicht-Root-Seiten sowie alte 301-Pfade (/teachers/, /knowledge/)
    trailing = [f"/{page}/ /{page} 301\n" for page in pages if page]
    for legacy_src, legacy_dst in re.findall(r"^/(\S+) /(\S+) 301$", redirects_text, re.M):
        if not legacy_src.endswith("/"):
            trailing.append(f"/{legacy_src}/ /{legacy_dst} 301\n")
    with (site / "_redirects").open("a", encoding="utf-8") as file:
        file.write("".join(trailing))

    with (site / "_headers").open("a", encoding="utf-8") as file:
        file.write("".join(f"/{lang}\n{HEADER}\n" for lang in languages))

    lastmods = load_article_lastmods()
    (site / "sitemap.xml").write_text(build_sitemap(pages, languages, lastmods), encoding="utf-8")
    print(f"✓ {len(languages)} Startadressen, 3 EN-Unterseiten und sitemap.xml mit {len(pages)} Seiten")


def main() -> int:
    parser = argparse.ArgumentParser(description="Erzeugt Startadressen je Sprache, EN-Unterseiten und die Sitemap für lauscher.app.")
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
