"""Lokale Stylesheets in der Kaskaden-Reihenfolge aus index.html."""
import re
from pathlib import Path


def stylesheet_paths(root: Path) -> list[Path]:
    html = (root / "index.html").read_text(encoding="utf-8")
    hrefs = re.findall(r'<link\b[^>]*\brel="stylesheet"[^>]*\bhref="(css/[^"]+\.css)"', html)
    paths = [root / href for href in hrefs]
    if not paths or len(paths) != len(set(paths)) or set(paths) != set((root / "css").glob("*.css")):
        raise ValueError("Jede Datei unter css/*.css muss genau einmal in index.html eingebunden sein.")
    return paths
