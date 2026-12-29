---
name: batch-translate
description: >-
  Workflow for DE+EN-first localization and batch translating missing entries into
  Lauscher's 19 target languages using glossary, i18n-batch.py, knowledge-batch.py,
  and i18n guards. Use after user approval to fill missing translations or before release.
---

# Batch-Übersetzung (19 Zielsprachen)

Lauscher pflegt **21 aktive Sprachen** (`de`, `en` + 19 Zielsprachen: `fr`, `es`, `it`, `pt`, `nl`, `da`, `no`, `pl`, `cs`, `sv`, `fi`, `el`, `tr`, `uk`, `ur`, `ar`, `ja`, `ko`, `hu`).

Detailregeln bei Bedarf gezielt laden:

```bash
python3 scripts/context.py --topic i18n#standard-workflow-de-en-first-rueckfrage-fuer-batch-uebersetzung i18n#typografie-rechtstexte-rtl
```

## Voraussetzung

- Während der Entwicklung gilt **DE+EN-first** (`finish.py --dev`).
- Vor der Batch-Übersetzung ausdrücklich beim Nutzer nachfragen, ob die 19 Zielsprachen jetzt ergänzt werden sollen (bei Releases ist Vollständigkeit Pflicht).

## Ablauf

1. **Offene Lücken prüfen**
   ```bash
   python3 scripts/i18n-batch.py status
   python3 scripts/knowledge-batch.py status
   ```

2. **Glossar für feste Fachbegriffe laden**
   ```bash
   python3 scripts/context.py --glossary [LANG…]
   ```
   Verbindliche Musikbegriffe und `avoid`-Einträge aus `i18n/glossary.json` einhalten.

3. **UI-Texte (`i18n/`) im Batch übersetzen**
   - Export: `python3 scripts/i18n-batch.py extract --out /tmp/i18n-todo.json` (oder `prompt`; Glossar-Auszug ist eingebettet).
   - Das kompakte JSON im Batch übersetzen (bevorzugt über ein leichtes/günstiges Flash-Modell).
   - Einpflegen & Bauen: `python3 scripts/i18n-batch.py apply /tmp/i18n-todo.json` (validiert `{platzhalter}` & JS-Syntax, meldet Glossar-Hinweise, aktualisiert `i18n/*.js` und baut `i18n/dist/*`).
   - Hinweis: Auch Inline-Maps in `tr()` brauchen alle 19 Zielsprachen.

4. **Wissenstexte (`knowledge/`) im Batch übersetzen (falls Lücken)**
   - Detailregeln bei Bedarf: `python3 scripts/context.py --topic i18n#wissensquellen`.
   - Export: `python3 scripts/knowledge-batch.py extract --out /tmp/knowledge-todo.json`.
   - Nur `translations` füllen; Platzhalter sowie HTML-Tags der englischen Vorlage inkl. Links und Hörbeispiel-Attributen unverändert lassen.
   - Einpflegen & Bauen: `python3 scripts/knowledge-batch.py apply /tmp/knowledge-todo.json` (optional vorab `--dry-run`).

5. **Abschlussprüfung**
   - `node scripts/run-tests.js --tier=fast --suite=guards-i18n`
   - `python3 scripts/finish.py --quick` (ohne `--dev`, prüft Vollständigkeit aller 21 Sprachen)
   - Bei sichtbaren UI-Textänderungen Text-Layout-Smoke laut `python3 scripts/text-smoke-scope.py` bzw. `python3 scripts/browser-check.py --changed`.
   - Generierte Dateien (`i18n/dist/*`, `knowledge/dist/*`) nie von Hand editieren.
