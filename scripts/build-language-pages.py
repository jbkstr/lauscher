#!/usr/bin/env python3
"""
Lauscher • Startadressen je Sprache, einsprachige DE-/EN-Unterseiten, Rechtstexte und Sitemap für lauscher.app

Suchmaschinen und Messenger lesen nur die Adresse und den Kopf der Seite, nicht die in der App gewählte Sprache. Deshalb hat jede
Sprache außer Deutsch eine eigene Adresse (/en, /fr …): dieselbe App, aber Kopf, sichtbarer Einstiegstext und vorausgewählte
Sprache in dieser Sprache. Ebenso entstehen die einsprachigen Fassungen /lehrkraefte & /en/teachers, /android & /en/android,
/entdecken & /en/discover sowie die statisch vorgerenderten Rechtstexte (DE + /en/…).
Die Texte stehen in i18n/start-pages.json.

Läuft nur in .github/workflows/deploy.yml, nachdem _redirects und _headers kopiert sind, und schreibt in den Zielordner:
  - en.html, fr.html … (sowie aktualisierte index.html mit hreflang-Links und og:locale:alternate)
  - einsprachige DE- & EN-Fassungen von teachers, android (inkl. statischer Galerie & Release-Daten), discover
  - statisch vorgerenderte Rechtstexte (/imprint.html … + /en/imprint …)
  - die Adressen und kompakten 301-Trailing-Slash-Regeln in _redirects sowie die Sprach-Einträge in _headers
  - sitemap.xml mit allen öffentlichen Seiten inkl. vollständiger hreflang-Verweise und echter <lastmod>-Daten

Aufruf:
  python3 scripts/build-language-pages.py --site _site
  python3 scripts/build-language-pages.py --list     (Sprachen mit eigener Startadresse)
"""
from __future__ import annotations

import argparse
import datetime
import html as html_lib
from html.parser import HTMLParser
import json
import re
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://lauscher.app/"
HTML_LANG = {"no": "nb", "pt": "pt-BR"}  # wie htmlLang in i18n.js
RTL = {"ar", "ur"}
DEFAULT_LANG = "en"  # zeigt Google Menschen, deren Sprache fehlt
HEADER = "  Cache-Control: public, max-age=0, must-revalidate, no-transform"  # Gründe in _headers
VOID_TAGS = frozenset({
    "area", "base", "br", "col", "embed", "hr", "img", "input", "link",
    "meta", "param", "source", "track", "wbr",
})

EN_SITE_LINKS = (
    '        <nav id="welcomeSiteLinks" class="welcome-site-links" aria-label="About Lauscher" data-i18n-aria="about.title">\n'
    '          <a href="/en/knowledge" data-site-link="en/knowledge" data-i18n="nav.knowledge">Knowledge</a>\n'
    '          <a href="/en/discover" data-site-link="en/discover" data-i18n="about.linkDiscover">Discover Lauscher</a>\n'
    '          <a href="/en/teachers" data-site-link="en/teachers" data-i18n="about.linkTeachers">For teachers</a>\n'
    '          <a href="/en/android" data-site-link="en/android" data-i18n="about.linkGetApp">Get the app</a>\n'
    '          <a href="/en/imprint" data-site-link="en/imprint" data-i18n="about.linkImprint">Legal notice</a>\n'
    '          <a href="/en/privacy" data-site-link="en/privacy" data-i18n="about.linkPrivacy">Privacy</a>\n'
    '        </nav>'
)

LEGAL_KINDS = ("imprint", "privacy", "terms", "licenses")
RAW_HTML_BLOCK_RE = re.compile(
    r"(<(?:script|style|pre|textarea)\b[^>]*>[\s\S]*?</(?:script|style|pre|textarea)>)",
    re.I,
)
HTML_COMMENT_RE = re.compile(r"<!--[\s\S]*?-->")


def compact_deploy_html(html: str) -> str:
    """Entfernt HTML-Kommentare und Zeileneinrückung außerhalb von script/style/pre/textarea.
    Cloudflare liefert Startseiten wegen no-transform unkomprimiert aus – das spart ~80 KB je Seite."""
    parts = RAW_HTML_BLOCK_RE.split(html)
    out: list[str] = []
    for idx, part in enumerate(parts):
        if idx % 2 == 1:
            out.append(part)
            continue
        cleaned = HTML_COMMENT_RE.sub("", part)
        lines = [line.strip() for line in cleaned.splitlines() if line.strip()]
        if lines:
            out.append("\n".join(lines))
    return "\n".join(out) + "\n"


def load_texts() -> dict:
    return json.loads((ROOT / "i18n" / "start-pages.json").read_text(encoding="utf-8"))


def git_lastmod(*rel_paths: str) -> str:
    """Liest das echte letzte Commit-Datum (JJJJ-MM-TT) für gegebene Quelldateien."""
    try:
        out = subprocess.check_output(
            ["git", "log", "-1", "--format=%cs", "--", *rel_paths],
            cwd=ROOT,
            stderr=subprocess.DEVNULL,
            text=True,
        ).strip()
        return out if re.fullmatch(r"\d{4}-\d{2}-\d{2}", out) else ""
    except Exception:
        return ""


