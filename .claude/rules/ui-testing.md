---
paths:
  - "scripts/text-layout-smoke.js"
  - "scripts/text-smoke-scope.py"
---

# Text-Layout-Smoke-Test

- Öffnet die App im iframe, ruft alle Ansichten, Fenster, Wissens-Seiten und Übungen (inkl. falscher Antwort & „Warum?“) auf und prüft jeden sichtbaren Text: abgeschnitten (`clip-x/-y`), aus dem Kasten ragend (`spill`), verdeckt (`covered`), seitlicher Überlauf, Wort ohne Trennstrich umbrochen (`word-break`), Zeichen allein in einer Zeile bzw. Satzzeichen am Zeilenanfang (`lone-symbol`, `punct-start` – z. B. französisches „ ?“ oder „)“ nach einer Akkord-Pille), sichtbare Platzhalter.
- Warnungen für „…“-Kürzung in Knöpfen/Überschriften, umbrochene Segment-/Tab-Knöpfe, Silbentrennung in Knöpfen, getrennte Zahl+Einheit, deutsche Reste in anderen Sprachen, Linksbündigkeit in RTL.
- Gegen Fehlalarme: Animationen aus, Doppelmessung, echte Glyphenhöhe per Canvas `measureText` (Andika & arabische Schriften haben hohe Metriken), nur sichtbare Ausschnitte, Swipe-Reihen/eingeklappte Bereiche/Popover ausgenommen. Inhalt geschlossener `<details>` zählt als unsichtbar; in den Gruppen `legal` und `paths` klappt der Lauf sie vor dem Messen auf.
- Die Gruppe `welcome` öffnet jeden Schritt des Willkommens-Assistenten außer der Erinnerung (nur in den Apps), alle anderen Gruppen laufen ohne ihn. Neue Schritte und Antworten dort ergänzen.
- Bewusste Ausnahmen in `TEXT_SMOKE_ALLOWLIST` (mit Begründung) oder per `data-text-smoke-allow="…"` / `data-text-smoke="ignore"` im Markup.
- Aufruf: `runLauscherTextSmoke({ langs, groups, screens, viewports })` (Standard: alle Sprachen & Gruppen, 360×640, ca. 25 Min.; `viewports: "full"` ergänzt 667×375 & 1024×768); Ergebnis in `window.__lauscherTextSmoke` (`summary`, `findings` zusammengefasst über Sprachen/Ansichten). `python3 scripts/text-smoke-scope.py` liefert den passenden Aufruf (geänderte Übersetzungszeilen → genau diese Sprachen; Code/CSS → Stress-Auswahl de, fr, pl, uk, ar, ur).
- Nach Änderungen an den Prüfregeln muss `runLauscherTextSmokeSelfTest()` (Prüfseite mit Soll-Befunden und Gegenproben) `ok: true` liefern.
