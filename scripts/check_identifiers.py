#!/usr/bin/env python3
"""
Statische Prüfung auf Namen, die es im gemeinsamen globalen Scope nicht gibt (leichtgewichtiges „no-undef“).

Alle Skripte teilen sich einen globalen Scope und rufen sich gegenseitig auf. Ein Tippfehler oder eine
umbenannte Funktion fällt deshalb erst zur Laufzeit auf (ReferenceError) – oder gar nicht, wenn der Aufruf
hinter `typeof name === "function"` steckt. Diese Prüfung findet beides ohne npm/ESLint:

  1. Aufrufe `name(...)` bzw. `new Name(...)`, deren Name nirgends deklariert ist
  2. `typeof name === "function"`-Guards auf Namen, die nirgends deklariert sind
  3. Zuweisungen `name = …` an Namen, die nirgends deklariert sind (versehentliche implizite Globale,
     mit "use strict" ein ReferenceError)

Bewusst grob: Ein Name gilt als deklariert, sobald er in irgendeiner Datei als Funktion, Variable, Klasse,
Parameter oder Destrukturierung vorkommt. Das übersieht seltene Fälle, meldet dafür praktisch nie falsch.

Dazu kommen tote DOM-IDs (find_dead_dom_ids) und Namen auf oberster Ebene, die niemand mehr benutzt
(find_unused_globals).

Nutzung: von scripts/check-project.py aufgerufen (check_undefined_identifiers) oder direkt:
    python3 scripts/check_identifiers.py
"""

from __future__ import annotations

from bisect import bisect_right
import re
import sys
from pathlib import Path

# JS-Schlüsselwörter, die vor „(“ stehen können
JS_KEYWORDS = {
    "if", "for", "while", "switch", "catch", "function", "return", "typeof", "new", "delete", "void",
    "await", "yield", "with", "in", "of", "instanceof", "do", "else", "try", "finally", "throw", "case",
    "super", "this", "import", "class", "extends", "const", "let", "var", "async", "get", "set", "static",
}

# Globale Namen der Laufzeit (JavaScript-Standard & Browser-APIs)
KNOWN_GLOBALS = {
    # JavaScript
    "Array", "ArrayBuffer", "BigInt", "Boolean", "DataView", "Date", "Error", "EvalError", "Float32Array",
    "Float64Array", "Function", "Infinity", "Int16Array", "Int32Array", "Int8Array", "Intl", "JSON", "Map",
    "Math", "NaN", "Number", "Object", "Promise", "Proxy", "RangeError", "ReferenceError", "Reflect", "RegExp",
    "Set", "String", "Symbol", "SyntaxError", "TypeError", "URIError", "Uint16Array", "Uint32Array",
    "Uint8Array", "Uint8ClampedArray", "WeakMap", "WeakRef", "WeakSet", "decodeURI", "decodeURIComponent",
    "encodeURI", "encodeURIComponent", "escape", "eval", "globalThis", "isFinite", "isNaN", "parseFloat",
    "parseInt", "undefined", "unescape", "queueMicrotask", "structuredClone", "AggregateError",
    # Browser
    "window", "self", "document", "navigator", "location", "history", "screen", "localStorage",
    "sessionStorage", "performance", "console", "crypto", "fetch", "alert", "confirm", "prompt",
    "setTimeout", "clearTimeout", "setInterval", "clearInterval", "requestAnimationFrame",
    "cancelAnimationFrame", "requestIdleCallback", "cancelIdleCallback", "getComputedStyle", "matchMedia",
    "atob", "btoa", "AudioContext", "webkitAudioContext", "OfflineAudioContext", "AudioBuffer",
    "AudioWorkletNode", "AnalyserNode", "GainNode", "OscillatorNode", "MediaStream", "MediaRecorder",
    "MutationObserver", "ResizeObserver", "PerformanceObserver", "IntersectionObserver", "FileReader", "Blob", "File", "URL",
    "URLSearchParams", "Image", "Audio", "Event", "CustomEvent", "KeyboardEvent", "PointerEvent",
    "MouseEvent", "TouchEvent", "HTMLElement", "Element", "Node", "NodeList", "DOMParser", "XMLSerializer",
    "TextEncoder", "TextDecoder", "Notification", "AbortController", "Headers", "Request", "Response",
    "Worker", "Path2D", "DOMRect", "DOMMatrix", "CSS", "FontFace", "ClipboardItem", "BroadcastChannel",
    "caches", "indexedDB", "visualViewport", "devicePixelRatio", "innerWidth", "innerHeight", "Capacitor",
    "importScripts", "clients", "registration", "skipWaiting",
}