def load_article_meta() -> tuple[dict[str, str], list[list[tuple[str, str]]]]:
    """Liest Änderungsdaten und 21-sprachige Alternate-Gruppen aus knowledge-pages/pages.json + locales.json."""
    path = ROOT / "knowledge-pages" / "pages.json"
    locales_path = ROOT / "knowledge-pages" / "locales.json"
    if not path.is_file() or not locales_path.is_file():
        return {}, []
    data = json.loads(path.read_text(encoding="utf-8"))
    locales = json.loads(locales_path.read_text(encoding="utf-8"))
    lastmods: dict[str, str] = {}
    groups: list[list[tuple[str, str]]] = []
    latest = ""
    for entry in data.values():
        mod = entry.get("modified", "")
        if mod and mod > latest:
            latest = mod
        en_slug = entry.get("en", [None])[0]
        if not en_slug:
            continue
        group: list[tuple[str, str]] = []
        for code, cfg in locales.items():
            slug = (entry.get(code) or [en_slug])[0]
            addr = f"{cfg['folder']}/{slug}"
            if mod:
                lastmods[addr] = mod
            group.append((cfg["htmlLang"], addr))
        group.append(("x-default", f"{locales['en']['folder']}/{en_slug}"))
        groups.append(group)
    hub_group: list[tuple[str, str]] = []
    for code, cfg in locales.items():
        if latest:
            lastmods[cfg["folder"]] = latest
        hub_group.append((cfg["htmlLang"], cfg["folder"]))
    hub_group.append(("x-default", locales["en"]["folder"]))
    groups.insert(0, hub_group)

    # Nachschlagewerk, Werkzeuge & Übungsseiten (scripts/build-content-pages.js)
    ref_path = ROOT / "knowledge-pages" / "reference-pages.json"
    if ref_path.is_file():
        refs = json.loads(ref_path.read_text(encoding="utf-8")).get("refs", {})
        ref_latest = ""
        for entry in refs.values():
            mod = entry.get("modified", "")
            if mod > ref_latest:
                ref_latest = mod
            de_addr = f"nachschlagewerk/{entry['de'][0]}"
            en_addr = f"en/reference/{entry['en'][0]}"
            if mod:
                lastmods[de_addr] = mod
                lastmods[en_addr] = mod
            groups.append([("de", de_addr), ("en", en_addr), ("x-default", en_addr)])
        if ref_latest:
            lastmods["nachschlagewerk"] = ref_latest
            lastmods["en/reference"] = ref_latest
        groups.append([("de", "nachschlagewerk"), ("en", "en/reference"), ("x-default", "en/reference")])

    content_path = ROOT / "knowledge-pages" / "content-pages.json"
    if content_path.is_file():
        cfg = json.loads(content_path.read_text(encoding="utf-8"))
        c_mod = git_lastmod("knowledge-pages/content-pages.json") or "2027-01-02"
        for section, de_dir, en_dir in (("tools", "werkzeuge", "en/tools"), ("practice", "ueben", "en/practice")):
            lastmods[de_dir] = c_mod
            lastmods[en_dir] = c_mod
            groups.append([("de", de_dir), ("en", en_dir), ("x-default", en_dir)])
            for item in cfg.get(section, []):
                de_addr = f"{de_dir}/{item['de']['slug']}"
                en_addr = f"{en_dir}/{item['en']['slug']}"
                lastmods[de_addr] = c_mod
                lastmods[en_addr] = c_mod
                groups.append([("de", de_addr), ("en", en_addr), ("x-default", en_addr)])
    return lastmods, groups


def read_android_release(site: Path) -> dict | None:
    """Liest window.LAUSCHER_ANDROID_RELEASE aus _site/android-page/release.js (Fallback: Repo)."""
    for candidate in (site / "android-page" / "release.js", ROOT / "android-page" / "release.js"):
        if not candidate.is_file():
            continue
        raw = candidate.read_text(encoding="utf-8")
        fields = {}
        for key in ("version", "date", "minAndroid", "sha256", "url"):
            m = re.search(rf'\b{key}\s*:\s*"([^"]+)"', raw)
            if m:
                fields[key] = m.group(1)
        for key in ("build", "bytes"):
            m = re.search(rf'\b{key}\s*:\s*(\d+)', raw)
            if m:
                fields[key] = int(m.group(1))
        if {"version", "date", "bytes", "minAndroid", "sha256", "url"} <= set(fields):
            return fields
    return None


