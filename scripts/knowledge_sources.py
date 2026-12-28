"""Gemeinsames Quellformat für Wissens-Build und Übersetzungsbatch."""
from dataclasses import dataclass
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
LANGS = ("de", "en", "fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu")
# Absichtlich nur literale Sprachkarten. Renderer oder JS-Ausdrücke nie als Übersetzungen bearbeiten.
START = re.compile(r'\b(text|html)\s*\(\s*\{')
FIELD = re.compile(r'\s*(?:"([a-z]{2})"|([a-z]{2}))\s*:\s*("(?:[^"\\]|\\.)*"|`[^`]*`)\s*(,|(?=\}))')
END = re.compile(r'\s*\}\s*\)')


def source_files(root: Path):
    base = root / "knowledge"
    return sorted(p for p in base.rglob("*.js") if p.relative_to(base).parts[0] != "dist")


@dataclass
class Entry:
    path: Path
    index: int
    start: int
    end: int
    html: bool
    values: dict

    def missing(self):
        return [lang for lang in LANGS[2:] if lang not in self.values]

    def render(self, source, translations):
        indent = re.match(r"[ \t]*", source[source.rfind("\n", 0, self.start) + 1:])[0]
        rows = []
        values = {**self.values, **translations}
        for lang in LANGS:
            if lang in values:
                value = values[lang]
                row = f"{lang}: `{value}`" if self.html else f'"{lang}": ' + json.dumps(value, ensure_ascii=False)
                rows.append(indent + "  " + row)
        return "{\n" + ",\n".join(rows) + "\n" + indent + "}"


def entries(path: Path):
    source = path.read_text(encoding="utf-8")
    pos = index = 0
    while match := START.search(source, pos):
        pos = match.end()
        index += 1
        html = match[1] == "html"
        values = {}
        where = f"{path}:{source.count(chr(10), 0, pos) + 1}"
        while field := FIELD.match(source, pos):
            lang, raw = field[1] or field[2], field[3]
            if lang not in LANGS or lang in values:
                raise ValueError(f"{where}: doppelte oder unbekannte Sprache {lang}")
            if raw.startswith("`"):
                if not html or "\\" in raw or "${" in raw:
                    raise ValueError(f"{where}: nur statische HTML-Vorlagen zulässig")
                value = raw[1:-1]
            else:
                value = json.loads(raw)
            if not value.strip():
                raise ValueError(f"{where}: leerer Text für {lang}")
            values[lang] = value
            pos = field.end()
            if not field[4]:
                break
        end = END.match(source, pos)
        if not end or "de" not in values or "en" not in values:
            raise ValueError(f"{where}: ungültige Sprachkarte, DE und EN sind Pflicht")
        yield Entry(path, index, match.end() - 1, source.index("}", pos) + 1, html, values)
        pos = end.end()