# Quellen außerhalb der App-Skripte, die App-Funktionen beim Namen nennen
UNUSED_ROOT_GLOBS = (
    "knowledge/**/*.js", "i18n/*.js", "i18n/dist/lang-de.js", "scripts/android/**/*.java", "scripts/ios/**/*.swift",
    "privacy.html", "terms.html", "licenses.html", "imprint.html", "android.html", "discover.html", "teachers.html",
    "android-page/*.js", "discover-page/*.js", "teachers-page/*.js",
)

# Nur von Tests benutzt: lesende Zugriffe und Prüffunktionen, die ohne die App-Datei nicht auskommen
TEST_ONLY_GLOBALS: set[str] = {
    "ACHIEVEMENT_GROUPS", "buildMelodySlotRhythmHTML", "captureCurrentExerciseAsMix",
    "getCadenceDictationOptionSignature", "getExerciseScaffoldState", "getHomeworkValidLevelsForMode",
    "getMelodyRestSVG", "getPitchCaptureFloorDb", "getReviewConfusion", "getSolfegeWrongDirectionHint",
    "getVoiceListeningMidiSignature", "jsWeekdayToCapacitorWeekday", "unregisterAudioSession",
    "validateJazzPhraseTemplate", "validateTabPhrase", "validateTwoVoiceTemplate", "validateVoiceListeningTemplate",
}

# Noch zu entfernen (Code-Umbau, Schritt 5). Hier nichts ergänzen, sondern Ungenutztes löschen.
KNOWN_UNUSED_GLOBALS: set[str] = {
    "ACCOUNT_ROW_CHEVRON_SVG", "DAILY_ROUND_BLOCK_KINDS", "HARMONY_LABEL_MODES", "HOMEWORK_ALLOWED_KEY_MODES",
    "HOMEWORK_ALLOWED_TIME_SIGS", "MIX_STEP_LIMIT_TYPES", "TAB_PHRASE_BAR_TICKS", "WEEKLY_GOAL_OPTIONS",
    "getJazzPhraseMidiSignature", "getJazzPhraseRhythmSignature", "getLocalizedKeysCircleData",
    "getLocalizedPhysicsOvertones", "getMascotFxAnchor", "getMidiPrefs", "getRhythmEntryPlaybackCells",
    "getTwoVoiceSelectedTicks", "hasActiveExerciseResultExtension", "isCadenceDictationMode", "isEnglishLang",
    "isTrainEarCategoryAvailable", "localizeEntry", "playWarmupMajorTriadCue", "registerLanguageBundle",
    "rhythmBarToPlaybackCell", "rhythmBarToSoundSpans", "safeDisposeAudioNode", "setPianoReverbPreference",
}

IDENT = r"[A-Za-z_$][\w$]*"
REGEX_PREV_CHARS = set("(,=:[!&|?{};+-*%<>~^")
REGEX_PREV_WORDS = {"return", "typeof", "case", "do", "else", "in", "of", "new", "delete", "void", "throw", "yield", "await"}