def strip_lang_elements(html: str, remove_class: str) -> str:
    """Entfernt alle HTML-Elemente im Body, deren class-Attribut `remove_class` als Token enthält."""
    body_start = html.find("<body")
    script_start = html.rfind("<script")
    if body_start < 0:
        return html
    end_idx = script_start if script_start > body_start else len(html)
    segment = html[body_start:end_idx]

    lines = segment.splitlines(keepends=True)
    line_offsets = [0]
    for line in lines:
        line_offsets.append(line_offsets[-1] + len(line))

    def to_offset(pos: tuple[int, int]) -> int:
        ln, col = pos
        return line_offsets[ln - 1] + col

    ranges: list[tuple[int, int]] = []

    class Stripper(HTMLParser):
        def __init__(self) -> None:
            super().__init__(convert_charrefs=False)
            self.depth = 0
            self.drop_start: int | None = None
            self.drop_tag_stack: list[str] = []

        def _has_class(self, attrs: list[tuple[str, str | None]]) -> bool:
            for k, v in attrs:
                if k == "class" and v and remove_class in v.split():
                    return True
            return False

        def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
            start = to_offset(self.getpos())
            raw_tag = self.get_starttag_text() or ""
            is_void = tag.lower() in VOID_TAGS or raw_tag.rstrip().endswith("/>")
            if self.drop_start is not None:
                if not is_void:
                    self.drop_tag_stack.append(tag.lower())
                return
            if self._has_class(attrs):
                if is_void:
                    ranges.append((start, start + len(raw_tag)))
                else:
                    self.drop_start = start
                    self.drop_tag_stack = [tag.lower()]

        def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
            if self.drop_start is not None:
                return
            if self._has_class(attrs):
                start = to_offset(self.getpos())
                raw_tag = self.get_starttag_text() or ""
                ranges.append((start, start + len(raw_tag)))

        def handle_endtag(self, tag: str) -> None:
            if self.drop_start is None:
                return
            t = tag.lower()
            if self.drop_tag_stack and self.drop_tag_stack[-1] == t:
                self.drop_tag_stack.pop()
            elif t in self.drop_tag_stack:
                while self.drop_tag_stack and self.drop_tag_stack[-1] != t:
                    self.drop_tag_stack.pop()
                if self.drop_tag_stack:
                    self.drop_tag_stack.pop()
            if not self.drop_tag_stack:
                start = to_offset(self.getpos())
                end_m = re.match(r"</[^>]+>", segment[start:])
                end = start + (len(end_m.group(0)) if end_m else len(f"</{tag}>"))
                ranges.append((self.drop_start, end))
                self.drop_start = None

    parser = Stripper()
    parser.feed(segment)
    parser.close()

    if not ranges:
        return html
    out_parts = []
    cursor = 0
    for r_start, r_end in ranges:
        if r_start >= cursor:
            out_parts.append(segment[cursor:r_start])
            cursor = r_end
    out_parts.append(segment[cursor:])
    return html[:body_start] + "".join(out_parts) + html[end_idx:]


def sub_once(text: str, pattern: str, replacement: str, source: str) -> str:
    out, count = re.subn(pattern, lambda _m: replacement, text, flags=re.S)
    if count != 1:
        raise SystemExit(f"Fehler: {source}: {pattern} kommt {count}-mal vor, erwartet ist einmal.")
    return out


def replace_jsonld(html: str, data: dict, source: str) -> str:
    m = re.search(r'(<script type="application/ld\+json">)(.*?)(</script>)', html, re.S)
    if not m:
        raise SystemExit(f"Fehler: {source}: application/ld+json fehlt.")
    encoded = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    return html[:m.start(2)] + encoded + html[m.end(2):]


def build_head(html: str, lang: str, path: str, text: dict[str, str], source: str, alt_locale: str | None = None) -> str:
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
    if alt_locale:
        changes.append((r'(<meta property="og:locale:alternate" content=")[^"]*(">)', alt_locale))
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


def set_start_og_locale_alternates(html: str, own_locale: str, all_locales: list[str], source: str) -> str:
    alt_tags = "\n".join(
        f'  <meta property="og:locale:alternate" content="{loc}">'
        for loc in all_locales if loc != own_locale
    )
    return sub_once(html, r'[ \t]*<meta property="og:locale:alternate" content="[^"]*">', alt_tags, source)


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
    return replace_jsonld(html, data, source)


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
        r'<h2 id="welcomeIntroTagline" class="welcome-intro-tagline">[^<]*</h2>',
        f'<h2 id="welcomeIntroTagline" class="welcome-intro-tagline">{html_lib.escape(tagline)}</h2>',
        source,
    )
    html = sub_once(
        html,
        r'<p id="welcomeIntroDesc" class="welcome-intro-desc">[^<]*</p>',
        f'<p id="welcomeIntroDesc" class="welcome-intro-desc">{html_lib.escape(desc)}</p>',
        source,
    )
    site_links = EN_SITE_LINKS.replace('href="/en/knowledge" data-site-link="en/knowledge"', f'href="/{lang}/knowledge" data-site-link="{lang}/knowledge"')
    html = sub_once(
        html,
        r'[ \t]*<nav id="welcomeSiteLinks"[\s\S]*?</nav>',
        site_links,
        source,
    )
    # Passende Sprache in #welcomeLangList nach oben ziehen und optisch hervorheben
    list_re = re.compile(r'(<div id="welcomeLangList"[^>]*>\n)([\s\S]*?)(\n[ \t]*</div>)')
    m = list_re.search(html)
    if not m:
        raise SystemExit(f"Fehler: {source}: #welcomeLangList nicht gefunden.")
    buttons = re.findall(r'[ \t]*<a\b[^>]*class="welcome-lang-btn"[^>]*data-welcome-lang="[^"]+".*?</a>', m.group(2))
    target_idx = next((i for i, b in enumerate(buttons) if f'data-welcome-lang="{lang}"' in b), -1)
    if target_idx < 0:
        raise SystemExit(f"Fehler: {source}: Sprach-Link für {lang} fehlt in #welcomeLangList.")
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
        r'href="/en/\1"',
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


