---
paths:
  - "css/exercise-stage.css"
  - "css/exercise-fit-touch.css"
  - "js/exercise-stage.js"
  - "js/exercise-notation.js"
  - "js/warmup.js"
  - "scripts/browser-smoke.js"
---

# Übungsbühne und feste Höhe

## Feste Höhe & Bühne

- **Feste Höhe in `#viewExercise`:** Die Übungsansicht scrollt nie (vor allem mobil); untere Leiste und Antwortmöglichkeiten bleiben immer sichtbar. Oberes Modul (`#exerciseModuleCard`) und Antwortbereich (`.bottom-dock`) behalten ihre Höhe, die mittlere Bühne (`.stage-wrapper`) nimmt den Restplatz und verdichtet sich per `@container exstage`. Reicht das nicht, setzt `fitExerciseLayout()` (`js/exercise-stage.js`) stufenweise `.fit-1`…`.fit-3` (Grundregeln in `css/tools-exercise-layout.css`, spätere Anpassungen u. a. in `css/exercise-fit-touch.css`); `.fit-4` ist Notreserve immer zusammen mit `.fit-3` (`#viewExercise.fit-3.fit-4 …`, Bühne bis `EXERCISE_MIN_STAGE_PX_FIT4`). Ein `ResizeObserver` misst neu und verdichtet innerhalb einer Aufgabe nur weiter. `#singAlongHint` ist ein Pillen-Fenster (`.module-inline-popover`) und verändert das Layout nicht. Andere Ansichten nutzen `.view-container` und dürfen scrollen (nie `.view-exercise-container`). Neue Blöcke in Modul/Dock brauchen `.fit-*`-Varianten; prüfen auf 375×667, 360×640, 375×548 sowie quer 568×320 und 667×300 (auch nach falscher Antwort, höchste Stufe; offenes Tutorial vorher schließen, da `inset: -4px` `scrollHeight` um 4 px erhöht).

- **Übungsbühne:** Lauschebär ist ein Sticker mit weißer Stanzkante (`#centralStageCard > .stage-mascot`, Filter nur am Bild, nicht an der Zeichen-Ebene `.mascot-fx`); bei genug Bühnenhöhe (`> 94 px`) ragt er über die Kartenecke (Karte dann `overflow: visible`, `.stage-burst-layer` clippt selbst), erst bei knapper Bühne (`≤ 94 px`) sitzt er innen. `#exerciseModuleCard` bekommt bewusst keinen eigenen `z-index` (kein Stacking Context), damit der Sticker (`.stage-wrapper`, `z-index: 2`) immer über dem Aufgabenmodul liegt statt dahinter abgeschnitten zu werden, während Popovers (`.module-inline-popover`, `z-index: 35`) und Hinweis-Blasen (`.modes-root-hint-bubble`, `z-index: 30`) über dem Sticker schweben. Erfolg = Resonanz aus js/mascot-fx.js (Ringe in der festen Ebene `#fxOverlayLayer`, Aufhellen in `.stage-burst-layer`); `.stage-celebrate` bleibt nur als Haken für die Signaturen der Bonus-Themes. Die Einstellung „Lauschebär-Sticker in Übungen“ (`profile.showStageSticker`, js/exercise-stage.js) setzt `<html data-stage-sticker="off">` und blendet ihn samt Querformat-Eck-Begleiter aus; bei „… treffen“ & Stereobild bleibt er.

- **Momente auf der Bühne** (`.stage-moment-line`, js/stage-moments.js): drei Zeilen, die nach einer richtigen Antwort für gut zwei Sekunden die gewohnten ersetzen und deren Klassen tragen. Neue Bühnenarten, die Zeilen ausblenden oder dem Sticker Platz lassen, auch damit prüfen. Der Übungs-Smoke misst auch nach richtiger Antwort, zeigt dabei aber keine Momente.