_STRIP_SPECIAL_RE = re.compile(r"[/'\"`{}]")
_TEMPLATE_SPECIAL_RE = re.compile(r"[\\`$\n]")
# Unrolled-Loop-Muster: verhindert Zeichen-für-Zeichen-Backtracking bei mehr-MB-Base64-Strings
_STRING_BODY_RE = {
    "'": re.compile(r"[^'\\\n]*(?:\\[\s\S][^'\\\n]*)*"),
    '"': re.compile(r'[^"\\\n]*(?:\\[\s\S][^"\\\n]*)*'),
}
_TRAILING_WORD_RE = re.compile(r"[\w$]+$")
_WORD_CHAR_SINGLE_RE = re.compile(r"[\w$]")
_LOWER_ALPHA_RE = re.compile(r"[a-z]")

_DECL_FUNC_RE = re.compile(rf"\bfunction\s*\*?\s*({IDENT})")
_DECL_VAR_RE = re.compile(rf"\b(?:const|let|var|class)\s+({IDENT})")
_DECL_MULTI_RE = re.compile(r"\b(?:const|let|var)\s+([^;]*?)(?:;|\n)")
_DECL_MULTI_ITEM_RE = re.compile(rf"(?:^|,)\s*({IDENT})\s*(?==|,|$)")
_DECL_DESTRUCT_RE = re.compile(r"\b(?:const|let|var)\s*([\{\[][^=]*?[\}\]])\s*=", re.S)
_IDENT_RE = re.compile(IDENT)
_FUNC_PARAMS_RE = re.compile(rf"\bfunction\s*\*?\s*(?:{IDENT})?\s*\(")
_ARROW_PAREN_RE = re.compile(r"\)\s*=>")
_ARROW_SINGLE_RE = re.compile(rf"({IDENT})\s*=>")
_CATCH_PARAM_RE = re.compile(rf"\bcatch\s*\(\s*({IDENT})")
_CALL_OR_METHOD_RE = re.compile(rf"(?<![.\w$])({IDENT})\s*\(")
_OPEN_BRACE_PREFIX_RE = re.compile(r"\s*\{")
_BRACE_RE = re.compile(r"[{}]")
_GLOBAL_ASSIGN_RE = re.compile(rf"\b(?:window|globalThis|self)\.({IDENT})\s*=(?!=)")
_TYPEOF_GUARD_RE = re.compile(rf"\btypeof\s+({IDENT})\s*[!=]==?\s*[\"']function[\"']")
_IMPLICIT_GLOBAL_RE = re.compile(rf"(?<![.\w$])({IDENT})\s*(?:=(?![=>])|[-+*/%]=|\*\*=|\|\|=|&&=|\?\?=|\+\+|--)")

_HTML_ID_RE = re.compile(r'\bid="([^"$]+)"')
_JS_ID_DQ_RE = re.compile(r'\bid=\\?"([\w-]+)\\?"')
_JS_ID_SQ_RE = re.compile(r"\bid='([\w-]+)'")
_JS_DOT_ID_RE = re.compile(r'\.id\s*=\s*["\']([\w-]+)["\']')
_JS_OBJ_ID_RE = re.compile(r'\bid:\s*["\']([\w-]+)["\']')
_JS_DYN_ID_HTML_RE = re.compile(r'\bid=\\?"([\w-]+)\$\{')
_JS_DYN_ID_PROP_RE = re.compile(r'\.id\s*=\s*`([\w-]+)\$\{')
_GET_BY_ID_RE = re.compile(r'getElementById\(\s*["\']([\w-]+)["\']\s*\)')
_QUERY_SEL_ID_RE = re.compile(r'querySelector(?:All)?\(\s*["\']#([\w-]+)(?=["\'\s.\[:>,])')