def build_teachers_en_jsonld(title: str, description: str) -> dict:
    return {
        "@context": "https://schema.org",
        "@graph": [
            {"@type": "WebPage", "name": title, "url": f"{SITE}en/teachers", "inLanguage": "en", "description": description},
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Lauscher", "item": f"{SITE}en"},
                    {"@type": "ListItem", "position": 2, "name": "For teachers", "item": f"{SITE}en/teachers"},
                ],
            },
            {
                "@type": "HowTo",
                "name": "Create your own ear training homework in three steps",
                "inLanguage": "en",
                "step": [
                    {"@type": "HowToStep", "position": 1, "name": "Open an exercise", "text": "In Lauscher, pick the exercise and level that fit your lesson. Then tap the QR icon at the top."},
                    {"@type": "HowToStep", "position": 2, "name": "Choose an amount and add a note", "text": "Pick for example 10 tasks and a short sentence, then let students scan the QR code or send the link."},
                    {"@type": "HowToStep", "position": 3, "name": "Ask about it in the next lesson", "text": "After the last task, Lauscher shows what was right on the first try and what is still tricky."},
                ],
            },
            {
                "@type": "FAQPage",
                "inLanguage": "en",
                "mainEntity": [
                    {"@type": "Question", "name": "What do students see the first time?", "acceptedAnswer": {"@type": "Answer", "text": "They choose their language, and the homework comes right after that. There’s nothing to install, a browser is enough."}},
                    {"@type": "Question", "name": "Lauscher is already installed as an app. Now what?", "acceptedAnswer": {"@type": "Answer", "text": "A scanned link usually opens in the browser, and the homework works there too. To practice in the app instead, copy the link and open it under “Settings”, “Paste link”."}},
                    {"@type": "Question", "name": "Can I see who practiced?", "acceptedAnswer": {"@type": "Answer", "text": "No. Lauscher doesn’t send you any results. You only see what someone shows you on their own device."}},
                    {"@type": "Question", "name": "What if there’s only one device in the room?", "acceptedAnswer": {"@type": "Answer", "text": "Connect it to a speaker and play the tasks for everyone. The group answers with hand signs, and you tap the answer."}},
                    {"@type": "Question", "name": "Does it work without Wi-Fi?", "acceptedAnswer": {"@type": "Answer", "text": "Yes, as long as Lauscher has been opened on the device once with internet access and finished loading."}},
                    {"@type": "Question", "name": "Is there something for younger children?", "acceptedAnswer": {"@type": "Answer", "text": "Explorer Mode only shows easier exercises. You can set it up for everyone with a link under “Settings”, “Share settings”."}},
                ],
            },
        ],
    }


def build_teachers_pages(site: Path, texts: dict) -> None:
    raw = (site / "teachers.html").read_text(encoding="utf-8")
    # DE: alle .en-Elemente entfernen + Sprach-Navigation beschriften
    de_html = strip_lang_elements(raw, "en")
    de_html = de_html.replace('aria-label="Sprache / Language"', 'aria-label="Sprache"')
    (site / "teachers.html").write_text(de_html, encoding="utf-8")

    # EN unter /en/teachers
    en_meta = texts["teachers"]["en"]
    en_html = build_head(raw, "en", "en/teachers", en_meta, "teachers.html", alt_locale="de_DE")
    en_html = absolutize_en_subpage_paths(en_html)
    en_html = set_lang_nav_current_en(en_html, "/lehrkraefte", "/en/teachers", "true")
    en_html = strip_lang_elements(en_html, "de")
    en_html = en_html.replace('aria-label="Sprache / Language"', 'aria-label="Language"')
    en_html = replace_jsonld(en_html, build_teachers_en_jsonld(en_meta["title"], en_meta["description"]), "en/teachers.html")
    target = site / "en" / "teachers.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(en_html, encoding="utf-8")


def format_release_date(iso_date: str, lang: str) -> str:
    months_de = ("Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember")
    months_en = ("January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December")
    d = datetime.date.fromisoformat(iso_date)
    return f"{d.day}. {months_de[d.month - 1]} {d.year}" if lang == "de" else f"{d.day} {months_en[d.month - 1]} {d.year}"


