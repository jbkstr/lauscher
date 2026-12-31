"""Tests für das Zerlegen der Skripte, die Suche nach ungenutzten Namen und die Verschiebe-Prüfung."""
from importlib import import_module
from pathlib import Path
import re
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
ids = import_module("check_identifiers")
units = import_module("js_units")
moves = import_module("check-moves")

SAMPLE = '''"use strict";
// Kopf
const A = 1, B = { x: [1, 2] };
let { c, d } = B;

/** Hilfe zu eins. */
async function eins(a) {
  // zwei() steht nur im Kommentar
  return `Text
const falsch = 1;
${a ? A : "}"}`;
}

class Drei {
  vier() { return /[{]/.test("{"); }
}
document.addEventListener("x", () => {
  eins(B);
});
'''


def split(files):
    return [u for name, src in files.items() for u in units.split_units(name, src)]


class JsUnitsTest(unittest.TestCase):
    def test_splits_top_level_statements(self):
        found = units.split_units("a.js", SAMPLE)
        self.assertEqual([(u.line, u.kind, u.names) for u in found], [
            (1, "statement", ()), (3, "const", ("A", "B")), (4, "let", ("c", "d")),
            (7, "function", ("eins",)), (14, "class", ("Drei",)), (17, "statement", ()),
        ])
        self.assertEqual(found[3].comment, "/** Hilfe zu eins. */")
        self.assertNotIn("zwei", found[3].words())
        self.assertIn("eins", found[5].words())

    def test_unused_names(self):
        files = {
            "js/a.js": "function benutzt() { return kette(); }\nfunction kette() {}\nfunction perName() {}\nconst T = [\"perName\"];\n",
            "js/b.js": "// tot() wird nur hier genannt\nfunction tot() { return auchTot(); }\nfunction auchTot() { return tot(); }\n"
                       "function nurTest() {}\nbenutzt(T);\n",
        }
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "js").mkdir()
            for name, src in files.items():
                (root / name).write_text(src, encoding="utf-8")
            with patch.object(ids, "TEST_ONLY_GLOBALS", {"nurTest", "kette"}):
                issues = ids.find_unused_globals(root, list(files), "<p></p>")
        self.assertEqual(len(issues), 3, issues)
        self.assertIn("„tot“", issues[0])
        self.assertIn("„auchTot“", issues[1])
        self.assertIn("„kette“ ist überflüssig", issues[2])


class MovesTest(unittest.TestCase):
    OLD = {"a.js": "const X = 1;\n// Hinweis\nfunction f() { return X; }\nfunction g() { return 2; }\n", "b.js": "run(f);\n"}

    def compare(self, new, new_lazy=None):
        eager = dict.fromkeys(self.OLD, False)
        return moves.compare(split(self.OLD), split(new), eager, new_lazy or dict.fromkeys(new, False))

    def test_pure_move(self):
        res = self.compare({"a.js": "const X = 1;\nfunction g() { return 2; }\n", "c.js": "// Hinweis\nfunction f() { return X; }\n",
                            "b.js": "run(f);\n"})
        self.assertEqual([(a.file, b.file, b.names) for a, b in res["moved"]], [("a.js", "c.js", ("f",))])
        for key in ("changed", "added", "removed", "timing", "order", "lost_comments"):
            self.assertEqual(res[key], [], key)

    def test_reports_changes_and_lost_comments(self):
        res = self.compare({"a.js": "const X = 1;\nfunction g() { return 3; }\nfunction neu() {}\n", "b.js": "run(f);\n"})
        self.assertEqual([b.names for _, b in res["changed"]], [("g",)])
        self.assertEqual([u.names for u in res["added"]], [("neu",)])
        self.assertEqual([u.names for u in res["removed"]], [("f",)])
        self.assertEqual(res["lost_comments"], ["// Hinweis"])

    def test_reports_load_time_and_order(self):
        new = {"a.js": "function g() { return 2; }\n", "b.js": "run(f);\n", "c.js": "const X = 1;\n// Hinweis\nfunction f() { return X; }\n"}
        res = self.compare(new, {"a.js": False, "b.js": False, "c.js": True})
        self.assertEqual({b.names for _, b in res["timing"]}, {("X",), ("f",)})
        self.assertEqual(len(res["order"]), 1)
        self.assertIn("X wird später ausgeführt", res["order"][0])

    def test_later_value_nobody_needs_yet(self):
        new = {"a.js": "function g() { return 2; }\n", "b.js": "run(g);\n", "c.js": '"use strict";\nconst X = 1;\n// Hinweis\nfunction f() { return X; }\n'}
        old = dict(self.OLD, **{"b.js": "run(g);\n"})
        eager = dict.fromkeys(new, False)
        res = moves.compare(split(old), split(new), {"a.js": False, "b.js": False}, eager)
        self.assertEqual((res["order"], res["added"]), ([], []))

    def test_code_inside_functions_does_not_run_at_load(self):
        code = "registerThing(A, {\n  play: (x) => (x ? f(1, 2) : g()),\n  run() { h(); },\n  now: k(),\n  late: () => { m(); }\n});\n"
        unit = split({"a.js": code})[0]
        self.assertEqual([n for n in "fghkm" if re.search(rf"\b{n}\(", moves._code_run_at_load(unit))], ["k"])

    def test_reads_script_list(self):
        html = ('<script src="js/a.js?v=1"></script><script type="text/plain" data-lazy-module="b" data-lazy-src="js/b.js"></script>'
                '<script src="samples/x.js"></script>')
        self.assertEqual(moves.list_scripts(html), {"js/a.js": False, "js/b.js": True})


if __name__ == "__main__":
    unittest.main()