def strip_js(src: str) -> str:
    """Entfernt Kommentare, String-/Regex-Inhalte und Template-Text, behält aber ${…}-Ausdrücke als Code.
    Zeilenumbrüche bleiben erhalten, damit Zeilennummern stimmen.
    Unkritische Abschnitte (alles außer / ' " ` { }) werden blockweise übernommen – gleiches Ergebnis wie die frühere
    Zeichen-für-Zeichen-Schleife, aber rund 10× schneller."""
    out: list[str] = []
    i, n = 0, len(src)
    template_depth: list[int] = []  # Klammertiefe je offenem ${ … } in Template-Literalen
    brace_depth = 0

    def last_significant() -> str:
        """Letztes Zeichen bzw. letztes Wort vor der aktuellen Position (Leerraum übersprungen)."""
        tail = ""
        j = len(out) - 1
        while j >= 0:
            tail = out[j] + tail
            stripped = tail.rstrip(" \t\r\n")
            # genug Kontext: vor dem letzten Wort steht ein Nicht-Wort-Zeichen (oder Dateianfang erreicht)
            if stripped and (not _WORD_CHAR_SINGLE_RE.match(stripped[-1]) or _TRAILING_WORD_RE.search(stripped).start() > 0):
                break
            j -= 1
        stripped = tail.rstrip(" \t\r\n")
        if not stripped:
            return ""
        if _WORD_CHAR_SINGLE_RE.match(stripped[-1]):
            return _TRAILING_WORD_RE.search(stripped).group(0)
        return stripped[-1]

    def skip_template(start: int) -> int:
        """Liest Template-Text ab start (nach ` bzw. }) bis ` oder ${; gibt neue Position zurück."""
        k = start
        while k < n:
            m = _TEMPLATE_SPECIAL_RE.search(src, k)
            if not m:
                return n
            k = m.start()
            ch = src[k]
            if ch == "\\":
                k += 2
                continue
            if ch == "`":
                out.append("`")
                return k + 1
            if ch == "$":
                if k + 1 < n and src[k + 1] == "{":
                    out.append("${")
                    template_depth.append(brace_depth)
                    return k + 2
                k += 1
                continue
            # ch == "\n"
            out.append("\n")
            k += 1
        return k

    while i < n:
        m = _STRIP_SPECIAL_RE.search(src, i)
        if not m:
            out.append(src[i:])
            break
        if m.start() > i:
            out.append(src[i:m.start()])
            i = m.start()
        c = src[i]
        nxt = src[i + 1] if i + 1 < n else ""
        if c == "/" and nxt == "/":
            nl = src.find("\n", i)
            i = n if nl < 0 else nl
            continue
        if c == "/" and nxt == "*":
            end = src.find("*/", i + 2)
            end = n if end < 0 else end + 2
            out.append("\n" * src.count("\n", i, end))
            i = end
            continue
        if c in ("'", '"'):
            body = _STRING_BODY_RE[c].match(src, i + 1)
            out.append(c + c)
            i = body.end() + 1
            continue
        if c == "`":
            out.append("`")
            i = skip_template(i + 1)
            continue
        if c == "/":
            prev = last_significant()
            if prev == "" or prev in REGEX_PREV_CHARS or prev in REGEX_PREV_WORDS:
                i += 1
                in_class = False
                while i < n and src[i] != "\n":
                    ch = src[i]
                    if ch == "\\":
                        i += 2
                        continue
                    if ch == "[":
                        in_class = True
                    elif ch == "]":
                        in_class = False
                    elif ch == "/" and not in_class:
                        break
                    i += 1
                i += 1
                while i < n and _LOWER_ALPHA_RE.match(src[i]):
                    i += 1
                out.append("/r/")
                continue
        if c == "{":
            brace_depth += 1
        elif c == "}":
            if template_depth and template_depth[-1] == brace_depth:
                template_depth.pop()
                out.append("}")
                i = skip_template(i + 1)
                continue
            brace_depth -= 1
        out.append(c)
        i += 1
    return "".join(out)


def find_matching_paren(code: str, open_idx: int) -> int:
    depth = 0
    for k in range(open_idx, len(code)):
        ch = code[k]
        if ch == "(":
            depth += 1
        elif ch == ")":
            depth -= 1
            if depth == 0:
                return k
    return -1