def prerender_android_gallery_and_release(html: str, lang: str, release: dict | None) -> str:
    """Macht die Galerie statisch sichtbar (inkl. src/alt/width/height) und setzt Release-Fakten direkt ins HTML."""
    html = html.replace('<section class="band gallery" aria-labelledby="examples" hidden>', '<section class="band gallery" aria-labelledby="examples">')
    prefix = "/android-page/" if lang == "en" else "android-page/"
    wide_shots = {"piano", "metal"}

    def fill_shot(m: re.Match[str]) -> str:
        tag = m.group(0)
        shot = re.search(r'data-shot="([^"]+)"', tag).group(1)
        alt = re.search(rf'data-{lang}="([^"]+)"', tag).group(1)
        w, h = ("844", "390") if shot in wide_shots else ("390", "844")
        return f'<img loading="lazy" src="{prefix}{shot}-{lang}.webp" width="{w}" height="{h}" data-shot="{shot}" data-{lang}="{alt}" alt="{alt}">'

    html = re.sub(r'<img loading="lazy" data-shot="[^"]+"[^>]*>', fill_shot, html)

    if release:
        mb = round(release["bytes"] / 1_000_000)
        size_txt = f"{mb}\u00a0MB"
        date_txt = format_release_date(release["date"], lang)
        min_txt = f'Android\u00a0{release["minAndroid"]} or later' if lang == "en" else f'ab Android\u00a0{release["minAndroid"]}'
        facts_items = [f'Version\u00a0{release["version"]}', date_txt, size_txt, min_txt]
        facts_html = " ".join(
            f'<span>{html_lib.escape(item + (" ·" if i < len(facts_items) - 1 else ""))}</span>'
            for i, item in enumerate(facts_items)
        )
        html = html.replace('<p class="facts" id="facts" hidden></p>', f'<p class="facts" id="facts">{facts_html}</p>')
        html = html.replace('href="https://lauscher.app/android/lauscher.apk"', f'href="{release["url"]}"')
        html = html.replace('<div class="sum" id="sum" hidden>', '<div class="sum" id="sum">')
        html = html.replace('<output id="hash"></output>', f'<output id="hash">{release["sha256"]}</output>')
        html = re.sub(r'<span class="size">[^<]*</span>', f'<span class="size">{size_txt}</span>', html)
        html = re.sub(r'<span class="min">[^<]*</span>', f'<span class="min">{release["minAndroid"]}</span>', html)
    return html


def build_android_jsonld(lang: str, description: str, release: dict | None) -> dict:
    is_en = lang == "en"
    page_url = f"{SITE}en/android" if is_en else f"{SITE}android"
    shots = [f"{SITE}android-page/{name}-{lang}.webp" for name in ("home", "folk", "jazz", "piano", "metal", "studio")]
    app_node: dict = {
        "@type": "MobileApplication",
        "name": "Lauscher",
        "applicationCategory": "EducationalApplication",
        "operatingSystem": f"Android {release['minAndroid']}+" if release else "Android 7.0+",
        "inLanguage": lang,
        "url": page_url,
        "downloadUrl": release["url"] if release else f"{SITE}android/lauscher.apk",
        "description": description,
        "author": {"@type": "Person", "name": "Jens Strauch", "url": f"{SITE}en/imprint" if is_en else f"{SITE}imprint.html"},
        "screenshot": shots,
        "isAccessibleForFree": True,
        "offers": {"@type": "Offer", "price": "0", "priceCurrency": "EUR"},
    }
    if release:
        app_node["softwareVersion"] = release["version"]
        app_node["datePublished"] = release["date"]
        app_node["fileSize"] = f"{round(release['bytes'] / 1_000_000)} MB"
    crumbs = {
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Lauscher", "item": f"{SITE}en" if is_en else SITE},
            {"@type": "ListItem", "position": 2, "name": "Android app" if is_en else "Android-App", "item": page_url},
        ],
    }
    if is_en:
        howto = {
            "@type": "HowTo",
            "name": "How to install Lauscher as an APK on Android",
            "inLanguage": "en",
            "step": [
                {"@type": "HowToStep", "position": 1, "name": "Download and open the APK", "text": "Tap “Download APK” above, confirm the download in your browser, then tap “Open”."},
                {"@type": "HowToStep", "position": 2, "name": "Go to the settings", "text": "The first time, Android pauses the installation for apps outside the Play Store. Tap “Settings”."},
                {"@type": "HowToStep", "position": 3, "name": "Allow the installation", "text": "Turn on “Allow from this source” for your browser and go back one step."},
                {"@type": "HowToStep", "position": 4, "name": "Install", "text": "Tap “Install”, then “Open”."},
            ],
        }
        faq = {
            "@type": "FAQPage",
            "inLanguage": "en",
            "mainEntity": [
                {"@type": "Question", "name": "How do I bring my progress from the browser?", "acceptedAnswer": {"@type": "Answer", "text": "Open the web app, tap “Back Up Profile” in your account, and choose “Load backup” when you first start the Android app."}},
                {"@type": "Question", "name": "Why does Android show a warning?", "acceptedAnswer": {"@type": "Answer", "text": "Android warns about all apps outside the Play Store. Only ever download the APK directly from lauscher.app/en/android."}},
                {"@type": "Question", "name": "My Samsung blocks the installation. What now?", "acceptedAnswer": {"@type": "Answer", "text": "Turn off “Auto Blocker” under Settings → Security and privacy, install Lauscher, then turn it back on."}},
                {"@type": "Question", "name": "Will Lauscher run on my device?", "acceptedAnswer": {"@type": "Answer", "text": "You need Android 7.0 or later. On older devices, updating “Android System WebView” and “Chrome” helps."}},
                {"@type": "Question", "name": "What data does the download involve?", "acceptedAnswer": {"@type": "Answer", "text": "Cloudflare processes connection data such as your IP address to deliver the file. Lauscher itself has no account, ads or tracking."}},
                {"@type": "Question", "name": "Can I use it without installing anything?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. The web app runs right in your browser and also works offline once loaded."}},
                {"@type": "Question", "name": "Is Lauscher available for iPhone and iPad?", "acceptedAnswer": {"@type": "Answer", "text": "Use the web app there, ideally added to your Home Screen."}},
            ],
        }
    else:
        howto = {
            "@type": "HowTo",
            "name": "Lauscher als APK auf Android installieren",
            "inLanguage": "de",
            "step": [
                {"@type": "HowToStep", "position": 1, "name": "APK laden und öffnen", "text": "Tipp oben auf „APK herunterladen“, bestätige den Download und tipp auf „Öffnen“."},
                {"@type": "HowToStep", "position": 2, "name": "Zu den Einstellungen gehen", "text": "Hält Android die Installation beim ersten Mal an, tipp auf „Einstellungen“."},
                {"@type": "HowToStep", "position": 3, "name": "Installation erlauben", "text": "Schalte „Dieser Quelle vertrauen“ für deinen Browser ein und geh einen Schritt zurück."},
                {"@type": "HowToStep", "position": 4, "name": "Installieren", "text": "Tipp auf „Installieren“ und danach auf „Öffnen“."},
            ],
        }
        faq = {
            "@type": "FAQPage",
            "inLanguage": "de",
            "mainEntity": [
                {"@type": "Question", "name": "Wie nehme ich meinen Fortschritt aus dem Browser mit?", "acceptedAnswer": {"@type": "Answer", "text": "Öffne vorher die Web-App, tipp im Konto auf „Profil sichern“ und wähle beim ersten Start der Android-App „Sicherung laden“."}},
                {"@type": "Question", "name": "Warum warnt Android vor der Installation?", "acceptedAnswer": {"@type": "Answer", "text": "Android warnt bei allen Apps, die nicht aus dem Play Store kommen. Lade die APK immer nur direkt von lauscher.app/android."}},
                {"@type": "Question", "name": "Mein Samsung blockiert die Installation. Was nun?", "acceptedAnswer": {"@type": "Answer", "text": "Schalte unter „Einstellungen“, „Sicherheit und Datenschutz“, „Automatische Sperre“ kurz aus, installiere Lauscher und schalte sie danach wieder ein."}},
                {"@type": "Question", "name": "Läuft Lauscher auf meinem Gerät?", "acceptedAnswer": {"@type": "Answer", "text": "Du brauchst Android 7.0 oder neuer. Auf älteren Geräten hilft ein Update von „Android System WebView“ und „Chrome“."}},
                {"@type": "Question", "name": "Welche Daten fallen beim Download an?", "acceptedAnswer": {"@type": "Answer", "text": "Cloudflare verarbeitet beim Ausliefern Verbindungsdaten wie die IP-Adresse. Die App selbst kommt ohne Konto, Werbung und Tracking aus."}},
                {"@type": "Question", "name": "Geht es auch ohne Installation?", "acceptedAnswer": {"@type": "Answer", "text": "Ja. Die Web-App läuft direkt im Browser und nach dem ersten Laden auch offline."}},
                {"@type": "Question", "name": "Gibt es Lauscher für iPhone und iPad?", "acceptedAnswer": {"@type": "Answer", "text": "Dort nutzt du die Web-App, am besten vom Home-Bildschirm aus."}},
            ],
        }
    return {"@context": "https://schema.org", "@graph": [app_node, crumbs, howto, faq]}