- **Übungen (`#viewExercise`, `#viewWarmup`, `#whySoundBackdrop`):** 16-px-Karten, 8-px-Parameter-Chips mit ausklappbarem CSS-Chevron (`::after`), automatische Segment-Leisten für 2er–4er-Popovers, Stereobild-A/B-Umschalter und Einsing-Phasen, volle Bühnenbreite mit Pastell-Zuständen & Eyebrow-Farben (Signature-Themes behalten per höherer Spezifität eigene Bühnen-Akzente). Modulgrößen: Doppelsystem 176–236 px, Standard-Bühne 116 px auf Tablet/Web, Stereobild-Halbkreis 172 px. Weiße Diagnose-Karte mit Start-Streifen und Salbei-/Flieder-Knöpfen. **Pillen-Fenster** (`.module-inline-popover`) tragen die Farbe ihrer Pille als `pop-accent-sage|peach|lilac` (Regler & gewählte Option über `--pop-accent`; Logik-Test vergleicht mit `PILL_POPOVER_PAIRS`; `aria-expanded` der Pille folgt dem Fenster automatisch, Escape schließt es und gibt den Fokus an die Pille zurück). Fenster mit nur einem Bedienelement zeigen keine Beschriftung („Tempo:“ nur `visually-hidden`), mehrreihige Fenster kurze Zwischenüberschriften ohne Doppelpunkt (`.popover-section-label`, `formatPopoverSectionLabel`). Schwebende Glas-Kapsel unten (`#bottomNav` in Menüs, `.dock-bar` in Übungen/Einsingen, Maße in [ui-navigation.md](ui-navigation.md)): höchstens 440 px breit, mit frei stehenden Loop-/Weiter-Symbolen und Vektor-SVG-Play/Stop-Icons.

## Hoch- & Querformat

- Keine Hochformat-Sperre (`manifest.webmanifest`: `"orientation": "any"`, `sync-android.sh`: `"unspecified"`).
- Im Querformat ab 600 px Breite öffnet sich `.app-shell` bis `1120px`; Übersichten nutzen 2–4 Spalten, Fließtext bleibt bei max. ~760 px.
- Desktop & Tablet (`height > 540px`): `#viewExercise` und `#viewWarmup` bleiben im einspaltigen Fokus-Pult (zentriert auf `max-width: 720px`, `.dock-bar` auf `520px`).
- Flache Querformat-Phones (`max-height: 540px`, ab 600 px Breite): Übungen & Singen schalten auf ein kompaktes 2-Spalten-Layout mit zentrierter Transportleiste (`.dock-bar`, via `syncExerciseLandscapeDock()`); `fitExerciseLayout()` prüft beide Spalten über `isExerciseLandscapeSplit`. Ausnahmen:
  - Doppelsystem-Übungen blenden die Bühne aus (Notensystem nutzt die ganze linke Spalte, `fits()` überspringt die Bühnen-Mindesthöhe).
  - „… treffen“ (`.is-sing-match`): Bühne mit Singspur über die volle Höhe links, oberes Modul rechts über dem Mikrofon-Feld.
  - „Griffe setzen“ (`.tab-place-grid`): Griffbrett rechts über die volle Höhe, links Bühne, Knöpfe und Transportleiste (40 % Breite) untereinander. „Tab-Diktat“ (`.tab-dict-grid`) nutzt dasselbe Layout mit 47 %, weil links auch der Tab steht.
  - Einsing-Helfer: links Steuerpult (Kopfkarte → Klaviatur & Halbton-Knöpfe → Transportleiste), rechts Bühne in voller Höhe (verdichtet per `@container exstage`).
- Flache Phones (≤ 500 px Höhe) verdichten zusätzlich die Abstände.
- **Diktate** (`#degreeButtonsGrid.dictation-grid`: Rhythmus-, Melodie-, Zweistimm-, Akkordfolgen-Diktat, Jazzphrasen): Im flachen Querformat teilen sich Referenz, Demo und „Nur Hören“ eine Zeile, die Tastenzeilen darunter teilen sich die Resthöhe (bis 44 px, Schlussabschnitt in `css/exercise-fit-touch.css`). Dort keine festen Tastenhöhen je `.fit`-Stufe ergänzen. Lauschebär dockt dann nicht in die Referenzzeile. Lange Sprachen brechen in dieser Zeile um (fr, es, it, ar prüfen).
- **Tippflächen der Referenzzeile:** „Grundton“/„Takt nochmal“ und „Demo“/„Nur Hören“ liegen im Hochformat 5 px auseinander. Ihre unsichtbaren Flächen (`::before`) wachsen deshalb voneinander weg: oben in die Bühne, unten zur Tastatur. Der Smoke-Test meldet `pointer: fine` und sieht das nicht, nur echte Touch-Emulation.