def brace_depths(code: str) -> list[int]:
    """Klammertiefe { } vor jeder Position (0 = oberste Ebene der Datei)."""
    depths = [0] * (len(code) + 1)
    d = 0
    for i, ch in enumerate(code):
        depths[i] = d
        if ch == "{":
            d += 1
        elif ch == "}":
            d = max(0, d - 1)
    depths[len(code)] = d
    return depths


def _brace_depth_lookup(code: str):
    """Liefert eine Lookup-Funktion pos -> Klammertiefe { } vor pos (exakt wie brace_depths(code)[pos])."""
    positions: list[int] = []
    depths: list[int] = [0]
    d = 0
    for m in _BRACE_RE.finditer(code):
        if m.group(0) == "{":
            d += 1
        else:
            d = max(0, d - 1)
        positions.append(m.start() + 1)
        depths.append(d)
    return lambda pos: depths[bisect_right(positions, pos)]


def collect_declared(code: str) -> tuple[set[str], set[str]]:
    """Liefert (globale Namen, lokale Namen) einer Datei.
    Global = auf oberster Ebene deklariert (gemeinsamer Scope aller Skripte) oder window.X = …;
    lokal = in Funktionen/Blöcken, Parameter usw. (gelten nur innerhalb dieser Datei)."""
    depth_at = _brace_depth_lookup(code)
    glob: set[str] = set()
    local: set[str] = set()

    def add(name: str, pos: int) -> None:
        (glob if depth_at(pos) == 0 else local).add(name)

    for m in _DECL_FUNC_RE.finditer(code):
        add(m.group(1), m.start())
    for m in _DECL_VAR_RE.finditer(code):
        add(m.group(1), m.start())
    # Mehrfach-Deklarationen: let a = 1, b = 2;
    for m in _DECL_MULTI_RE.finditer(code):
        for n in _DECL_MULTI_ITEM_RE.findall(m.group(1)):
            add(n, m.start())
    # Destrukturierung: const { a, b: c } = …; const [x, y] = …
    for m in _DECL_DESTRUCT_RE.finditer(code):
        for n in _IDENT_RE.findall(m.group(1)):
            add(n, m.start())
    # Parameter von Funktionen, Methoden & Pfeilfunktionen (immer lokal)
    for m in _FUNC_PARAMS_RE.finditer(code):
        end = find_matching_paren(code, m.end() - 1)
        if end > 0:
            local.update(_IDENT_RE.findall(code[m.end():end]))
    for m in _ARROW_PAREN_RE.finditer(code):
        depth, k = 0, m.start()
        while k >= 0:
            ch = code[k]
            if ch == ")":
                depth += 1
            elif ch == "(":
                depth -= 1
                if depth == 0:
                    break
            k -= 1
        if k >= 0:
            local.update(_IDENT_RE.findall(code[k + 1:m.start()]))
    local.update(_ARROW_SINGLE_RE.findall(code))
    local.update(_CATCH_PARAM_RE.findall(code))
    # Methoden-Definitionen in Klassen/Objekten: name(params) { … }
    for m in _CALL_OR_METHOD_RE.finditer(code):
        if m.group(1) in JS_KEYWORDS:
            continue  # if (…) { … } ist keine Methode
        end = find_matching_paren(code, m.end() - 1)
        if end > 0 and _OPEN_BRACE_PREFIX_RE.match(code[end + 1:end + 4]):
            local.update(_IDENT_RE.findall(code[m.end():end]))
    # Globale Zuweisungen: window.X = … / globalThis.X = … / self.X = …
    glob.update(_GLOBAL_ASSIGN_RE.findall(code))
    return glob, local


