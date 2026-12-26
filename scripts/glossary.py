#!/usr/bin/env python3
"""Lauscher • Verbindliches Musik- und UI-Glossar (Laden, Prüfen, Auszüge, Warnungen).

Liest i18n/glossary.json als gemeinsame Quelle für Agenten (scripts/context.py --glossary),
die Batch-Übersetzungswerkzeuge (i18n-batch.py, knowledge-batch.py) und den Projekt-Check.
Landet nicht im Browser, Service Worker oder Mobile-Bundle.

Verwendung:
    python3 scripts/glossary.py --check                   # Struktur & Vollständigkeit aller aktiven Sprachen prüfen
    python3 scripts/glossary.py --lang de en no           # Kompakter Auszug für ausgewählte Sprachen
    python3 scripts/glossary.py --lang de en --category music
    python3 scripts/glossary.py --lang no --json          # Maschinenlesbarer Auszug als JSON

Nur Python-Standardbibliothek.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Iterable, Optional

ROOT = Path(__file__).resolve().parent.parent
GLOSSARY_REL = "i18n/glossary.json"
VALID_CATEGORIES = ("ui", "music")
VALID_DIRS = ("ltr", "rtl")
VALID_NOTATIONS = ("de", "intl")
REQUIRED_LANG_FIELDS = ("name", "htmlLang", "dir", "defaultNotation", "tone", "brand", "notes")
LANG_TUPLE_RE = re.compile(r"^LANGUAGES\s*=\s*\(([^)]+)\)", re.M)

# Bekannte erlaubte Wendungen für sonst zu vermeidende Ausdrücke (vermeidet Fehlalarme)
KNOWN_ALLOW_CONTEXTS = {
    ("en", "half step"): (
        re.compile(r"\bhalf[- ]step\s+down\b", re.I),
        re.compile(r"\bwhole\s+and\s+half\s+steps?\b", re.I),
        re.compile(r"\bhalf[- ]step\s+bends?\b", re.I),
    ),
}


def glossary_path(root: Path = ROOT) -> Path:
    return Path(root) / GLOSSARY_REL


def active_languages_from_build(root: Path = ROOT) -> tuple[str, ...]:
    """Liest die aktiven Sprachen direkt aus scripts/build-i18n.py (Single Source of Truth)."""
    build_script = Path(root) / "scripts" / "build-i18n.py"
    if build_script.is_file():
        text = build_script.read_text(encoding="utf-8")
        m = LANG_TUPLE_RE.search(text)
        if m:
            found = tuple(re.findall(r'"([a-z]{2,3}(?:-[a-zA-Z0-9]+)?)"', m.group(1)))
            if found:
                return found
    return ("de", "en")


def load_glossary(root: Path = ROOT) -> dict:
    path = glossary_path(root)
    if not path.is_file():
        raise FileNotFoundError(f"Glossar fehlt: {path}")
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        raise ValueError(f"{GLOSSARY_REL}: JSON-Objekt erwartet.")
    return data


def _is_nonempty_str(val: object) -> bool:
    return isinstance(val, str) and bool(val.strip())


def validate_glossary(
    root: Path = ROOT,
    active_langs: Optional[Iterable[str]] = None,
    *,
    allow_missing_targets: bool = False,
) -> tuple[list[str], list[str], dict]:
    """Prüft i18n/glossary.json auf Struktur, Vollständigkeit und Widerspruchsfreiheit.

    Rückgabe: (errors, warnings, stats).
    """
    errors: list[str] = []
    warnings: list[str] = []
    stats = {"languages": 0, "terms": 0}

    path = glossary_path(root)
    if not path.is_file():
        errors.append(f"Glossar fehlt: {GLOSSARY_REL}")
        return errors, warnings, stats

    try:
        data = load_glossary(root)
    except (OSError, ValueError, json.JSONDecodeError) as exc:
        errors.append(f"{GLOSSARY_REL} konnte nicht gelesen werden: {exc}")
        return errors, warnings, stats

    if data.get("version") != 1:
        errors.append(f"{GLOSSARY_REL}: Feld 'version' muss 1 sein.")

    languages = data.get("languages")
    terms = data.get("terms")
    if not isinstance(languages, dict) or not languages:
        errors.append(f"{GLOSSARY_REL}: Abschnitt 'languages' fehlt oder ist leer.")
        return errors, warnings, stats
    if not isinstance(terms, dict) or not terms:
        errors.append(f"{GLOSSARY_REL}: Abschnitt 'terms' fehlt oder ist leer.")
        return errors, warnings, stats

    stats["languages"] = len(languages)
    stats["terms"] = len(terms)

    expected_langs = tuple(active_langs) if active_langs is not None else active_languages_from_build(root)
    required_langs = list(expected_langs)
    for extra in languages:
        if extra not in required_langs:
            required_langs.append(extra)

    def push_lang(lang: str, msg: str) -> None:
        if allow_missing_targets and lang not in ("de", "en"):
            warnings.append(msg)
        else:
            errors.append(msg)

    for lang in expected_langs:
        if lang not in languages:
            push_lang(lang, f"{GLOSSARY_REL}: Sprachprofil für aktive Sprache '{lang}' fehlt unter 'languages'.")

    for lang, meta in languages.items():
        if not isinstance(meta, dict):
            errors.append(f"{GLOSSARY_REL}: languages.{lang} muss ein Objekt sein.")
            continue
        for field in REQUIRED_LANG_FIELDS:
            if not _is_nonempty_str(meta.get(field)):
                errors.append(f"{GLOSSARY_REL}: languages.{lang}.{field} fehlt oder ist leer.")
        if meta.get("dir") not in VALID_DIRS:
            errors.append(f"{GLOSSARY_REL}: languages.{lang}.dir muss 'ltr' oder 'rtl' sein.")
        if meta.get("defaultNotation") not in VALID_NOTATIONS:
            errors.append(f"{GLOSSARY_REL}: languages.{lang}.defaultNotation muss 'de' oder 'intl' sein.")
        avoid = meta.get("avoid")
        if avoid is not None:
            if not isinstance(avoid, list) or any(not _is_nonempty_str(x) for x in avoid):
                errors.append(f"{GLOSSARY_REL}: languages.{lang}.avoid muss eine Liste nicht-leerer Strings sein.")

    for key, entry in terms.items():
        if not _is_nonempty_str(key) or not isinstance(entry, dict):
            errors.append(f"{GLOSSARY_REL}: Ungültiger Begriffseintrag '{key}'.")
            continue
        cat = entry.get("category")
        if cat not in VALID_CATEGORIES:
            errors.append(f"{GLOSSARY_REL}: terms.{key}.category muss in {VALID_CATEGORIES} liegen (gefunden: {cat!r}).")
        if not _is_nonempty_str(entry.get("note")):
            errors.append(f"{GLOSSARY_REL}: terms.{key}.note fehlt oder ist leer.")

        translations = entry.get("translations")
        if not isinstance(translations, dict):
            errors.append(f"{GLOSSARY_REL}: terms.{key}.translations muss ein Objekt sein.")
            continue

        for lang in required_langs:
            if lang not in translations or not _is_nonempty_str(translations.get(lang)):
                push_lang(lang, f"{GLOSSARY_REL}: terms.{key} fehlt Übersetzung für '{lang}'.")

        for lang, val in translations.items():
            if not _is_nonempty_str(val):
                errors.append(f"{GLOSSARY_REL}: terms.{key}.translations.{lang} darf nicht leer sein.")

        avoid_map = entry.get("avoid")
        if avoid_map is not None:
            if not isinstance(avoid_map, dict):
                errors.append(f"{GLOSSARY_REL}: terms.{key}.avoid muss ein Objekt sein.")
            else:
                for lang, items in avoid_map.items():
                    if not isinstance(items, list) or any(not _is_nonempty_str(x) for x in items):
                        errors.append(f"{GLOSSARY_REL}: terms.{key}.avoid.{lang} muss eine Liste nicht-leerer Strings sein.")
                        continue
                    preferred = str(translations.get(lang, "")).strip().lower()
                    for bad in items:
                        if preferred and bad.strip().lower() == preferred:
                            errors.append(
                                f"{GLOSSARY_REL}: terms.{key} in '{lang}' widerspricht sich "
                                f"(translations='{translations[lang]}' steht auch in avoid)."
                            )

        exceptions_map = entry.get("exceptions")
        if exceptions_map is not None:
            if not isinstance(exceptions_map, dict) or any(
                not _is_nonempty_str(k) or not _is_nonempty_str(v) for k, v in exceptions_map.items()
            ):
                errors.append(f"{GLOSSARY_REL}: terms.{key}.exceptions muss ein Objekt aus nicht-leeren Strings sein.")

    return errors, warnings, stats


def subset_for_languages(
    glossary: dict,
    langs: Iterable[str],
    *,
    categories: Optional[Iterable[str]] = None,
    include_reference: bool = True,
) -> dict:
    """Erstellt einen kompakten Glossar-Auszug nur für die benötigten Sprachen."""
    ordered: list[str] = []
    if include_reference:
        for ref in ("de", "en"):
            if ref not in ordered:
                ordered.append(ref)
    for lang in langs:
        clean = str(lang).strip().lower()
        if clean and clean not in ordered:
            ordered.append(clean)

    cat_filter = {str(c).strip().lower() for c in categories} if categories else None
    all_langs = glossary.get("languages") or {}
    all_terms = glossary.get("terms") or {}

    sub_langs = {}
    for lang in ordered:
        meta = all_langs.get(lang)
        if isinstance(meta, dict):
            compact_meta = {
                "name": meta.get("name", ""),
                "tone": meta.get("tone", ""),
                "defaultNotation": meta.get("defaultNotation", ""),
                "notes": meta.get("notes", ""),
            }
            if meta.get("avoid"):
                compact_meta["avoid"] = list(meta["avoid"])
            sub_langs[lang] = compact_meta

    sub_terms = {}
    for key, entry in all_terms.items():
        if not isinstance(entry, dict):
            continue
        if cat_filter and entry.get("category") not in cat_filter:
            continue
        tr_all = entry.get("translations") or {}
        tr_sub = {lang: tr_all[lang] for lang in ordered if lang in tr_all and _is_nonempty_str(tr_all[lang])}
        if not tr_sub:
            continue
        compact_entry: dict = {
            "category": entry.get("category", ""),
            "note": entry.get("note", ""),
            "translations": tr_sub,
        }
        avoid_all = entry.get("avoid") or {}
        avoid_sub = {lang: list(avoid_all[lang]) for lang in ordered if lang in avoid_all and avoid_all[lang]}
        if avoid_sub:
            compact_entry["avoid"] = avoid_sub
        exc_all = entry.get("exceptions") or {}
        exc_sub = {lang: exc_all[lang] for lang in ordered if lang in exc_all and exc_all[lang]}
        if exc_sub:
            compact_entry["exceptions"] = exc_sub
        sub_terms[key] = compact_entry

    return {"languages": sub_langs, "terms": sub_terms}


def format_glossary_text(
    glossary: dict,
    langs: Optional[Iterable[str]] = None,
    *,
    categories: Optional[Iterable[str]] = None,
) -> str:
    """Formatiert einen kompakten, token-sparsamen Glossar-Auszug für Agenten."""
    all_langs = list((glossary.get("languages") or {}).keys())
    requested = [str(l).strip().lower() for l in (langs or []) if str(l).strip()]
    unknown = [l for l in requested if l not in all_langs]
    selected = [l for l in requested if l in all_langs]

    default_view = not requested
    if default_view:
        selected = [l for l in ("de", "en") if l in all_langs] or all_langs[:2]
    else:
        # Referenzsprache de für schnellen Kontext voranstellen, wenn nicht dabei
        if "de" in all_langs and "de" not in selected:
            selected = ["de", *selected]

    sub = subset_for_languages(
        glossary,
        selected,
        categories=categories,
        include_reference=False,
    )
    lines: list[str] = []
    lines.append(
        f"[{GLOSSARY_REL} · Anzeige: {', '.join(selected)} · {len(sub['terms'])} Begriffe · "
        f"verfügbare Sprachen ({len(all_langs)}): {', '.join(all_langs)}]"
    )
    if unknown:
        lines.append(f"Hinweis: Noch nicht im Glossar angelegt: {', '.join(unknown)} (zuerst in {GLOSSARY_REL} ergänzen).")
    if default_view:
        lines.append("Tipp: Gezielt Zielsprachen abrufen mit --glossary <lang>… (spart Kontext).")

    if sub["languages"]:
        lines.append("")
        lines.append("Sprachprofile:")
        for lang, meta in sub["languages"].items():
            line = f"- {lang} ({meta['name']}, Notation: {meta['defaultNotation']}): {meta['tone']}"
            if meta.get("avoid"):
                line += f" | Vermeiden: {', '.join(meta['avoid'])}"
            lines.append(line)
            if meta.get("notes"):
                lines.append(f"  Hinweise: {meta['notes']}")

    by_cat: dict[str, list[tuple[str, dict]]] = {}
    for key, entry in sub["terms"].items():
        by_cat.setdefault(entry.get("category", "other"), []).append((key, entry))

    cat_titles = {"ui": "UI-Begriffe", "music": "Musiktheorie & Instrumente"}
    for cat in (*VALID_CATEGORIES, *[c for c in by_cat if c not in VALID_CATEGORIES]):
        items = by_cat.get(cat)
        if not items:
            continue
        lines.append("")
        lines.append(f"{cat_titles.get(cat, cat)} ({len(items)}):")
        for key, entry in items:
            pairs = " | ".join(f'{lang}="{entry["translations"][lang]}"' for lang in selected if lang in entry["translations"])
            extras: list[str] = []
            if entry.get("avoid"):
                av = ", ".join(f"{l}={','.join(vals)}" for l, vals in entry["avoid"].items())
                extras.append(f"Vermeiden: {av}")
            if entry.get("exceptions"):
                ex = "; ".join(f"{l}: {txt}" for l, txt in entry["exceptions"].items())
                extras.append(f"Ausnahmen: {ex}")
            suffix = f"  [{' | '.join(extras)}]" if extras else ""
            lines.append(f"- {key}: {pairs}{suffix}")

    return "\n".join(lines)


def _match_word_or_phrase(needle: str, haystack: str) -> bool:
    escaped = re.escape(needle.strip())
    if not escaped:
        return False
    # Wortgrenzen für Buchstaben/Ziffern; bei nicht-alphanumerischen Rändern direkt suchen
    left = r"(?<!\w)" if needle[0].isalnum() else ""
    right = r"(?!\w)" if needle[-1].isalnum() else ""
    return re.search(left + escaped + right, haystack, re.I) is not None


def _is_allowed_context(lang: str, needle: str, text: str) -> bool:
    patterns = KNOWN_ALLOW_CONTEXTS.get((lang, needle.lower()), ())
    if not patterns:
        return False
    # Wenn jedes Vorkommen von needle in text innerhalb eines erlaubten Musters liegt, nicht warnen
    escaped = re.escape(needle.strip())
    left = r"(?<!\w)" if needle[0].isalnum() else ""
    right = r"(?!\w)" if needle[-1].isalnum() else ""
    allowed_spans: list[tuple[int, int]] = []
    for pat in patterns:
        for m in pat.finditer(text):
            allowed_spans.append((m.start(), m.end()))
    if not allowed_spans:
        return False
    for m in re.finditer(left + escaped + right, text, re.I):
        if not any(s <= m.start() and m.end() <= e for s, e in allowed_spans):
            return False
    return True


def find_avoid_warnings(glossary: dict, lang: str, text: str) -> list[str]:
    """Prüft einen übersetzten Text sanft gegen explizite 'avoid'-Regeln des Glossars.

    Gibt nur Hinweise zurück (kein harter Fehler), damit Sonderkontexte nie blockiert werden.
    """
    if not glossary or not _is_nonempty_str(text):
        return []
    clean_lang = str(lang).strip().lower()
    hits: list[str] = []
    seen: set[tuple[str, str]] = set()

    lang_meta = (glossary.get("languages") or {}).get(clean_lang) or {}
    for bad in lang_meta.get("avoid") or []:
        if _match_word_or_phrase(bad, text) and not _is_allowed_context(clean_lang, bad, text):
            sig = ("lang", bad.lower())
            if sig not in seen:
                seen.add(sig)
                hits.append(f"vermeidbarer Ausdruck '{bad}' (siehe Sprachprofil {clean_lang} in {GLOSSARY_REL})")

    for key, entry in (glossary.get("terms") or {}).items():
        avoid_list = ((entry.get("avoid") or {}).get(clean_lang)) or []
        preferred = (entry.get("translations") or {}).get(clean_lang, "")
        for bad in avoid_list:
            if _match_word_or_phrase(bad, text) and not _is_allowed_context(clean_lang, bad, text):
                sig = (key, bad.lower())
                if sig not in seen:
                    seen.add(sig)
                    pref_hint = f" → bevorzugt '{preferred}'" if preferred else ""
                    exc = (entry.get("exceptions") or {}).get(clean_lang)
                    exc_hint = f" (Ausnahmen: {exc})" if exc else ""
                    hits.append(f"vermeidbarer Ausdruck '{bad}' ({key}{pref_hint}){exc_hint}")

    return hits


def main(argv: Optional[list[str]] = None) -> int:
    parser = argparse.ArgumentParser(description="Prüft und liest das verbindliche Lauscher-Glossar (i18n/glossary.json).")
    parser.add_argument("--root", type=Path, default=ROOT, help="Projektordner (Standard: Repo-Wurzel)")
    parser.add_argument("--check", action="store_true", help="Struktur und Vollständigkeit prüfen")
    parser.add_argument("--dev", action="store_true", help="Bei --check: fehlende Zielsprachen nur als Hinweis werten")
    parser.add_argument("--lang", nargs="+", metavar="CODE", help="Nur diese Sprache(n) ausgeben (z. B. de en no)")
    parser.add_argument("--category", action="append", choices=VALID_CATEGORIES, help="Auf Kategorie filtern (ui oder music)")
    parser.add_argument("--json", dest="as_json", action="store_true", help="Auszug als kompaktes JSON ausgeben")
    args = parser.parse_args(argv)

    root = args.root.resolve()

    if args.check:
        errors, warnings, stats = validate_glossary(root, allow_missing_targets=args.dev)
        for w in warnings:
            print(f"⚠ {w}")
        if errors:
            for e in errors:
                print(f"✗ {e}", file=sys.stderr)
            return 1
        print(f"✓ Glossar gültig ({GLOSSARY_REL}: {stats['languages']} Sprachen, {stats['terms']} Begriffe).")
        return 0

    try:
        data = load_glossary(root)
    except (OSError, ValueError, json.JSONDecodeError) as exc:
        print(f"✗ {exc}", file=sys.stderr)
        return 1

    if args.as_json:
        langs = args.lang or list((data.get("languages") or {}).keys())
        sub = subset_for_languages(data, langs, categories=args.category, include_reference=bool(args.lang))
        print(json.dumps(sub, ensure_ascii=False, indent=2))
        return 0

    print(format_glossary_text(data, langs=args.lang, categories=args.category))
    return 0


if __name__ == "__main__":
    sys.exit(main())