def build_android_pages(site: Path, texts: dict, release: dict | None) -> None:
    raw = (site / "android.html").read_text(encoding="utf-8")
    de_desc = re.search(r'<meta name="description" content="([^"]+)">', raw).group(1)
    de_html = strip_lang_elements(raw, "en")
    de_html = de_html.replace('aria-label="Sprache / Language"', 'aria-label="Sprache"')
    de_html = prerender_android_gallery_and_release(de_html, "de", release)
    de_html = replace_jsonld(de_html, build_android_jsonld("de", de_desc, release), "android.html")
    (site / "android.html").write_text(de_html, encoding="utf-8")

    # EN unter /en/android
    en_meta = texts["android"]["en"]
    en_html = build_head(raw, "en", "en/android", en_meta, "android.html", alt_locale="de_DE")
    en_html = absolutize_en_subpage_paths(en_html)
    en_html = set_lang_nav_current_en(en_html, "/android", "/en/android", "true")
    en_html = strip_lang_elements(en_html, "de")
    en_html = en_html.replace('aria-label="Sprache / Language"', 'aria-label="Language"')
    en_html = prerender_android_gallery_and_release(en_html, "en", release)
    en_html = replace_jsonld(en_html, build_android_jsonld("en", en_meta["description"], release), "en/android.html")
    target = site / "en" / "android.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(en_html, encoding="utf-8")


