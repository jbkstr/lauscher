---
name: a11y-acceptance
description: >-
  Accessibility acceptance workflow for new or modified controls, views, modals,
  and exercise modes in Lauscher (browser-check.py --a11y, manual 6-point
  checklist, contrast/touch thresholds, report format). Use whenever UI controls,
  states, colors, or views change.
---

# A11y-Abnahme (Bedienelemente, Ansichten & Modi)

Läuft direkt mit jeder UI-Änderung (auch bei reinem CSS oder reiner Logik mit sichtbaren Zuständen), nicht erst als Audit hinterher.

Detailregeln bei Bedarf nachladen:

```bash
python3 scripts/context.py --topic testing#a11y-pruefung ui-design#gemeinsame-regeln
```

## Ablauf

1. **Automatisierte A11y-Prüfung (nur geänderter Umfang)**
   - Geänderter Übungsmodus (neu, falsch, richtig; Hoch- & Querformat):
     ```bash
     python3 scripts/browser-check.py --a11y --mode <modus>
     ```
   - Geänderte Ansicht oder Dialog:
     ```bash
     python3 scripts/browser-check.py --a11y --screen <ansicht>
     ```
   - Nach Änderungen an `scripts/a11y-smoke.js`: `python3 scripts/browser-check.py --a11y --self-test`.
   - Vollständiger Lauf (z. B. vor Release): `--a11y --all-modes` und `--a11y --all-text`.

2. **Befunde & Schwellenwerte auswerten**
   - **Fehler (Exit 1):** fehlender Name, sichtbarer Text fehlt im Namen, Zustand nur als CSS-Klasse, nur per Maus bedienbar, Fokus auf Unsichtbarem / ohne Fokusring / verloren, zu geringer Kontrast in einem eingebauten Theme, Tippfläche `< 24 px` ohne Abstand, Antwort ohne Ansage, Bewegung trotz „Bewegung reduzieren“. → Alle Fehler beheben.
   - **Tippflächen:** `< 36 px` ist eine Warnung (vergrößern oder im Bericht begründen); `36–43 px` Hinweis; Ziel bleiben `44 px`.
   - `A11Y_ALLOWLIST` nur mit klarer Begründung erweitern, wenn ein gleichwertiger Weg existiert oder die Messung den Fall nicht abbilden kann.

3. **6-Punkte-Hand-Checkliste (was das Skript nicht prüft)**
   1. **Tastatur:** Aufgabe/Flow einmal komplett ohne Maus lösen (logische Reihenfolge, alles erreichbar, gehaltenes Enter löst nichts Falsches aus).
   2. **Ansage:** Wortlaut ergibt ohne Bild Sinn, verrät keine Lösung, kommt nicht doppelt.
   3. **Name & Zustand:** Knopf ohne Umgebung verständlich; gewählt/offen/gesperrt stimmt nach jedem Tipp.
   4. **Nicht nur Farbe:** Richtig, falsch und gewählt zusätzlich durch Zeichen, Form oder Text erkennbar.
   5. **Hochkontrast:** Neue Flächen, Zustände und SVG-Teile mit `forced-colors` prüfen.
   6. **Eigene Farben:** Bei neuen Farbvariablen zusätzlich ein selbst gestaltetes Theme prüfen.

4. **Kompaktes Berichtsformat**
   Im Abschlussbericht kurz festhalten:
   - Ausgeführte `--a11y`-Befehle + Ergebnis (0 Fehler, ggf. begründete Tippflächen-Warnungen).
   - Ergebnis der 6 Hand-Punkte (nur Auffälligkeiten oder „alle 6 Punkte i. O.“).
   - Ausdrücklich als **offen am Gerät** markieren: echtes VoiceOver (iOS) und TalkBack (Android) – nie als geprüft melden.
