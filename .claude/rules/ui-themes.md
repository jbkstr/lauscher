---
paths:
  - "css/tokens-themes.css"
  - "css/tutorials-notation-themes.css"
  - "js/themes-mascot.js"
  - "scripts/build-font.py"
  - "scripts/build-display-font.py"
---

# Themes und Schriften

## Themes

- **Themes** laufen über CSS-Variablen und `data-theme` / `data-appearance` / `data-lang` auf `<html>`; RTL (Urdu, Arabisch) über `dir="rtl"`. Ausgewählt wird nur in den App-Einstellungen („Optik & Farbschema“). Im Konto gibt es nur den Farbdesigner (`#spaceThemesCard`) für die 3 eigenen Plätze.
- **Inline-Skript im `<head>`** von index.html setzt Theme, Sprache und `data-first-run` vor dem ersten Rendern. Kommen Themes oder Sprachen dazu, muss es angepasst werden.
- **Bilder** für die Oberfläche (z. B. `css/icons/app-icon.jpg` im Über-Fenster) per CSS `url(...)` einbinden – so bettet das Mobile-Bundle sie automatisch als Base64 ein.
- **Bonus-Themes** (Konzertsaal, Mitternachts-Jazz, Analog-Studio, Klangkosmos; Freischaltung in js/achievements.js): Charakter nur über Palette, feine Texturen (data-URI-SVG, `feTurbulence`) und Signatur-Details an Überschriften, Kartenkanten, Primärknöpfen, unterer Leiste und Bühne – **keine Deko-Leisten oben** (Vorhang, Holzleiste o. Ä.), die Statusleiste folgt nur Hell/Dunkel (`syncNativeSystemBars`). Regeln in `css/tutorials-notation-themes.css` im Abschnitt „BONUS-THEMES „KONZERTSAAL“, „ANALOG-STUDIO“ & „KLANGKOSMOS““ (vor „THEME-AUSWAHL: MINI-SZENEN“), Freischalt-Szenen unter „FREISCHALT-DIALOG“. Gegen die Clean-Design-ID-Selektoren helfen `:is(#viewHome, …)`-Selektoren; Bewegung immer mit `prefers-reduced-motion`-Abschaltung. `backdrop-filter` nur, wo man ihn sieht (Dialoge): Über Rauch oder Sternen rechnet er in jedem Bild neu und bremst den Ansichtswechsel; für Karten und Leisten reicht eine fast deckende Fläche.

## Schriften

- **Lauscher Sans & Lauscher Display:** Basis-UI & Fließtext nutzen **Lauscher Sans** (SIL OFL 1.1, angepasster Fork von Andika 7.000 mit eingebackenen Zeichenvarianten, ergänztem `♮` und optisch zentrierten Metriken; [css/fonts/LauscherSans/](../../css/fonts/LauscherSans/), [scripts/build-font.py](../../scripts/build-font.py)) mit 4 echten Gewichten + Kursiv: 100–499 → Regular (400), 500–649 → Medium (500), 650–749 → SemiBold (600), 750–1000 → Bold (700). Haupt-Überschriften, Marke, Artikel-/Dialog- und Bühnen-Titel nutzen `--font-display` (**Lauscher Display**, SIL OFL 1.1, angepasster Ysabeau-Fork `wght=700` mit `lnum`, 1,08× Skalierung, `-0.01 em` Tracking und `♯/♭/♮`; [css/fonts/LauscherDisplay/](../../css/fonts/LauscherDisplay/), [scripts/build-display-font.py](../../scripts/build-display-font.py)). Für Urdu/Arabisch bleibt (auch für `--font-display`) die arabische Schrift-Kette. Keine sonstigen `font-family`-Werte (auch kein Monospace); Ausnahmen: SVG-`<text>` mit `font-family`-Attribut und Canvas (`ctx.font`) – dort „Lauscher Sans“ explizit nennen. index.html lädt die 4 aufrechten Sans-Schnitte und Lauscher Display per `<link rel="preload">`; das Build-Skript entfernt diese Links im Bundle.
