"""Regressionstests für scripts/check-css-contrast.py mit Mini-Stylesheets und -Markup."""
import importlib.util
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

SCRIPT = Path(__file__).resolve().parents[1] / "check-css-contrast.py"
sys.path.insert(0, str(SCRIPT.parent))   # der Checker importiert stylesheets.py aus scripts/
spec = importlib.util.spec_from_file_location("lauscher_contrast", SCRIPT)
contrast = importlib.util.module_from_spec(spec)
spec.loader.exec_module(contrast)

TOKENS = """
:root { --raccoon-dark: #222222; --bg-base: #ffffff; --surface-card: #ffffff; }
:root[data-appearance="dark"] { --raccoon-dark: #eeeeee; --bg-base: #111111; --surface-card: #1b1b1b; }
"""


class ContrastTest(unittest.TestCase):
    def check(self, css, category, html="", complete=False, **lists):
        """Prüft eine Kategorie in Waldlichtung hell und dunkel. lists: Modul-Listen für diesen Lauf ersetzen."""
        defaults = dict(OPACITY_TEXT_CASES=(), OPACITY_EXEMPT={}, ICON_ONLY_SELECTORS={}, NO_TEXT_SELECTORS={},
                        EXCEPTION_LISTS=())
        with tempfile.TemporaryDirectory() as tmp, patch.multiple(contrast, **{**defaults, **lists}):
            path = Path(tmp) / "x.css"
            path.write_text(TOKENS + css, encoding="utf-8")
            checker = contrast.Checker(contrast.Model([path], ["waldlichtung"], set()), None)
            checker.markup = [("index.html", html)] if html else []
            checker.run([category], complete=complete)
        return checker

    def failed(self, *args, **kwargs):
        return [r for r in self.check(*args, **kwargs).results if not r["pass"]]

    def test_only_real_locks_are_exempt(self):
        for key in (".a:disabled", '.a[aria-disabled="true"]', ".a.is-disabled"):
            self.assertTrue(contrast.is_disabled(key), key)
        for key in (".a:not(:disabled):hover", ".ach-card.is-locked .x", ".tv-voice-btn.is-muted"):
            self.assertFalse(contrast.is_disabled(key), key)

    def test_theme_prefix_applies_to_its_family_only(self):
        info = contrast.sel_info(':root[data-theme^="cvd-"][data-appearance="dark"] .k')
        self.assertTrue(info.applies("cvd-tritan", "dark"))
        self.assertFalse(info.applies("cvd-tritan", "light"))
        self.assertFalse(info.applies("waldlichtung", "dark"))
        self.assertEqual(info.key, ".k")

    def test_state_inherits_in_cascade_order(self):
        css = """
        .k { color: #222222; background: #ffffff; }
        .k.is-target { color: #ffffff; background: #000000; }
        .k.is-target:hover { background: #111111; }
        """
        self.assertEqual(self.failed(css, "rule"), [])

    def test_bottom_labelled_keys_use_last_gradient_stop(self):
        css = """
        .piano-black-key { color: #ffffff; background: linear-gradient(180deg, #dddddd 0%, #222222 100%); }
        .other-key { color: #ffffff; background: linear-gradient(180deg, #dddddd 0%, #222222 100%); }
        """
        self.assertEqual({r["what"] for r in self.failed(css, "rule")}, {".other-key"})

    def test_icon_only_elements_need_three_to_one(self):
        css = ".icon { color: #888888; background: #ffffff; } .text { color: #888888; background: #ffffff; }"
        rows = self.failed(css, "rule", ICON_ONLY_SELECTORS={".icon": "Symbol"})
        self.assertEqual({r["what"] for r in rows}, {".text"})

    def test_opacity_needs_classification(self):
        css = ".card-sub { opacity: 0.4; }"
        self.assertIn("ohne Einordnung", self.failed(css, "opacity")[0]["note"])
        self.assertEqual(self.failed(css, "opacity", OPACITY_EXEMPT={".card-sub": "Zierde"}), [])
        rows = self.failed(css, "opacity", OPACITY_TEXT_CASES=("div.card-sub",))
        self.assertEqual({r["variant"] for r in rows}, {"waldlichtung/hell", "waldlichtung/dunkel"})
        self.assertLess(max(r["ratio"] for r in rows), 4.5)

    def test_svg_text_attribute_opacity(self):
        source = 'a = `<text x="1" opacity="0.5">${n}</text>`; b = `<g opacity="0.5"><text x="2">c</text></g>`;'
        with patch.multiple(contrast, OPACITY_TEXT_CASES=(), OPACITY_EXEMPT={}):
            found = list(contrast.faded_svg_texts([("js/x.js", source)]))
        self.assertEqual([(str(where), value) for where, value, _ in found], [("js/x.js:1", 0.5)])

    def test_placeholder_without_own_rule_is_faded_in_firefox(self):
        html = '<input class="f" placeholder="Name">'
        css = ".f { background: #ffffff; color: #222222; }"
        rows = self.failed(css, "placeholder", html=html)
        self.assertTrue(rows and all("Firefox" in r["note"] for r in rows))
        fixed = css + " .f::placeholder { color: #333333; opacity: 1; }"
        self.assertEqual(self.failed(fixed, "placeholder", html=html), [])

    def test_text_and_surface_from_two_classes(self):
        html = '<button class="btn bar-btn">1</button>'
        css = ".btn { color: #222222; } .bar-btn { background: #222222; }"
        rows = self.failed(css, "composite", html=html)
        self.assertEqual({r["what"] for r in rows}, {".btn auf .bar-btn"})
        self.assertEqual(self.failed(css.replace("color: #222222", "color: #ffffff"), "composite", html=html), [])

    def test_focus_replacement_overridden_elsewhere(self):
        html = '<div class="sel trig">x</div>'
        css = """
        .sel { border: 1px solid #cccccc; }
        .sel:focus { outline: none; border-color: #ff0000; }
        #v .trig { border-color: #0000ff; }
        """
        rows = self.failed(css, "focus-lost", html=html)
        self.assertEqual({r["what"] for r in rows}, {".sel:focus überschrieben von #v .trig"})
        fixed = css + " .sel:focus-visible { outline: 2px solid #000000; }"
        self.assertEqual(self.failed(fixed, "focus-lost", html=html), [])

    def test_unused_exception_is_reported(self):
        checker = self.check(".a { color: #222222; }", "rule", complete=True,
                             EXCEPTION_LISTS=(("ICON_ONLY_SELECTORS", {".nie": "x"}, "rule"),))
        self.assertEqual(checker.stale_exceptions, ["ICON_ONLY_SELECTORS: .nie"])


if __name__ == "__main__":
    unittest.main()