def build_discover_en_jsonld(title: str, description: str) -> dict:
    return {
        "@context": "https://schema.org",
        "@graph": [
            {"@type": "WebPage", "name": title, "url": f"{SITE}en/discover", "inLanguage": "en", "description": description},
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Lauscher", "item": f"{SITE}en"},
                    {"@type": "ListItem", "position": 2, "name": "Discover", "item": f"{SITE}en/discover"},
                ],
            },
            {
                "@type": "ItemList",
                "name": "All six listening comparisons",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Chords: Which ending sounds complete?", "url": f"{SITE}en/discover#cadence"},
                    {"@type": "ListItem", "position": 2, "name": "Rhythm: Which beat is missing?", "url": f"{SITE}en/discover#rhythm"},
                    {"@type": "ListItem", "position": 3, "name": "Piano: Where does the last note go?", "url": f"{SITE}en/discover#piano"},
                    {"@type": "ListItem", "position": 4, "name": "Guitar: Do you recognize the chord?", "url": f"{SITE}en/discover#guitar"},
                    {"@type": "ListItem", "position": 5, "name": "Studio: Which mix brings out the bass?", "url": f"{SITE}en/discover#studio"},
                    {"@type": "ListItem", "position": 6, "name": "Your sound: Which sound feels right for you?", "url": f"{SITE}en/discover#sound"},
                ],
            },
        ],
    }


def build_discover_pages(site: Path, texts: dict) -> None:
    raw = (site / "discover.html").read_text(encoding="utf-8")
    de_html = strip_lang_elements(raw, "en")
    (site / "discover.html").write_text(de_html, encoding="utf-8")

    en_meta = texts["discover"]["en"]
    en_html = build_head(raw, "en", "en/discover", en_meta, "discover.html", alt_locale="de_DE")
    en_html = absolutize_en_subpage_paths(en_html)
    en_html = en_html.replace(
        '<a lang="de" href="/entdecken" hreflang="de" aria-label="Deutsch" aria-current="page">DE</a>',
        '<a lang="de" href="/entdecken" hreflang="de" aria-label="Deutsch">DE</a>',
    ).replace(
        '<a lang="en" href="/en/discover" hreflang="en" aria-label="English">EN</a>',
        '<a lang="en" href="/en/discover" hreflang="en" aria-label="English" aria-current="page">EN</a>',
    )
    en_html = strip_lang_elements(en_html, "de")
    en_html = en_html.replace('href="./#discover=cadence"', 'href="/en#discover=cadence"')
    en_html = en_html.replace('src="/android-page/folk-de.webp"', 'src="/android-page/folk-en.webp"')
    en_html = en_html.replace(
        'alt="Kadenzen mit vier Akkorden und einer Auswahl von Akkordstufen"',
        'alt="Cadence exercise with four chords and a choice of scale degrees"',
    )
    en_html = replace_jsonld(en_html, build_discover_en_jsonld(en_meta["title"], en_meta["description"]), "en/discover.html")
    target = site / "en" / "discover.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(en_html, encoding="utf-8")


def build_legal_if_present(site: Path) -> list[str]:
    """Rendert Rechtstexte (DE + /en/…) statisch vor, sofern imprint.html im site-Ordner liegt."""
    if not (site / "imprint.html").is_file():
        return []
    node = shutil.which("node") or "/usr/local/bin/node"
    subprocess.run([node, str(ROOT / "scripts" / "build-legal-pages.js"), "--site", str(site)], check=True)
    return [f"en/{kind}" for kind in LEGAL_KINDS if (site / "en" / f"{kind}.html").is_file()]


def build_sitemap(
    pages: list[str],
    alternate_groups: list[list[tuple[str, str]]],
    lastmods: dict[str, str],
) -> str:
    """Erzeugt sitemap.xml mit vollständigen hreflang-Verweisen für alle Sprachgruppen und echten <lastmod>-Daten."""
    alt_by_page: dict[str, str] = {}
    for group in alternate_groups:
        block = "".join(f'\n    <xhtml:link rel="alternate" hreflang="{code}" href="{SITE}{path}"/>' for code, path in group)
        for _code, path in group:
            alt_by_page[path] = block
    entries = []
    for page in pages:
        lastmod = f"<lastmod>{lastmods[page]}</lastmod>" if page in lastmods and lastmods[page] else ""
        extra = f"{alt_by_page[page]}\n  " if page in alt_by_page else ""
        entries.append(f"  <url><loc>{SITE}{page}</loc>{lastmod}{extra}</url>\n")
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
        + "".join(entries)
        + "</urlset>\n"
    )