def find_issues(root: Path, scripts: list[str], raw_sources: dict[str, str] | None = None) -> list[str]:
    stripped: dict[str, str] = {}
    sources: dict[str, str] = {} if raw_sources is None else raw_sources
    locals_by_file: dict[str, set[str]] = {}
    globals_all: set[str] = set()
    for rel in scripts:
        path = root / rel
        if not path.is_file() or not rel.endswith(".js"):
            continue
        src = sources.get(rel)
        if src is None:
            src = path.read_text(encoding="utf-8")
            sources[rel] = src
        # Generierte Sprachpakete (i18n/dist/lang-*.js) bestehen aus genau einem registerCompiledLanguagePack("xx",{...})-Aufruf
        # ohne eigene Deklarationen oder Code-Logik.
        if rel.startswith("i18n/dist/"):
            continue
        code = strip_js(src)
        stripped[rel] = code
        glob, local = collect_declared(code)
        globals_all |= glob
        locals_by_file[rel] = local
    base_known = globals_all | KNOWN_GLOBALS | JS_KEYWORDS

    issues: list[str] = []
    seen: set[tuple[str, str]] = set()
    for rel, code in stripped.items():
        known = base_known | locals_by_file[rel]
        for m in _CALL_OR_METHOD_RE.finditer(code):
            name = m.group(1)
            if name in known:
                continue
            end = find_matching_paren(code, m.end() - 1)
            if end > 0 and _OPEN_BRACE_PREFIX_RE.match(code[end + 1:end + 4]):
                continue  # Methoden-Definition, kein Aufruf
            key = (rel, name)
            if key in seen:
                continue
            seen.add(key)
            line = code.count("\n", 0, m.start()) + 1
            issues.append(f"{rel}:{line}: Aufruf von „{name}()“, aber „{name}“ ist global nirgends deklariert")
        # typeof-Guards im Original prüfen (im bereinigten Code ist der Vergleichs-String leer)
        src = sources[rel]
        if "typeof" in src:
            for m in _TYPEOF_GUARD_RE.finditer(src):
                name = m.group(1)
                if name in known:
                    continue
                line = src.count("\n", 0, m.start()) + 1
                issues.append(f"{rel}:{line}: Guard „typeof {name} === \"function\"“ auf global nirgends deklarierten Namen")
        # Zuweisungen an nirgends deklarierte Namen = versehentliche implizite Globale
        # (im Sloppy Mode still, mit "use strict" ein ReferenceError)
        for m in _IMPLICIT_GLOBAL_RE.finditer(code):
            name = m.group(1)
            if name in known:
                continue
            key = (rel, "=" + name)
            if key in seen:
                continue
            seen.add(key)
            line = code.count("\n", 0, m.start()) + 1
            issues.append(f"{rel}:{line}: Zuweisung an „{name}“, aber „{name}“ ist nirgends deklariert (implizite Globale)")
    return issues


def find_dead_dom_ids(
    root: Path,
    scripts: list[str],
    index_html: str,
    raw_sources: dict[str, str] | None = None,
) -> list[str]:
    """getElementById("x") / querySelector("#x") auf IDs, die weder in index.html noch in per JS erzeugtem
    HTML vorkommen (Überbleibsel entfernter Elemente)."""
    app_scripts = [
        s for s in scripts
        if s.endswith(".js") and not s.startswith(("samples/", "i18n/dist/")) and (root / s).is_file()
    ]
    sources = {}
    for rel in app_scripts:
        if raw_sources is not None and rel in raw_sources:
            sources[rel] = raw_sources[rel]
        else:
            sources[rel] = (root / rel).read_text(encoding="utf-8")
    all_js = "\n".join(sources.values())

    ids = set(_HTML_ID_RE.findall(index_html))
    ids |= set(_JS_ID_DQ_RE.findall(all_js))
    ids |= set(_JS_ID_SQ_RE.findall(all_js))
    ids |= set(_JS_DOT_ID_RE.findall(all_js))
    ids |= set(_JS_OBJ_ID_RE.findall(all_js))
    # Dynamische IDs wie id="barCard_${i}" → Präfix gilt als vorhanden
    dyn_prefixes = set(_JS_DYN_ID_HTML_RE.findall(all_js)) | set(_JS_DYN_ID_PROP_RE.findall(all_js))

    issues: list[str] = []
    for rel, src in sources.items():
        if "getElementById" not in src and "querySelector" not in src:
            continue
        refs = [m for m in _GET_BY_ID_RE.finditer(src)]
        refs += [m for m in _QUERY_SEL_ID_RE.finditer(src)]
        for m in refs:
            ref_id = m.group(1)
            if ref_id in ids or any(ref_id.startswith(p) for p in dyn_prefixes):
                continue
            line = src.count("\n", 0, m.start()) + 1
            issues.append(f"{rel}:{line}: Element „#{ref_id}“ gibt es weder in index.html noch in erzeugtem HTML")
    return issues


