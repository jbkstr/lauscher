@AGENTS.md

## Nur für Claude Code

- Die Detailregeln in `.claude/rules/*.md` lädt Claude Code automatisch, sobald eine Datei aus ihrem `paths:`-Bereich gelesen wird. Bei Planung, bereichsübergreifenden Dateien und einzelnen Abschnitten (z. B. `testing#browser-smoke`) `python3 scripts/context.py --rules PFAD…` / `--topic NAME…` nutzen, statt ganze Regeldateien nachzuladen.
- Neue Regeln dort ablegen, wo sie gebraucht werden: Grundregeln, die bei jeder Aufgabe gelten, in AGENTS.md; Bereichswissen in die passende `.claude/rules/`-Datei (bei neuen Dateien `paths:` ergänzen). AGENTS.md kurz halten.
- **Browser-Test in der Claude-Desktop-App:** `file://` und ein per `preview_start`/`launch.json` gestarteter Server funktionieren nicht (macOS-Zugriffsschutz auf `~/Documents`). Stattdessen Server per Bash im Hintergrund starten (`python3 -m http.server 8811 --bind 127.0.0.1` im Projektordner, `run_in_background`), dann `preview_start` mit `url: http://localhost:8811/`. Danach Server wieder stoppen.
- **Smoke-Test im Browser-Pane:** `runLauscherSmoke(...)` ohne `await` starten, später `window.__lauscherSmoke.summary` abfragen und das Pane währenddessen sichtbar lassen. Touch-spezifische Regeln nur per `resize_window` (Viewport-Emulation) prüfbar.