def build_site(site: Path) -> None:
    texts = load_texts()
    languages = list(texts["app"])
    hreflang_tags = build_hreflang_tags(languages)
    all_start_locales = ["de_DE"] + [texts["app"][lang]["locale"] for lang in languages]

    raw_index = (site / "index.html").read_text(encoding="utf-8")
    de_index = inject_start_hreflangs(raw_index, hreflang_tags, "index.html")
    de_index_full = set_start_og_locale_alternates(de_index, "de_DE", all_start_locales, "index.html")
    (site / "index.html").write_text(compact_deploy_html(de_index_full), encoding="utf-8")

    for lang, text in texts["app"].items():
        page_html = build_head(de_index, lang, lang, text, "index.html")
        page_html = set_start_og_locale_alternates(page_html, text["locale"], all_start_locales, f"{lang}.html")
        page_html = localize_start_jsonld(page_html, lang, lang, text["description"], f"{lang}.html")
        page_html = localize_welcome_screen(page_html, lang, text, f"{lang}.html")
        (site / f"{lang}.html").write_text(compact_deploy_html(page_html), encoding="utf-8")

    release = read_android_release(site)
    build_teachers_pages(site, texts)
    build_android_pages(site, texts, release)
    build_discover_pages(site, texts)
    en_legal_pages = build_legal_if_present(site)

    en_subpages = ("en/teachers", "en/android", "en/discover", *en_legal_pages)
    with (site / "_redirects").open("a", encoding="utf-8") as file:
        file.write("".join(f"/{sub} /{sub}.html 200\n" for sub in en_subpages))
        file.write("".join(f"/{lang} /{lang}.html 200\n" for lang in languages))

    redirects_text = (site / "_redirects").read_text(encoding="utf-8")
    pages = re.findall(r"^/(\S*) /\S+\.html 200$", redirects_text, re.M)

    # Kompakte Trailing-Slash-301-Regeln: flache/einzelne Pfade statisch, tiefe Präfixe als dynamische Splat-Regeln
    # (hält _redirects dauerhaft weit unter Cloudflares Limit von 2.000 statischen / 100 dynamischen Regeln).
    trailing: list[str] = []
    seen_trailing: set[str] = set()
    dynamic_prefixes: list[str] = []
    for page in pages:
        if not page:
            continue
        if (
            page.startswith(("wissen/", "nachschlagewerk/", "werkzeuge/", "ueben/", "en/reference/", "en/tools/", "en/practice/"))
            or re.match(r"^[a-z]{2}/knowledge/", page)
        ):
            prefix = page.rsplit("/", 1)[0]
            rule = f"/{prefix}/:page/ /{prefix}/:page 301\n"
            if rule not in dynamic_prefixes:
                dynamic_prefixes.append(rule)
            continue
        rule = f"/{page}/ /{page} 301\n"
        if rule not in seen_trailing:
            seen_trailing.add(rule)
            trailing.append(rule)
    for legacy_src, legacy_dst in re.findall(r"^/(\S+) /(\S+) 301$", redirects_text, re.M):
        if legacy_src.endswith("/"):
            continue
        if legacy_src.startswith("knowledge/"):
            rule = "/knowledge/:page/ /en/knowledge/:page 301\n"
            if rule not in dynamic_prefixes:
                dynamic_prefixes.append(rule)
            continue
        rule = f"/{legacy_src}/ /{legacy_dst} 301\n"
        if rule not in seen_trailing:
            seen_trailing.add(rule)
            trailing.append(rule)
    with (site / "_redirects").open("a", encoding="utf-8") as file:
        file.write("".join(trailing + dynamic_prefixes))

    with (site / "_headers").open("a", encoding="utf-8") as file:
        file.write("".join(f"/{lang}\n{HEADER}\n" for lang in languages))

    # Sitemap: alle 200-Seiten + (falls vorgerendert) die deutschen Rechtstexte .html
    sitemap_pages = list(pages)
    if en_legal_pages:
        for kind in LEGAL_KINDS:
            if (site / f"{kind}.html").is_file() and f"{kind}.html" not in sitemap_pages:
                sitemap_pages.append(f"{kind}.html")

    lastmods, article_pairs = load_article_meta()
    index_mod = git_lastmod("index.html", "i18n/start-pages.json")
    if index_mod:
        lastmods[""] = index_mod
        for lang in languages:
            lastmods[lang] = index_mod
    teachers_mod = git_lastmod("teachers.html")
    if teachers_mod:
        lastmods["lehrkraefte"] = teachers_mod
        lastmods["en/teachers"] = teachers_mod
    android_git = git_lastmod("android.html")
    android_mod = max(filter(None, [android_git, release["date"] if release else ""]), default="")
    if android_mod:
        lastmods["android"] = android_mod
        lastmods["en/android"] = android_mod
    discover_mod = git_lastmod("discover.html", "discover-page/discover.js")
    if discover_mod:
        lastmods["entdecken"] = discover_mod
        lastmods["en/discover"] = discover_mod
    legal_mod = git_lastmod("legal.js", "imprint.html", "privacy.html", "terms.html", "licenses.html")
    if legal_mod and en_legal_pages:
        for kind in LEGAL_KINDS:
            lastmods[f"{kind}.html"] = legal_mod
            lastmods[f"en/{kind}"] = legal_mod

    start_group = [("de", "")] + [(HTML_LANG.get(lang, lang), lang) for lang in languages] + [("x-default", DEFAULT_LANG)]
    alternate_groups: list[list[tuple[str, str]]] = [
        start_group,
        [("de", "lehrkraefte"), ("en", "en/teachers"), ("x-default", "en/teachers")],
        [("de", "android"), ("en", "en/android"), ("x-default", "en/android")],
        [("de", "entdecken"), ("en", "en/discover"), ("x-default", "en/discover")],
        *article_pairs,
    ]
    if en_legal_pages:
        for kind in LEGAL_KINDS:
            alternate_groups.append([("de", f"{kind}.html"), ("en", f"en/{kind}"), ("x-default", f"en/{kind}")])

    (site / "sitemap.xml").write_text(build_sitemap(sitemap_pages, alternate_groups, lastmods), encoding="utf-8")
    print(f"✓ {len(languages)} Startadressen, {len(en_subpages)} EN-Unterseiten und sitemap.xml mit {len(sitemap_pages)} Seiten")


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