def find_unused_globals(
    root: Path,
    scripts: list[str],
    index_html: str,
    raw_sources: dict[str, str] | None = None,
) -> list[str]:
    """Funktionen, Klassen und Variablen auf oberster Ebene, die von der App aus nicht erreichbar sind.

    Ausgangspunkt sind alle ausgeführten Anweisungen, index.html, die Wissens- und Textquellen sowie der native Code.
    Alles, was von dort über Namen erreichbar ist, gilt als benutzt, auch wenn der Name nur in einem Text steht.
    Namen, die nur Tests brauchen, stehen in TEST_ONLY_GLOBALS."""
    from js_units import split_units  # noqa: E402 (js_units nutzt strip_js aus dieser Datei)

    units = []
    for rel in scripts:
        if not rel.endswith(".js") or rel.startswith(("samples/", "i18n/", "knowledge/")) or not (root / rel).is_file():
            continue
        src = raw_sources.get(rel) if raw_sources else None
        units += split_units(rel, src if src is not None else (root / rel).read_text(encoding="utf-8"))

    by_name: dict[str, list] = {}
    for unit in units:
        for name in unit.names:
            by_name.setdefault(name, []).append(unit)

    reached: set[int] = set()
    queue = []

    def reach(words) -> None:
        for word in words:
            for unit in by_name.get(word, ()):
                if id(unit) not in reached:
                    reached.add(id(unit))
                    queue.append(unit)

    for unit in units:
        if not unit.names:
            reach(unit.words())
    reach(set(_IDENT_RE.findall(index_html)))
    for pattern in UNUSED_ROOT_GLOBS:
        for path in sorted(root.glob(pattern)):
            if path.is_file():
                reach(set(_IDENT_RE.findall(path.read_text(encoding="utf-8", errors="ignore"))))
    while queue:
        reach(queue.pop().words())

    issues: list[str] = []
    unused_names: set[str] = set()
    for unit in units:
        if id(unit) in reached:
            continue
        unused_names.update(unit.names)
        if not all(n in TEST_ONLY_GLOBALS or n in KNOWN_UNUSED_GLOBALS for n in unit.names):
            issues.append(f"{unit.file}:{unit.line}: „{', '.join(unit.names)}“ wird in der App nirgends benutzt")
    for name in sorted((TEST_ONLY_GLOBALS | KNOWN_UNUSED_GLOBALS) - unused_names):
        issues.append(f"scripts/check_identifiers.py: Ausnahme „{name}“ ist überflüssig (wird benutzt oder gibt es nicht mehr)")
    return issues


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    index_html = (root / "index.html").read_text(encoding="utf-8")
    scripts = re.findall(r'<script[^>]+src="([^"]+)"', index_html)
    scripts = [s for s in scripts if not s.startswith(("http:", "https:", "//"))]
    issues = (find_issues(root, scripts) + find_dead_dom_ids(root, scripts, index_html)
              + find_unused_globals(root, scripts, index_html))
    for issue in issues:
        print(issue)
    print(f"{len(issues)} Befunde" if issues else "✓ Keine undefinierten oder ungenutzten Namen und keine toten DOM-IDs gefunden.")
    return 1 if issues else 0


if __name__ == "__main__":
    sys.exit(main())
