#!/usr/bin/env python3
"""Lauscher • Verbindliches Musik- und UI-Glossar (Laden, Prüfen, Auszüge, Warnungen, Abgleich).

Liest i18n/glossary.json als gemeinsame Quelle für Agenten (scripts/context.py --glossary),
die Batch-Übersetzungswerkzeuge (i18n-batch.py, knowledge-batch.py) und den Projekt-Check.
Landet nicht im Browser, Service Worker oder Mobile-Bundle.

Verwendung:
    python3 scripts/glossary.py --check                   # Struktur & Vollständigkeit aller aktiven Sprachen prüfen
    python3 scripts/glossary.py --audit                   # App- und Wissenstexte mit dem Glossar abgleichen
    python3 scripts/glossary.py --audit --lang ur no      # Abgleich nur für einzelne Sprachen
    python3 scripts/glossary.py --lang de en no           # Kompakter Auszug für ausgewählte Sprachen
    python3 scripts/glossary.py --lang de en --category music
    python3 scripts/glossary.py --lang no --json          # Maschinenlesbarer Auszug als JSON

Sprachprofil (languages.<code>):
    status           "active" (Standard) oder "draft": Entwurf einer neuen Sprache, Lücken sind nur Hinweise.
    defaultNotation  "de" oder "intl", muss zu APP_LANGUAGES in i18n.js passen.
    noteNames        Tonnamen je Verwendung: chords, keys, singing (Text) und examples (Liste). Nötig, weil
                     Akkorde, Tonarten und Tonsilben in vielen Sprachen verschiedene Systeme nutzen (Japanisch: C, ハ長調, ド).
    avoid            Ausdrücke, die in der ganzen Sprache falsch sind, z. B. die falsche Anrede („vous“, „*ez“).
    allow            Reguläre Ausdrücke für Stellen, an denen ein solcher Ausdruck richtig ist (Liedtitel, „chez“).

Begriff (terms.<key>):
    translations     Verbindliche Übersetzung je Sprache.
    variants         Zusätzlich erlaubte Formen je Sprache (Kurzform, anderer Zusammenhang).
    sharedWith       Andere Begriffe, die in dieser Sprache bewusst gleich heißen. Ohne Eintrag ist das ein Fehler.
    avoid            Falsche Ausdrücke je Sprache. „*“ steht für beliebige Buchstaben: „moduser*“, „вступн* тон*“.
    allow            Reguläre Ausdrücke je Sprache für Stellen, an denen ein avoid-Ausdruck richtig ist.
    exceptions       Erklärung dazu in Worten.

Nur Python-Standardbibliothek.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
import unicodedata
from pathlib import Path
from typing import Iterable, Optional

ROOT = Path(__file__).resolve().parent.parent
GLOSSARY_REL = "i18n/glossary.json"
VALID_CATEGORIES = ("ui", "music")
VALID_DIRS = ("ltr", "rtl")
VALID_NOTATIONS = ("de", "intl")
REQUIRED_LANG_FIELDS = ("name", "htmlLang", "dir", "defaultNotation", "tone", "brand", "notes")
LANG_TUPLE_RE = re.compile(r"^LANGUAGES\s*=\s*\(([^)]+)\)", re.M)

GLOSSARY_VERSION = 2
VALID_STATUS = ("active", "draft")
NOTE_NAME_FIELDS = ("chords", "keys", "singing")

# Schriften ohne Leerzeichen zwischen Wörtern (Chinesisch, Japanisch, Thai, Laotisch, Khmer, Birmanisch) und Koreanisch,
# das Partikeln direkt anhängt. Dort gibt es keine Wortgrenze, die man prüfen könnte.
_NO_BOUNDARY_RE = re.compile(
    "[\u0e00-\u0eff\u1000-\u109f\u1100-\u11ff\u1780-\u17ff\u3005-\u3007\u3040-\u30ff\u3130-\u318f"
    "\u31f0-\u31ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af\uf900-\ufaff\U00020000-\U000323af]"
)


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


def canonical_lang(code: str, known: Iterable[str]) -> str:
    """Findet den Sprachcode unabhängig von Groß-/Kleinschreibung und „_“ (zh-hans, ZH_Hans → zh-Hans)."""
    clean = str(code).strip().replace("_", "-")
    return next((lang for lang in known if lang.lower() == clean.lower()), clean)


def missing_profiles(glossary: dict, langs: Iterable[str]) -> list[str]:
    """Sprachen ohne Profil im Glossar. Übersetzungswerkzeuge müssen das melden, statt still weiterzumachen."""
    known = glossary.get("languages") or {}
    return [lang for lang in langs if canonical_lang(lang, known) not in known]


def warn_missing_profiles(glossary: dict, langs: Iterable[str]) -> list[str]:
    missing = missing_profiles(glossary, langs)
    if missing:
        print(f"⚠ Kein Glossar für: {', '.join(missing)}. Zuerst Sprachprofil und Begriffe in {GLOSSARY_REL} festlegen.",
              file=sys.stderr)
    return missing


def app_language_settings(root: Path = ROOT) -> dict[str, dict[str, str]]:
    """Liest htmlLang, dir und defaultNotation aus APP_LANGUAGES in i18n.js."""
    path = Path(root) / "i18n.js"
    if not path.is_file():
        return {}
    text = path.read_text(encoding="utf-8")
    start = text.find("APP_LANGUAGES")
    result = {}
    for m in re.finditer(r'^\s*"?([a-z]{2,3}(?:-[a-zA-Z0-9]+)?)"?\s*:\s*(?:Object\.freeze\()?\{([^{}]*)\}', text[start:] if start >= 0 else "", re.M):
        fields = dict(re.findall(r'(\w+)\s*:\s*"([^"]*)"', m.group(2)))
        if "defaultNotation" in fields and m.group(1) not in result:
            result[m.group(1)] = fields
    return result


def _check_lang_lists(errors: list[str], where: str, value: object) -> dict[str, list[str]]:
    """Prüft ein Objekt „Sprache → Liste nicht-leerer Strings“ und gibt nur die gültigen Einträge zurück."""
    if value is None:
        return {}
    if not isinstance(value, dict):
        errors.append(f"{GLOSSARY_REL}: {where} muss ein Objekt sein.")
        return {}
    valid = {}
    for lang, items in value.items():
        if not isinstance(items, list) or not items or any(not _is_nonempty_str(x) for x in items):
            errors.append(f"{GLOSSARY_REL}: {where}.{lang} muss eine Liste nicht-leerer Strings sein.")
        else:
            valid[lang] = items
    return valid


def _check_patterns(errors: list[str], where: str, patterns: Iterable[str]) -> None:
    for pattern in patterns:
        try:
            re.compile(pattern)
        except re.error as exc:
            errors.append(f"{GLOSSARY_REL}: {where} enthält einen ungültigen Ausdruck '{pattern}': {exc}")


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

    if data.get("version") != GLOSSARY_VERSION:
        errors.append(f"{GLOSSARY_REL}: Feld 'version' muss {GLOSSARY_VERSION} sein.")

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

    drafts = {lang for lang, meta in languages.items() if isinstance(meta, dict) and meta.get("status") == "draft"}

    def push_lang(lang: str, msg: str) -> None:
        if lang in drafts or (allow_missing_targets and lang not in ("de", "en")):
            warnings.append(msg)
        else:
            errors.append(msg)

    for lang in expected_langs:
        if lang not in languages:
            push_lang(lang, f"{GLOSSARY_REL}: Sprachprofil für aktive Sprache '{lang}' fehlt unter 'languages'.")
        elif lang in drafts:
            errors.append(f"{GLOSSARY_REL}: languages.{lang} ist in der App aktiv, steht hier aber noch als Entwurf (status 'draft').")

    app_settings = app_language_settings(root)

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
        if meta.get("status", "active") not in VALID_STATUS:
            errors.append(f"{GLOSSARY_REL}: languages.{lang}.status muss in {VALID_STATUS} liegen.")
        names = meta.get("noteNames")
        if not isinstance(names, dict):
            errors.append(f"{GLOSSARY_REL}: languages.{lang}.noteNames fehlt (Tonnamen für {', '.join(NOTE_NAME_FIELDS)} und examples).")
        else:
            for field in NOTE_NAME_FIELDS:
                if not _is_nonempty_str(names.get(field)):
                    errors.append(f"{GLOSSARY_REL}: languages.{lang}.noteNames.{field} fehlt oder ist leer.")
            _check_lang_lists(errors, f"languages.{lang}.noteNames", {"examples": names.get("examples")})
        lang_lists = _check_lang_lists(errors, f"languages.{lang}", {f: meta[f] for f in ("avoid", "allow") if f in meta})
        _check_patterns(errors, f"languages.{lang}.allow", lang_lists.get("allow", []))
        for field in ("htmlLang", "dir", "defaultNotation"):
            in_app = app_settings.get(lang, {}).get(field)
            if in_app and meta.get(field) != in_app:
                errors.append(f"{GLOSSARY_REL}: languages.{lang}.{field} ist '{meta.get(field)}', in i18n.js aber '{in_app}'.")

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

        lists = {field: _check_lang_lists(errors, f"terms.{key}.{field}", entry.get(field))
                 for field in ("variants", "sharedWith", "avoid", "allow")}
        for lang, items in lists["avoid"].items():
            allowed_forms = [str(translations.get(lang, "")), *lists["variants"].get(lang, [])]
            for bad in items:
                clash = next((form for form in allowed_forms if form.strip() and _find_spans(bad, form)), None)
                if clash:
                    errors.append(
                        f"{GLOSSARY_REL}: terms.{key} in '{lang}' widerspricht sich "
                        f"('{bad}' steht in avoid, trifft aber die erlaubte Form '{clash}')."
                    )
        for lang, patterns in lists["allow"].items():
            _check_patterns(errors, f"terms.{key}.allow.{lang}", patterns)
        for lang, others in lists["sharedWith"].items():
            for other in others:
                if other not in terms:
                    errors.append(f"{GLOSSARY_REL}: terms.{key}.sharedWith.{lang} verweist auf unbekannten Begriff '{other}'.")

        exceptions_map = entry.get("exceptions")
        if exceptions_map is not None:
            if not isinstance(exceptions_map, dict) or any(
                not _is_nonempty_str(k) or not _is_nonempty_str(v) for k, v in exceptions_map.items()
            ):
                errors.append(f"{GLOSSARY_REL}: terms.{key}.exceptions muss ein Objekt aus nicht-leeren Strings sein.")

    # Kein verbindlicher Begriff darf einen Ausdruck enthalten, den ein anderer Eintrag verbietet
    for key, entry in terms.items():
        if not isinstance(entry, dict) or not isinstance(entry.get("translations"), dict):
            continue
        for lang, value in entry["translations"].items():
            if _is_nonempty_str(value):
                for hit in find_avoid_warnings(data, lang, value):
                    if f"({key}" not in hit:
                        errors.append(f"{GLOSSARY_REL}: terms.{key}.translations.{lang} '{value}': {hit}")

    # Zwei Begriffe dürfen in einer Sprache nur dann gleich heißen, wenn das bewusst eingetragen ist
    for lang in languages:
        seen: dict[str, list[str]] = {}
        for key, entry in terms.items():
            value = (entry.get("translations") or {}).get(lang) if isinstance(entry, dict) else None
            if _is_nonempty_str(value):
                seen.setdefault(_normalize(value).strip(" !¡"), []).append(key)
        for value, keys in seen.items():
            for pos, key in enumerate(keys):
                for other in keys[:pos]:
                    if other not in _lang_items(terms[key], "sharedWith", lang) and key not in _lang_items(terms[other], "sharedWith", lang):
                        push_lang(lang, f"{GLOSSARY_REL}: '{value}' steht in '{lang}' für {other} und {key}. "
                                        f"Unterscheiden oder bewusst unter terms.{key}.sharedWith.{lang} eintragen.")

    return errors, warnings, stats


def _lang_items(entry: dict, field: str, lang: str) -> list[str]:
    value = entry.get(field)
    items = value.get(lang) if isinstance(value, dict) else None
    return items if isinstance(items, list) else []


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
        clean = canonical_lang(lang, glossary.get("languages") or {})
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
                "noteNames": meta.get("noteNames", {}),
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
        for field in ("variants", "avoid", "exceptions"):
            values = entry.get(field) or {}
            selected = {lang: values[lang] for lang in ordered if values.get(lang)}
            if selected:
                compact_entry[field] = selected
        sub_terms[key] = compact_entry

    return {"languages": sub_langs, "terms": sub_terms}


_QUOTED_RE = re.compile(r"„([^„“]{3,60})“|‚([^‚‘]{3,60})‘|<strong>([^<]{3,60})</strong>")


def official_labels(root: Path, texts: Iterable[str], langs: Iterable[str]) -> dict[str, dict[str, object]]:
    """Schon vorhandene Übersetzungen von Beschriftungen, die in neuen deutschen Texten zitiert werden.

    Steht in einem Text „Schlussarten“, soll die Übersetzung den Namen der Übung nehmen, den die App dort schon zeigt.
    """
    quoted = {next(filter(None, m)).strip(" :.") for text in texts if isinstance(text, str) for m in _QUOTED_RE.findall(text)}
    if not quoted:
        return {}
    dist = Path(root) / "i18n" / "dist"
    german = _load_pack(dist / "lang-de.js").get("staticStrings") or {}
    static_keys: dict[str, list[str]] = {}
    for key, value in german.items():
        if value in quoted:
            static_keys.setdefault(value, []).append(key)
    result: dict[str, dict[str, object]] = {}
    for lang in langs:
        pack = _load_pack(dist / f"lang-{lang}.js")
        static, phrases = pack.get("staticStrings") or {}, pack.get("phrases") or {}
        for label in sorted(quoted):
            found = [phrases.get(label), *(static.get(key) for key in static_keys.get(label, []))]
            forms = list(dict.fromkeys(form for form in found if _is_nonempty_str(form)))
            if forms:
                result.setdefault(label, {})[lang] = forms[0] if len(forms) == 1 else forms
    return result


def glossary_for_batch(root: Path, langs: Iterable[str], texts: Iterable[str]) -> Optional[dict]:
    """Glossar-Auszug für einen Übersetzungsauftrag. Meldet Sprachen ohne Profil, statt sie still wegzulassen."""
    langs = list(dict.fromkeys(langs))
    if not langs or not glossary_path(root).is_file():
        return None
    try:
        data = load_glossary(root)
    except (OSError, ValueError) as exc:
        print(f"⚠ Glossar nicht lesbar, Auftrag ohne Glossar: {exc}", file=sys.stderr)
        return None
    result = subset_for_languages(data, langs)
    missing = warn_missing_profiles(data, langs)
    if missing:
        result["missingProfiles"] = missing
    labels = official_labels(root, texts, langs)
    if labels:
        result["labels"] = labels
    return result


def format_glossary_text(
    glossary: dict,
    langs: Optional[Iterable[str]] = None,
    *,
    categories: Optional[Iterable[str]] = None,
) -> str:
    """Formatiert einen kompakten, token-sparsamen Glossar-Auszug für Agenten."""
    all_langs = list((glossary.get("languages") or {}).keys())
    requested = [canonical_lang(l, all_langs) for l in (langs or []) if str(l).strip()]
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
            names = meta.get("noteNames") or {}
            if names:
                lines.append(f"  Tonnamen: Akkorde: {names.get('chords', '')} | Tonarten: {names.get('keys', '')} | "
                             f"Singen: {names.get('singing', '')} | Beispiele: {', '.join(names.get('examples') or [])}")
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
            if entry.get("variants"):
                extras.append("Auch: " + ", ".join(f"{l}={','.join(vals)}" for l, vals in entry["variants"].items()))
            if entry.get("avoid"):
                av = ", ".join(f"{l}={','.join(vals)}" for l, vals in entry["avoid"].items())
                extras.append(f"Vermeiden: {av}")
            if entry.get("exceptions"):
                ex = "; ".join(f"{l}: {txt}" for l, txt in entry["exceptions"].items())
                extras.append(f"Ausnahmen: {ex}")
            suffix = f"  [{' | '.join(extras)}]" if extras else ""
            lines.append(f"- {key}: {pairs}{suffix}")
            if entry.get("note"):
                lines.append(f"  {entry['note']}")

    return "\n".join(lines)


_NORMALIZE_STRIP_RE = re.compile("[\u0307\u064b-\u065f\u0670\u200b-\u200f\u2060-\u2069\u00ad]")
_HTML_TAG_RE = re.compile(r"<[^>]+>")
_WS_RE = re.compile(r"\s+")
_STRING_RE = re.compile(r'"(?:[^"\\]|\\.)*"')
_WORD_CHAR_RE = re.compile(r"\w")


def _normalize(text: str) -> str:
    """Gleicht Schreibvarianten an: Breitformen (NFKC), Groß-/Kleinschreibung (auch türkisches İ), unsichtbare
    Richtungszeichen und arabische Vokalzeichen, die mal gesetzt sind und mal nicht."""
    folded = unicodedata.normalize("NFKC", text).casefold()
    return _NORMALIZE_STRIP_RE.sub("", folded)


def _compile_needle(needle: str) -> Optional[tuple[re.Pattern, tuple[str, ...], bool, bool]]:
    clean = _normalize(needle.strip())
    core = clean.strip("*")
    if not core.strip():
        return None
    parts = clean.split("*")
    # Wortgrenzen nur, wo die Schrift welche hat und kein „*“ steht
    need_left = bool(core[0].isalnum() and not _NO_BOUNDARY_RE.match(core[0]))
    right = r"(?!\w)" if core[-1].isalnum() and not _NO_BOUNDARY_RE.match(core[-1]) else ""
    # Kein führendes (?<!\w) im Regex: So nutzt Python-re den C-Fastpath für literale Präfixe.
    # Führendes „*“ (z. B. „*ez“) startet ab dem ersten literalen Teil und erweitert links bis zur Wortgrenze.
    expand_left = bool(clean.startswith("*") and need_left)
    check_left = bool(need_left and not expand_left)
    match_parts = parts[1:] if expand_left else parts
    body = r"\w*".join(re.escape(part) for part in match_parts)
    literals = tuple(sorted((p for p in parts if p), key=len, reverse=True))
    return re.compile(body + right), literals, check_left, expand_left


_NEEDLES: dict[str, Optional[tuple[re.Pattern, tuple[str, ...], bool, bool]]] = {}
_ALLOW_CACHE: dict[str, re.Pattern] = {}


def _find_spans(needle: str, haystack: str, *, normalized: bool = False) -> list[tuple[int, int]]:
    if needle not in _NEEDLES:
        _NEEDLES[needle] = _compile_needle(needle)
    compiled = _NEEDLES[needle]
    if not compiled:
        return []
    pattern, literals, check_left, expand_left = compiled
    target = haystack if normalized else _normalize(haystack)
    for lit in literals:
        if lit not in target:
            return []
    if not check_left and not expand_left:
        return [m.span() for m in pattern.finditer(target)]
    spans: list[tuple[int, int]] = []
    if check_left:
        pos = 0
        while True:
            m = pattern.search(target, pos)
            if m is None:
                break
            s, e = m.span()
            if s > 0 and _WORD_CHAR_RE.match(target[s - 1]):
                pos = s + 1
                continue
            spans.append((s, e))
            pos = e if e > s else s + 1
        return spans
    for m in pattern.finditer(target):
        s, e = m.span()
        while s > 0 and _WORD_CHAR_RE.match(target[s - 1]):
            s -= 1
        if not spans or s >= spans[-1][1]:
            spans.append((s, e))
    return spans


def _forbidden_hits(needle: str, text: str, allow: Iterable[str]) -> list[tuple[int, int]]:
    """Treffer eines avoid-Ausdrucks in normalisiertem Text, ohne die ausdrücklich erlaubten Stellen."""
    spans = _find_spans(needle, text, normalized=True)
    if not spans:
        return []
    allow_list = tuple(allow)
    if not allow_list:
        return spans
    compiled_allows = []
    for pattern in allow_list:
        compiled = _ALLOW_CACHE.get(pattern)
        if compiled is None:
            compiled = re.compile(unicodedata.normalize("NFKC", pattern), re.I)
            _ALLOW_CACHE[pattern] = compiled
        compiled_allows.append(compiled)
    # Bei großen Blobs nur die betroffenen Zeilen gegen allow-Muster prüfen (statt den gesamten Blob zu scannen).
    if "\n" in text and len(text) > 4096:
        out: list[tuple[int, int]] = []
        line_cache: dict[tuple[int, int], list[tuple[int, int]]] = {}
        for s, e in spans:
            ls = text.rfind("\n", 0, s) + 1
            le = text.find("\n", e)
            if le < 0:
                le = len(text)
            key = (ls, le)
            allowed = line_cache.get(key)
            if allowed is None:
                chunk = text[ls:le]
                allowed = [(ls + m.start(), ls + m.end()) for cp in compiled_allows for m in cp.finditer(chunk)]
                line_cache[key] = allowed
            if not any(a <= s and e <= b for a, b in allowed):
                out.append((s, e))
        return out
    allowed = [m.span() for cp in compiled_allows for m in cp.finditer(text)]
    return [(s, e) for s, e in spans if not any(a <= s and e <= b for a, b in allowed)]


def find_avoid_warnings(glossary: dict, lang: str, text: str) -> list[str]:
    """Prüft einen übersetzten Text sanft gegen explizite 'avoid'-Regeln des Glossars.

    Gibt nur Hinweise zurück (kein harter Fehler), damit Sonderkontexte nie blockiert werden.
    """
    if not glossary or not _is_nonempty_str(text):
        return []
    languages = glossary.get("languages") or {}
    lang = canonical_lang(lang, languages)
    clean = _normalize(text)
    hits: list[str] = []
    profile = languages.get(lang) or {}
    for bad in profile.get("avoid") or []:
        if _forbidden_hits(bad, clean, profile.get("allow") or ()):
            hits.append(f"vermeidbarer Ausdruck '{bad}' (siehe Sprachprofil {lang} in {GLOSSARY_REL})")
    for key, entry in (glossary.get("terms") or {}).items():
        for bad in _lang_items(entry, "avoid", lang):
            if _forbidden_hits(bad, clean, _lang_items(entry, "allow", lang)):
                preferred = (entry.get("translations") or {}).get(lang, "")
                pref_hint = f" → bevorzugt '{preferred}'" if preferred else ""
                exc = (entry.get("exceptions") or {}).get(lang)
                exc_hint = f" (Ausnahmen: {exc})" if exc else ""
                hits.append(f"vermeidbarer Ausdruck '{bad}' ({key}{pref_hint}){exc_hint}")
    return hits


# ---------- Abgleich mit den App-Texten ----------

_TR_CALL_RE = re.compile(r'\bt[rf]\(\s*("(?:[^"\\\n]|\\.)*")\s*,\s*("(?:[^"\\\n]|\\.)*")')


def _load_pack(path: Path) -> dict:
    """Liest ein erzeugtes Sprachpaket (i18n/dist/lang-xx.js), dessen Inhalt reines JSON ist."""
    if not path.is_file():
        return {}
    text = path.read_text(encoding="utf-8")
    m = re.search(r'registerCompiledLanguagePack\("[^"]+",', text)
    return json.JSONDecoder().raw_decode(text, m.end())[0] if m else {}


def _pack_strings(value: object) -> Iterable[str]:
    if isinstance(value, str):
        yield value
    elif isinstance(value, dict):
        for item in value.values():
            yield from _pack_strings(item)
    elif isinstance(value, list):
        for item in value:
            yield from _pack_strings(item)


def _app_source_paths(root: Path) -> list[Path]:
    js_dir = root / "js"
    js_files = sorted(js_dir.glob("*.js")) if js_dir.is_dir() else []
    return [p for p in (*js_files, root / "app.js", root / "i18n.js", root / "knowledge.js") if p.is_file()]


def _scan_inline_sources(root: Path, langs: Iterable[str]) -> tuple[dict[str, str], dict[str, list[str]]]:
    """Liest die App-Quellen einmal ein und extrahiert DE/EN-Paare aus tr()/tf() sowie inline { lang: "…" }-Texte."""
    lang_list = list(dict.fromkeys(langs))
    pairs: dict[str, str] = {}
    by_lang: dict[str, list[str]] = {lang: [] for lang in lang_list}
    inline_re = (
        re.compile(r'(?:^|[^\w-])"?(' + "|".join(re.escape(l) for l in sorted(lang_list, key=len, reverse=True)) + r')"?:\s*("(?:[^"\\\n]|\\.)*")')
        if lang_list else None
    )
    for path in _app_source_paths(root):
        text = path.read_text(encoding="utf-8")
        for de, en in _TR_CALL_RE.findall(text):
            try:
                pairs[json.loads(de)] = json.loads(en)
            except ValueError:
                continue
        if inline_re is not None:
            for lang, raw in inline_re.findall(text):
                try:
                    by_lang[lang].append(json.loads(raw))
                except ValueError:
                    continue
    return pairs, by_lang


def _inline_pairs(root: Path) -> dict[str, str]:
    """DE/EN-Paare aus tr()/tf()-Aufrufen, die nur im Code stehen."""
    return _scan_inline_sources(root, ())[0]


def _inline_translations(root: Path, lang: str) -> list[str]:
    """Übersetzungen, die als { fr: "…" } direkt im Code stehen und in keinem Sprachpaket landen."""
    return _scan_inline_sources(root, (lang,))[1].get(lang, [])


# Griechische Großschreibung verliert die Akzente (Ελάσσονα → ΕΛΑΣΣΟΝΑ), im Vergleich zählen sie deshalb nicht.
_GREEK_ACCENTS = str.maketrans("άέήίόύώΐΰ", "αεηιουωϊϋ")


def _label(text: str) -> str:
    plain = _HTML_TAG_RE.sub("", _normalize(text)).translate(_GREEK_ACCENTS)
    return _WS_RE.sub(" ", plain).strip(" .:!¡")


def _same_word(form: str, label: str) -> bool:
    """Übersetzung passt, wenn die Form vorkommt oder ihr Wortstamm (Beugung, Artikel, Zusatz in Klammern)."""
    form = _label(form)
    if form in label or form.removeprefix("ال") in label:  # Arabisch mit und ohne Artikel
        return True
    words = form.split()
    return all(len(w) > 4 and w[: max(4, len(w) - 2)] in label for w in words)


def audit_app_texts(root: Path = ROOT, langs: Optional[Iterable[str]] = None) -> list[str]:
    """Gleicht App- und Wissenstexte mit dem Glossar ab.

    1. avoid-Ausdrücke in allen Texten einer Sprache.
    2. Beschriftungen, deren deutscher Text genau ein Glossarbegriff ist, müssen ihn (oder eine variants-Form) verwenden.
    """
    root = Path(root)
    glossary = load_glossary(root)
    known = glossary.get("languages") or {}
    terms = glossary.get("terms") or {}
    selected = [canonical_lang(l, known) for l in langs] if langs else list(known)
    findings: list[str] = []
    dist = root / "i18n" / "dist"
    german = _load_pack(dist / "lang-de.js").get("staticStrings") or {}
    inline, inline_by_lang = _scan_inline_sources(root, selected)
    by_german: dict[str, list[str]] = {}
    for key, entry in terms.items():
        by_german.setdefault(_label((entry.get("translations") or {}).get("de", "")), []).append(key)
    source_keys_cache: dict[str, Optional[list[str]]] = {}
    english_file = root / "knowledge" / "dist" / "knowledge-en.js"
    english = set(_STRING_RE.findall(english_file.read_text(encoding="utf-8"))) if english_file.is_file() else set()

    for lang in selected:
        pack = _load_pack(dist / f"lang-{lang}.js")
        texts = list(_pack_strings(pack))
        if lang in ("de", "en"):
            texts += list(inline.keys() if lang == "de" else inline.values())
        knowledge = root / "knowledge" / "dist" / f"knowledge-{lang}.js"
        if knowledge.is_file():
            code = knowledge.read_text(encoding="utf-8")
            if lang not in ("de", "en"):
                # Offene Übersetzungen stehen dort auf Englisch, die meldet knowledge-batch.py
                code = _STRING_RE.sub(lambda m: '""' if m.group() in english else m.group(), code)
            texts += [line for line in code.splitlines() if line.strip()]
        texts += inline_by_lang.get(lang, ())
        profile = known.get(lang) or {}
        rules = [(bad, "Sprachprofil", profile.get("allow") or ()) for bad in profile.get("avoid") or []]
        rules += [(bad, key, _lang_items(entry, "allow", lang)) for key, entry in terms.items() for bad in _lang_items(entry, "avoid", lang)]
        blob = _normalize("\n".join(dict.fromkeys(texts)))
        for bad, source, allow in rules:
            hits = _forbidden_hits(bad, blob, allow)
            if hits:
                start, end = hits[0]
                sample = _WS_RE.sub(" ", blob[max(0, start - 40):end + 40]).strip()
                findings.append(f"[{lang}] „{bad}“ ({source}) kommt {len(hits)}-mal vor, z. B. „… {sample} …“")

        if lang == "de":
            continue
        pairs = [(german.get(k, ""), v) for k, v in (pack.get("staticStrings") or {}).items() if isinstance(v, str)]
        pairs += [(k, v) for k, v in (pack.get("phrases") or {}).items() if isinstance(v, str)]
        if lang == "en":
            pairs += list(inline.items())
        reported: set[tuple[str, str]] = set()
        for source_text, value in pairs:
            if not source_text:
                continue
            keys = source_keys_cache.get(source_text)
            if keys is None and source_text not in source_keys_cache:
                keys = by_german.get(_label(source_text))
                source_keys_cache[source_text] = keys
            if not keys:
                continue
            forms = [form for key in keys
                     for form in ((terms[key].get("translations") or {}).get(lang, ""), *_lang_items(terms[key], "variants", lang)) if form]
            label = _label(value)
            if forms and not any(_same_word(form, label) for form in forms) and (keys[0], label) not in reported:
                reported.add((keys[0], label))
                findings.append(f"[{lang}] „{source_text}“ heißt in der App „{value}“, im Glossar „{forms[0]}“ ({keys[0]})")
    return findings


def main(argv: Optional[list[str]] = None) -> int:
    parser = argparse.ArgumentParser(description="Prüft und liest das verbindliche Lauscher-Glossar (i18n/glossary.json).")
    parser.add_argument("--root", type=Path, default=ROOT, help="Projektordner (Standard: Repo-Wurzel)")
    parser.add_argument("--check", action="store_true", help="Struktur und Vollständigkeit prüfen")
    parser.add_argument("--audit", action="store_true", help="App- und Wissenstexte mit dem Glossar abgleichen (mit --lang eingrenzbar)")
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

    if args.audit:
        findings = audit_app_texts(root, args.lang)
        for finding in findings:
            print(f"⚠ {finding}")
        print(f"{'⚠' if findings else '✓'} Glossar-Abgleich: {len(findings)} Abweichung(en) in den App-Texten.")
        return 1 if findings else 0

    if args.as_json:
        langs = args.lang or list((data.get("languages") or {}).keys())
        sub = subset_for_languages(data, langs, categories=args.category, include_reference=bool(args.lang))
        print(json.dumps(sub, ensure_ascii=False, indent=2))
        return 0

    print(format_glossary_text(data, langs=args.lang, categories=args.category))
    return 0


if __name__ == "__main__":
    sys.exit(main())
