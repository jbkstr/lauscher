"""
Zerlegt klassische App-Skripte in ihre Anweisungen auf oberster Ebene (Funktionen, Konstanten, Aufrufe).

Grundlage für die Suche nach ungenutzten Namen (check_identifiers.py) und die Verschiebe-Prüfung (check-moves.py).
Bewusst ohne JS-Parser: Eine Anweisung beginnt in Spalte 0 auf Klammertiefe 0, so wie der Code überall formatiert ist.
"""

from __future__ import annotations

import re
from dataclasses import dataclass

from check_identifiers import IDENT, strip_js

_START_RE = re.compile(r"[A-Za-z_$(\[\"'`!;]")
_FUNC_RE = re.compile(rf"(?:async\s+)?function\s*\*?\s*({IDENT})")
_CLASS_RE = re.compile(rf"class\s+({IDENT})")
_VAR_RE = re.compile(r"(const|let|var)\s+")
_WORD_RE = re.compile(IDENT)
_COMMENT_LINE_RE = re.compile(r"\s*(?://|/\*|\*)")
_OPEN, _CLOSE = "([{", ")]}"


@dataclass
class Unit:
    """Eine Anweisung auf oberster Ebene."""
    file: str
    line: int  # erste Zeile, ab 1
    kind: str  # function | class | const | let | var | statement
    names: tuple[str, ...]
    text: str  # Quelltext ohne vorangestellten Kommentar
    comment: str  # Kommentar direkt darüber
    code: str  # ohne Kommentare, ohne Inhalt von Texten

    @property
    def lines(self) -> int:
        return self.text.count("\n") + 1

    def words(self) -> set[str]:
        """Alle Wörter außerhalb reiner Kommentarzeilen, auch aus Texten (Namen stehen dort z. B. in Tabellen)."""
        body = "\n".join(ln for ln in self.text.split("\n") if not _COMMENT_LINE_RE.match(ln))
        return set(_WORD_RE.findall(self.code)) | set(_WORD_RE.findall(body))


def _declared_names(code: str) -> tuple[str, tuple[str, ...]]:
    m = _FUNC_RE.match(code)
    if m:
        return "function", (m.group(1),)
    m = _CLASS_RE.match(code)
    if m:
        return "class", (m.group(1),)
    m = _VAR_RE.match(code)
    if not m:
        return "statement", ()
    # Namen auf Klammertiefe 0: const a = …, b = …; bei Destrukturierung alle Wörter des Musters
    names: list[str] = []
    depth, expect = 0, True
    i = m.end()
    while i < len(code):
        ch = code[i]
        if expect and depth == 0:
            word = _WORD_RE.match(code, i)
            if word:
                names.append(word.group(0))
                expect = False
                i = word.end()
                continue
            if ch in "{[":
                end, d = i, 0
                while end < len(code):
                    d += code[end] in _OPEN
                    d -= code[end] in _CLOSE
                    end += 1
                    if d == 0:
                        break
                names.extend(_WORD_RE.findall(code[i:end]))
                expect = False
                i = end
                continue
        if ch in _OPEN:
            depth += 1
        elif ch in _CLOSE:
            depth -= 1
        elif depth == 0 and ch == ",":
            expect = True
        elif depth == 0 and ch == ";":
            break
        i += 1
    return m.group(1), tuple(names)


def split_units(file: str, src: str) -> list[Unit]:
    """Anweisungen in Dateireihenfolge. Kommentare dazwischen hängen an der folgenden Anweisung."""
    raw = src.split("\n")
    code = strip_js(src).split("\n")
    starts: list[int] = []
    depth = 0
    in_template = False
    for i, line in enumerate(code):
        if depth == 0 and not in_template and _START_RE.match(line):
            starts.append(i)
        for ch in line:
            if ch in _OPEN:
                depth += 1
            elif ch in _CLOSE:
                depth -= 1
        if line.count("`") % 2:
            in_template = not in_template

    units: list[Unit] = []
    prev_end = 0
    for pos, start in enumerate(starts):
        limit = starts[pos + 1] if pos + 1 < len(starts) else len(raw)
        end = limit
        while end > start + 1 and not code[end - 1].strip():
            end -= 1  # Leerzeilen und Kommentare vor der nächsten Anweisung gehören nicht mehr dazu
        kind, names = _declared_names("\n".join(code[start:end]))
        units.append(Unit(
            file=file, line=start + 1, kind=kind, names=names,
            text="\n".join(ln.rstrip() for ln in raw[start:end]),
            comment="\n".join(ln.rstrip() for ln in raw[prev_end:start]).strip("\n"),
            code="\n".join(code[start:end]),
        ))
        prev_end = end
    return units
