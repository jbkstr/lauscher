---
paths:
  - "js/icons.js"
---

# Icons

- **Einzige Quelle: [js/icons.js](../../js/icons.js)** (`LAUSCHER_ICON_PATHS`, lädt vor audio.js/knowledge.js). Im Markup `<svg data-icon="id" width height></svg>` (füllt `hydrateLauscherIcons` beim Laden), in JS `getLauscherIconSVG(id, { size, className, strokeWidth })`. Alle Icons: 24er-Raster, Linien 2 px mit runden Enden, `currentColor`, Notenköpfe gefüllt. Keine neuen Inline-SVGs oder Text-Glyphen („I–V“, „Do“) als Symbol – fehlende Motive im Register ergänzen.
- **Drei Ebenen, nie vermischen:** Kategorie = gezeichnetes Motiv (`cat-*`, Startseite & Wissen, gleiche Motive) · Aufgabentyp = Tätigkeit aus festem Vokabular (`type-*`; gleiche Tätigkeit = gleiches Icon in allen Kategorien, z. B. `type-mic` für alle „… treffen“, `type-play` für MIDI-Spielen, `type-custom` für „Eigene Auswahl“) · Stufe = Ziffer.
- **Kacheln:** Symbol-Kacheln (Aufgabentypen `.node-type-icon.tone-*`, Werkzeuge, Wissen, Abschluss-Karte, Prüfungs-Sonderkacheln `.exam-row-tile.is-icon`) haben die volle Pastellfläche mit `--icon-ink`. Stufen-Kacheln (`.node-level-num.tier-1/2/3`, Prüfungs-Ziffern) die zarte Fläche; Farbe = Schwierigkeit relativ zur höchsten Stufe der Seite (Salbei → Pfirsich → Flieder), nicht die Kategoriefarbe.
- **Kategorie-Seiten (js/categories.js):** Aufgabentyp-Icons über `CATEGORY_TYPE_ICONS` (Abschnitts-ID → Icon-ID, `badge:…` für Schlüssel/Vorzeichen) und `renderCategoryTypeTile`; Stufen-Kacheln als leere `<div class="node-circle"></div>` – `renderCategoryLevelTiles` setzt Ziffer & Farbstufe (`data-level-num` oder „Stufe N:“ im Titel). Keine `badgeHtml`/`circle`/Badge-Texte mehr in Buildern.
- **Dur/Moll:** Kadenzen und Solfège zeigen Dur und Moll nicht als getrennte Aufgabentypen, sondern als Segment-Leiste oben auf der Stufen-Seite (`renderCategoryTonalitySegment` / `bindCategoryTonalitySegment`, Wahl in `_categoryTonalityPref`). Im Entdecker-Modus verschwindet die Leiste, wenn nur eine Tonart erlaubt ist.
- **Untere Leiste:** nur Icons (Werkzeuge-Reiter = Notenpult `nav-tools`), keine Beschriftung.
