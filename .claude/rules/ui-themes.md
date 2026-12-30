---
paths:
  - "css/tokens-themes.css"
  - "css/tutorials-notation-themes.css"
  - "js/themes-mascot.js"
  - "scripts/build-font.py"
  - "scripts/build-display-font.py"
  - "scripts/build-japanese-font.py"
---

# Themes und Schriften

## Themes

- **Themes** laufen über CSS-Variablen und `data-theme` / `data-appearance` / `data-lang` auf `<html>`; RTL (Urdu, Arabisch) über `dir="rtl"`. Ausgewählt wird nur in den App-Einstellungen („Optik & Farbschema“). Im Konto gibt es nur den Farbdesigner (`#spaceThemesCard`) für die 3 eigenen Plätze.
- **Inline-Skript im `<head>`** von index.html setzt Theme, Sprache und `data-first-run` vor dem ersten Rendern. Kommen Themes oder Sprachen dazu, muss es angepasst werden.
- **Bilder** für die Oberfläche (z. B. `css/icons/app-icon.jpg` im Über-Fenster) per CSS `url(...)` einbinden – so bettet das Mobile-Bundle sie automatisch als Base64 ein.
- **Bonus-Themes** (ab 5, 10 und 25 Meilensteinen: Mitternachts-Jazz, Konzertsaal, Klangkosmos; Analog-Studio mit 3 von 5 Produktions-Meilensteinen, `ACHIEVEMENT_PRODUCTION_IDS`; Freischaltung in js/achievements.js): Charakter nur über Palette, feine Texturen (data-URI-SVG, `feTurbulence`) und Signatur-Details an Überschriften, Kartenkanten, Primärknöpfen, unterer Leiste und Bühne – **keine Deko-Leisten oben** (Vorhang, Holzleiste o. Ä.), die Statusleiste folgt nur Hell/Dunkel (`syncNativeSystemBars`). Konzertsaal („Samt & Rampenlicht“) zeigt den Vorhang deshalb nur als Falten hinter dem Inhalt. Analog-Studio („Gebürstetes Metall“) bleibt bewusst ruhig: nur Material und Licht, keine Leuchtpunkte, Regler oder Skalen in der Oberfläche. Regeln in `css/tutorials-notation-themes.css` im Abschnitt „BONUS-THEMES „KONZERTSAAL“, „ANALOG-STUDIO“ & „KLANGKOSMOS““ (vor „THEME-AUSWAHL: MINI-SZENEN“), Freischalt-Szenen unter „FREISCHALT-DIALOG“. Gegen die Clean-Design-ID-Selektoren helfen `:is(#viewHome, …)`-Selektoren; Bewegung immer mit `prefers-reduced-motion`-Abschaltung. `backdrop-filter` nur, wo man ihn sieht (Dialoge und die kleine Kapsel unten): Über Rauch oder Sternen rechnet er in jedem Bild neu und bremst den Ansichtswechsel; für Karten reicht eine fast deckende Fläche.
- **Themes für Farbsehschwächen** (`cvd-protan`, `cvd-deutan`, `cvd-tritan`, `cvd-achromat`, je hell und dunkel, ohne Freischaltung): Liste `COLOR_VISION_THEMES` (js/themes-mascot.js), Farben und Formen in [css/color-vision.css](../../css/color-vision.css), Auswahl in der Unter-Ansicht `color-vision`.
  - Richtig und Falsch laufen über `--sage` ↔ `--peach` und `--status-ok` ↔ `--status-err`. Diese Paare müssen sich unter der jeweiligen Farbsehschwäche in Farbton **und** Helligkeit unterscheiden. Der Wächter in guards-css.test.js rechnet mit `scripts/tests/lib/color-vision.js` nach (CIEDE2000 ≥ 30, ohne Farben ≥ 15).
  - Bedeutung nie allein über Farbe: falsch = gestrichelt, unvollständig = gepunktet, dazu ✓/✗. Neue Fehlerzustände außerhalb der üblichen Klassen (`.btn-wrong`, `.key-wrong`, `.is-wrong`, `.is-invalid`) dort ergänzen, SVG-Teile einzeln über `stroke-dasharray`. Nur `outline` oder Striche, keine breiteren Rahmen (Übungshöhe).
  - Neue Zustandsfarben über Theme-Variablen. Fest geschriebene Farben brauchen in color-vision.css eine Entsprechung.

## Schriften

- **Lauscher Sans & Lauscher Display:** Basis-UI & Fließtext nutzen **Lauscher Sans** (SIL OFL 1.1, angepasster Fork von Andika 7.000 mit eingebackenen Zeichenvarianten, ergänztem `♮` und optisch zentrierten Metriken; [css/fonts/LauscherSans/](../../css/fonts/LauscherSans/), [scripts/build-font.py](../../scripts/build-font.py)) mit 4 echten Gewichten + Kursiv: 100–499 → Regular (400), 500–649 → Medium (500), 650–749 → SemiBold (600), 750–1000 → Bold (700). Haupt-Überschriften, Marke, Artikel-/Dialog- und Bühnen-Titel nutzen `--font-display` (**Lauscher Display**, SIL OFL 1.1, angepasster Ysabeau-Fork `wght=700` mit `lnum`, 1,08× Skalierung, `-0.01 em` Tracking und `♯/♭/♮`; [css/fonts/LauscherDisplay/](../../css/fonts/LauscherDisplay/), [scripts/build-display-font.py](../../scripts/build-display-font.py)). Japanische Zeichen kommen per `unicode-range` aus **Lauscher Sans JP** (Zen Maru Gothic, SIL OFL 1.1, [css/fonts/LauscherSansJP/](../../css/fonts/LauscherSansJP/), [scripts/build-japanese-font.py](../../scripts/build-japanese-font.py)), je rund 650 KB und nur bei japanischem Text geladen. Koreanische Zeichen kommen genauso aus **Lauscher Sans KR** (NanumSquareRound, SIL OFL 1.1, [css/fonts/LauscherSansKR/](../../css/fonts/LauscherSansKR/), [scripts/build-korean-font.py](../../scripts/build-korean-font.py)), je rund 110 KB mit allen Silben. Winzige Name-Dateien liefern 日本語 und 한국어 für die Sprachauswahl. Für Urdu/Arabisch bleibt (auch für `--font-display`) die arabische Schrift-Kette. Keine sonstigen `font-family`-Werte (auch kein Monospace); Ausnahmen: SVG-`<text>` mit `font-family`-Attribut und Canvas (`ctx.font`) – dort „Lauscher Sans“ explizit nennen. index.html lädt die 4 aufrechten Sans-Schnitte und Lauscher Display per `<link rel="preload">`; das Build-Skript entfernt diese Links im Bundle.
