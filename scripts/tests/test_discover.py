"""Veröffentlichung der Hörvergleiche und Zugänglichkeit der Rechtstexte."""
import runpy
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


class DiscoverPageTest(unittest.TestCase):
    def test_examples_are_deployed_without_app_cache(self):
        build = runpy.run_path(str(ROOT / "scripts/build-sw.py"))
        online = set(build["collect_online_only_assets"](ROOT))
        required = {"discover.html", "discover-page/discover.css", "discover-page/discover.js"}
        for scene in ("cadence", "rhythm", "piano", "guitar", "studio", "sound"):
            for take in ("a", "b"):
                required.add(f"discover-page/{scene}-{take}.m4a")
        for picture in ("folk", "jazz", "piano", "metal", "studio", "pride-light", "pride-dark"):
            for lang in ("de", "en"):
                required.add(f"android-page/{picture}-{lang}.webp")
        for bear in ("folk", "jazz", "piano", "metal", "studio", "pride"):
            required.add(f"android-page/bear-{bear}.webp")
        self.assertFalse(required - online)
        self.assertIn("./entdecken", build["ONLINE_PAGES"])
        self.assertIn("./en/discover", build["ONLINE_PAGES"])
        routes = (ROOT / ".github/cloudflare/_redirects").read_text().splitlines()
        self.assertIn("/entdecken /discover.html 200", routes)
        html = (ROOT / "discover.html").read_text()
        self.assertIn('hreflang="en" href="https://lauscher.app/en/discover"', html)
        self.assertIn('hreflang="x-default" href="https://lauscher.app/en/discover"', html)
        self.assertNotIn('<div class="panel" hidden>', html)
        self.assertIn('width="390" height="844"', html)

    def test_legal_actions_precede_discover(self):
        app = (ROOT / "index.html").read_text()
        discover = app.index('data-about-action="discover"')
        self.assertRegex(app, r'<button [^>]*class="about-link-btn"[^>]*data-about-action="discover"')
        for action in ("privacy", "terms", "licenses"):
            self.assertLess(app.index(f'data-about-action="{action}"'), discover)
