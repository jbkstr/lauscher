---
paths:
  - "styles.css"
  - "index.html"
  - "js/navigation.js"
  - "js/profile.js"
  - "js/categories.js"
  - "js/learning-paths.js"
  - "js/knowledge-ui.js"
  - "js/knowledge-bridge.js"
  - "js/exam.js"
  - "js/exercises.js"
  - "js/exercise-stage.js"
  - "js/exercise-notation.js"
  - "js/warmup.js"
  - "js/onboarding.js"
  - "js/practice-insights.js"
  - "js/metronome.js"
  - "js/tuner.js"
  - "js/freeplay.js"
  - "js/fretboard.js"
  - "js/piano-guide.js"
  - "js/drone.js"
  - "js/nashville.js"
  - "js/capo.js"
  - "js/transpose.js"
  - "scripts/text-layout-smoke.js"
  - "scripts/text-smoke-scope.py"
  - "scripts/browser-smoke.js"
---

# UI-Design & Ansichten

Wie die Oberfläche aufgebaut ist (Clean-Design, Stand Dez. 2026). Gemeinsame Grundregeln (feste Übungshöhe, `:hover`, Barrierefreiheit, Schrift) stehen in [AGENTS.md](../../AGENTS.md).

## Grundlagen

- **Themes** laufen über CSS-Variablen und `data-theme` / `data-appearance` / `data-lang` auf `<html>`; RTL (Urdu, Arabisch) über `dir="rtl"`. Ausgewählt wird nur in den App-Einstellungen („Optik & Farbschema“). Im Konto gibt es nur den Farbdesigner (`#spaceThemesCard`) für die 3 eigenen Plätze.
- **Schriften Lauscher Sans & Lauscher Display:** Basis-UI & Fließtext nutzen **Lauscher Sans** (SIL OFL 1.1, angepasster Fork von Andika 7.000 mit eingebackenen Zeichenvarianten, ergänztem `♮` und optisch zentrierten Metriken; [fonts/LauscherSans/](../../fonts/LauscherSans/), [scripts/build-font.py](../../scripts/build-font.py)) mit 4 echten Gewichten + Kursiv: 100–499 → Regular (400), 500–649 → Medium (500), 650–749 → SemiBold (600), 750–1000 → Bold (700). Haupt-Überschriften, Marke, Artikel-/Dialog- und Bühnen-Titel nutzen `--font-display` (**Lauscher Display**, SIL OFL 1.1, angepasster Ysabeau-Fork `wght=700` mit `lnum`, 1,08× Skalierung, `-0.01 em` Tracking und `♯/♭/♮`; [fonts/LauscherDisplay/](../../fonts/LauscherDisplay/), [scripts/build-display-font.py](../../scripts/build-display-font.py)). Für Urdu/Arabisch bleibt (auch für `--font-display`) die arabische Schrift-Kette. Keine sonstigen `font-family`-Werte (auch kein Monospace); Ausnahmen: SVG-`<text>` mit `font-family`-Attribut und Canvas (`ctx.font`) – dort „Lauscher Sans“ explizit nennen. index.html lädt die 4 aufrechten Sans-Schnitte und Lauscher Display per `<link rel="preload">`; das Build-Skript entfernt diese Links im Bundle.
- **Browser-Rückfälle:** Neue `color-mix()`-Deklarationen bekommen davor eine einfache Farbe als Rückfall; Layouts, die von `@container exstage` abhängen, brauchen eine Entsprechung unter `:root.no-container-queries` (Klasse setzt app.js per `CSS.supports`). In `#viewExercise` reichen meist die `.fit-*`-Stufen (Rückfall-Regeln mit `:where(:root.no-container-queries …)`-Präfix halten die Spezifität gleich); `#viewWarmup` hat keine `.fit-Stufen` und nutzt Medienabfragen über die Fensterhöhe. Jede Bühnenart steht mit Begründung in `NO_CONTAINER_QUERY_FALLBACKS` (guards-css.test.js). Prüfen: `runLauscherSmoke({ emulateNoContainerQueries: true })` entfernt im iframe alle `@container`-Regeln wie Safari 15.4–15.x; `profilePatch` setzt Profil-Optionen für den Lauf (z. B. Abstandshilfe). Mindestversionen: Tabelle in [README.md](../../README.md#browser-support).
- **Safe-Areas:** `viewport-fit=cover` in index.html, Abstände über `env(safe-area-inset-*)` bzw. `--safe-area-inset-*` (z. B. `.app-shell`). Neue randnahe Vollbild-Elemente ebenso absichern.
- **Inline-Skript im `<head>`** von index.html setzt Theme, Sprache und `data-first-run` vor dem ersten Rendern. Kommen Themes oder Sprachen dazu, muss es angepasst werden.
- **Bilder** für die Oberfläche (z. B. `icons/app-icon.jpg` im Über-Fenster) per CSS `url(...)` einbinden – so bettet das Mobile-Bundle sie automatisch als Base64 ein.
- **Bonus-Themes** (Konzertsaal, Mitternachts-Jazz, Analog-Studio, Klangkosmos; Freischaltung in js/achievements.js): Charakter nur über Palette, feine Texturen (data-URI-SVG, `feTurbulence`) und Signatur-Details an Überschriften, Kartenkanten, Primärknöpfen, unterer Leiste und Bühne – **keine Deko-Leisten oben** (Vorhang, Holzleiste o. Ä.), die Statusleiste folgt nur Hell/Dunkel (`syncNativeSystemBars`). Regeln in der styles.css-Sektion „BONUS-THEMES „KONZERTSAAL“, „ANALOG-STUDIO“ & „KLANGKOSMOS““ (vor „THEME-AUSWAHL: MINI-SZENEN“), Freischalt-Szenen unter „FREISCHALT-DIALOG“. Gegen die Clean-Design-ID-Selektoren helfen `:is(#viewHome, …)`-Selektoren; Bewegung immer mit `prefers-reduced-motion`-Abschaltung.
- **Wiederkehrende Maße:** 8-px-Parameter-Chips, 12/8-px-Segment-Leisten, 16-px-Karten, 40-px-Listen-Kacheln (Radius 12), Pastell-Kacheln (Salbei, Pfirsich, Flieder), rahmenlose weiße Karten ohne 3D-Kanten oder Diagonal-Verläufe, Überschriften über den Karten statt Karte-in-Karte.

## Icon-Regelwerk (Dez. 2026)

- **Einzige Quelle: [js/icons.js](../../js/icons.js)** (`LAUSCHER_ICON_PATHS`, lädt vor audio.js/knowledge.js). Im Markup `<svg data-icon="id" width height></svg>` (füllt `hydrateLauscherIcons` beim Laden), in JS `getLauscherIconSVG(id, { size, className, strokeWidth })`. Alle Icons: 24er-Raster, Linien 2 px mit runden Enden, `currentColor`, Notenköpfe gefüllt. Keine neuen Inline-SVGs oder Text-Glyphen („I–V“, „Do“) als Symbol – fehlende Motive im Register ergänzen.
- **Drei Ebenen, nie vermischen:** Kategorie = gezeichnetes Motiv (`cat-*`, Startseite & Wissen, gleiche Motive) · Aufgabentyp = Tätigkeit aus festem Vokabular (`type-*`; gleiche Tätigkeit = gleiches Icon in allen Kategorien, z. B. `type-mic` für alle „… treffen“, `type-play` für MIDI-Spielen, `type-custom` für „Eigene Auswahl“) · Stufe = Ziffer.
- **Kacheln:** Symbol-Kacheln (Aufgabentypen `.node-type-icon.tone-*`, Werkzeuge, Wissen, Abschluss-Karte, Prüfungs-Sonderkacheln `.exam-row-tile.is-icon`) haben die volle Pastellfläche mit `--icon-ink`. Stufen-Kacheln (`.node-level-num.tier-1/2/3`, Prüfungs-Ziffern) die zarte Fläche; Farbe = Schwierigkeit relativ zur höchsten Stufe der Seite (Salbei → Pfirsich → Flieder), nicht die Kategoriefarbe.
- **Kategorie-Seiten (js/categories.js):** Aufgabentyp-Icons über `CATEGORY_TYPE_ICONS` (Abschnitts-ID → Icon-ID, `badge:…` für Schlüssel/Vorzeichen) und `renderCategoryTypeTile`; Stufen-Kacheln als leere `<div class="node-circle"></div>` – `renderCategoryLevelTiles` setzt Ziffer & Farbstufe (`data-level-num` oder „Stufe N:“ im Titel). Keine `badgeHtml`/`circle`/Badge-Texte mehr in Buildern.
- **Dur/Moll:** Kadenzen und Solfège zeigen Dur und Moll nicht als getrennte Aufgabentypen, sondern als Segment-Leiste oben auf der Stufen-Seite (`renderCategoryTonalitySegment` / `bindCategoryTonalitySegment`, Wahl in `_categoryTonalityPref`). Im Entdecker-Modus verschwindet die Leiste, wenn nur eine Tonart erlaubt ist.
- **Untere Leiste:** nur Icons (Werkzeuge-Reiter = Notenpult `nav-tools`), keine Beschriftung.

## Navigation & Startseite

- Untere Leiste `#bottomNav` mit 4 Reitern: Übungen (`home`) | Werkzeuge (`tools`) | Wissen (`knowledge`, erster Reiter heißt „Theorie“) | Konto (`space`).
- **Werkzeuge** (`#viewTools`) mit 10 Unteransichten: Metronom `#viewMetronome`, Tuner `#viewTuner`, Freies Spiel/Klang-Labor `#viewFreeplay`, Griffbrett `#viewFretboard`, Klaviatur `#viewPianoGuide`, Bordun `#viewDrone`, Quintenzirkel `#viewCircle`, Nashville `#viewNashville`, Kapodaster `#viewCapo`, Transponierende Instrumente `#viewTranspose`.
- **Startseite:** Lauschebär steht frei (ohne Rahmen) neben dem Zitat, das als Sprechblase mit Zipfel zu ihm zeigt (`.hero-mascot-btn`, `.hero-bubble::before`, RTL gespiegelt). „Weiterüben“ ist ein schwebender Knopf (`#quickStartBtn.home-continue-fab`). Ist im Profil ein Name gesetzt, sprechen Startseiten-Zitate und Übungs-Bühne den Nutzer persönlich an (`getProfileUserName`, `getPersonalized…StageSubtext`).
- **Übungsbühne:** Lauschebär ist ein Sticker mit weißer Stanzkante (`#centralStageCard > .stage-mascot`, Filter nur am Bild, nicht an der Zeichen-Ebene `.mascot-fx`); nur bei `@container exstage (min-height: 185px)` ragt er über die Kartenecke (Karte dann `overflow: visible`, `.stage-burst-layer` clippt selbst), sonst sitzt er innen. Erfolg = Resonanz aus js/mascot-fx.js (Ringe in der festen Ebene `#fxOverlayLayer`, Aufhellen in `.stage-burst-layer`); `.stage-celebrate` bleibt nur als Haken für die Signaturen der Bonus-Themes. Die Einstellung „Lauschebär-Sticker in Übungen“ (`profile.showStageSticker`, js/exercise-stage.js) setzt `<html data-stage-sticker="off">` und blendet ihn samt Querformat-Eck-Begleiter aus; bei „… treffen“ & Stereobild bleibt er.

## Hoch- & Querformat

- Keine Hochformat-Sperre (`manifest.webmanifest`: `"orientation": "any"`, `sync-android.sh`: `"unspecified"`).
- Im Querformat ab 600 px Breite öffnet sich `.app-shell` bis `1120px`; Übersichten nutzen 2–4 Spalten, Fließtext bleibt bei max. ~760 px.
- Desktop & Tablet (`height > 540px`): `#viewExercise` und `#viewWarmup` bleiben im einspaltigen Fokus-Pult (zentriert auf `max-width: 720px`, `.dock-bar` auf `520px`).
- Flache Querformat-Phones (`max-height: 540px`, ab 600 px Breite): Übungen & Singen schalten auf ein kompaktes 2-Spalten-Layout mit zentrierter Transportleiste (`.dock-bar`, via `syncExerciseLandscapeDock()`); `fitExerciseLayout()` prüft beide Spalten über `isExerciseLandscapeSplit`. Ausnahmen:
  - Doppelsystem-Übungen blenden die Bühne aus (Notensystem nutzt die ganze linke Spalte, `fits()` überspringt die Bühnen-Mindesthöhe).
  - „… treffen“ (`.is-sing-match`): Bühne mit Singspur über die volle Höhe links, oberes Modul rechts über dem Mikrofon-Feld.
  - Einsing-Helfer: links Steuerpult (Kopfkarte → Klaviatur & Halbton-Knöpfe → Transportleiste), rechts Bühne in voller Höhe (verdichtet per `@container exstage`).
- Flache Phones (≤ 500 px Höhe) verdichten zusätzlich die Abstände.

## Bedienelemente

- **Dropdowns:** eigene Dropdowns statt `<select>`: `renderProfileSingleDropdown({containerEl, key, options, selectedKey, onSelect})` für Einfachauswahl, Mehrfachauswahl im gleichen Stil (`multi-dropdown-*`). Das offene Dropdown steht in `_openProfileDropdownKey`; Außenklick und Android-„Zurück“ schließen es automatisch.
- **Toasts:** `showAppToast(msg, "success"|"error")` (`#appToast`), Rückgängig über `showUndoToast(msg, onUndo)`.
- **Ein/Aus:** `.account-switch` (`role="switch"`, `aria-checked`).

## Ansichten

- **Konto (`#viewSpace`):** Abschnitte als `.account-section` mit Titel über der Karte (`.account-sec-head`), Listen als `.account-card-group` mit `.account-row`-Zeilen (Kachel, Text, Chevron). Kopf (`.account-hero-head`) gespiegelt zur Startseite: Profil-Begrüßung als Sprechblase links (`.account-hero-copy::before`, oben „Kein Punktestand“, unten Titel `#spaceProfileTitleBadge` und Link „Profil bearbeiten“), Lauschebär frei rechts (`.account-hero-mascot`). Details öffnen im Konto-Blatt `#accountSheetBackdrop` (ein Modal mit Panels `profile`/`achievements`/`day`/`exams`/`mix`/`theme`, `openAccountSheet(kind)` bzw. `data-account-sheet-open`); im Übe-Kalender öffnet ein Tipp auf einen Tag das `day`-Panel (`openPracticeDaySheet`, Tages-Protokoll `achievements.stats.practiceDayLog`, `‹`/`›`-Blättern). „Konto zurücksetzen“ nutzt dieselbe doppeltipp-sichere, abgesetzte Bestätigung mit 2-s-Sperre wie „App zurücksetzen“ (`#profileResetConfirmPanel`). Vor einem Ansichtswechsel aus dem Blatt `dismissAccountSheetForNavigation()` aufrufen.
- **App-Einstellungen (`#settingsBackdrop`):** gruppierte weiße Karten (`.settings-card`) mit Titel darüber (`.settings-sec-head`), `.account-switch`-Schalter, Segment-Leisten (`.settings-seg`), 2-Spalten-Theme-Kacheln (`.settings-theme-grid`) und In-Modal-Unter-Ansichten (`#settingsSubPane`, `openSettingsSubView(subKey)` / `closeSettingsSubView()`, `data-settings-sub-open`) für `explorer-pin`, `distance-help`, `local-reminder`, `tap-latency`, `midi` und `language`. Escape & Android-„Zurück“ schließen zuerst die Unter-Ansicht.
- **Übungsauswahl (`#viewCategory`, js/categories.js):** Aufgabentyp-Menü und Stufen-Auswahl als gruppierte weiße Karten (`.category-types-list`, `.subpage-nodes-grid`) mit linksbündigen Überschriften (`.cat-sec-head`, `.subpage-section-title`), Kacheln `.node-circle` und Listen-Zeilen (`.category-type-card`, `.subpage-node-btn` via `enhanceCategoryLevelRows`). Fortschritts-Signale (`Start`, Ring, Häkchen, `Auffrischen`, `Als Nächstes`) stehen rechts in `.node-row-trail` vor dem Chevron; Prüfung, „So funktioniert’s“ und Theorie-Link teilen sich eine Abschluss-Karte (`appendCategoryPageFooter`). Je Kategorie eine Builder-Funktion in `CATEGORY_PAGE_BUILDERS`; `openCategoryPage` verteilt nur. 2er-/3er-Filterreihen (`.notation-key-quick-row`) erscheinen automatisch als Segment-Leisten.
- **Lernpfade (`#viewPaths`, `#viewPathDetail`, js/learning-paths.js):** Unterseiten des Reiters „Übungen“ (kein eigener Reiter). Nutzen die Listen-Zeilen der Übungsauswahl – die Clean-Selektoren `#viewCategory …` sind dafür auf `:is(#viewCategory, #viewPaths, #viewPathDetail) …` erweitert (Kompakt-Modus `:not(.show-category-details)` gilt nur für `#viewCategory`). Aktiver Pfad als Zeile `#homePathRow` in der Aktionskarte der Startseite, Einstieg `#homePathsEntry` unter den Kategorien (nur ohne aktiven Pfad), Abschnitt `#spaceLearningPathWrap` im Konto.
- **Wissen (`#viewKnowledge`, `#viewKnowledgeDetail`, `#viewCategoryHelp`, js/knowledge-ui.js):** 0,75-rem-Header-Abstand wie Startseite & Konto, Segment-Reiter (`#knowledgeTabsRow`), thematisch gruppierte Listen-Karten (`.k-hub-section`, `.k-card-group`) für Theorie (5 Abschnitte, „Klang & Produktion“ im Entdecker-Modus ausgeblendet), Artikel (3 Abschnitte in `KNOWLEDGE_ARTICLE_GROUPS`), Instrumente (2 Abschnitte) und Suchergebnisse. Der „Details“-Schalter der Übungsauswahl sitzt auch im Kopf des ersten Abschnitts jedes Reiters (`mountKnowledgeDetailsToggles`, gleiche Einstellung `profile.showCategoryDetails`); aus = Kompaktzeilen ohne `.ref-hub-sub` und `.k-tab-intro`, Suchergebnisse bleiben ausführlich. Detail-Module und Kategorie-Hilfen: Flächenkontrast-Innenboxen, Pastell-Tags, Segment-Leisten für 2er-/3er-Filter, Salbei-Hörknöpfe (`.btn-tool`) und eine weiße Abschluss-Karte („Jetzt im Gehör trainieren“) als einziger Primär-CTA.
- **Werkzeuge (`#viewTools` + 10 Unteransichten):** Hub mit 0,75-rem-Header-Abstand (max. 720 px zentriert), 3 thematische Listen-Karten (`.tools-hub-section`, `.tools-card-group`, `.tool-hub-row`: Üben & Stimmen in Salbei, Instrumente in Pfirsich, Theorie & Umrechnen in Flieder – letzteres im Entdecker-Modus ausgeblendet). Unteransichten: Flächenkontrast-Innenboxen, Salbei-Hörknöpfe, flacher Primär-Startknopf (Pfirsich-Soft im laufenden Zustand), einheitliche „Direkt weiterüben“-Abschlusskarte (`.tool-train-bridge-wrap`). Das Griffbrett behält seine themen-spezifische Oberfläche (`--fb-board-bg`) mit feiner Tiefen-Schattierung.
- **Übungen (`#viewExercise`, `#viewWarmup`, `#whySoundBackdrop`):** 16-px-Karten, 8-px-Parameter-Chips mit ausklappbarem CSS-Chevron (`::after`), automatische Segment-Leisten für 2er–4er-Popovers, Stereobild-A/B-Umschalter und Einsing-Phasen, volle Bühnenbreite mit Pastell-Zuständen & Eyebrow-Farben (Signature-Themes behalten per höherer Spezifität eigene Bühnen-Akzente). Modulgrößen: Doppelsystem 176–236 px, Standard-Bühne 116 px auf Tablet/Web, Stereobild-Halbkreis 172 px. Weiße Diagnose-Karte mit Start-Streifen und Salbei-/Flieder-Knöpfen. **Pillen-Fenster** (`.module-inline-popover`) tragen die Farbe ihrer Pille als `pop-accent-sage|peach|lilac` (Regler & gewählte Option über `--pop-accent`; Logik-Test vergleicht mit `PILL_POPOVER_PAIRS`; `aria-expanded` der Pille folgt dem Fenster automatisch, Escape schließt es und gibt den Fokus an die Pille zurück). Fenster mit nur einem Bedienelement zeigen keine Beschriftung („Tempo:“ nur `visually-hidden`), mehrreihige Fenster kurze Zwischenüberschriften ohne Doppelpunkt (`.popover-section-label`, `formatPopoverSectionLabel`). Bündige Abschluss-Leisten (`#bottomNav` in Menüs, `.dock-bar` in Übungen/Einsingen): einheitlich 57 px + Safe-Area, zentrierter 440-px-Transport-Cluster mit frei stehenden Loop-/Weiter-Symbolen und Vektor-SVG-Play/Stop-Icons.
- **Prüfungen (`#viewExamSetup`, `#viewExamResult`, Verlauf im Konto-Blatt, js/exam.js):** Auswahl ohne doppelten Hero-Kasten, Segment-Leisten für Optionen (bzw. kompakte Entdecker-Karte), gruppierte Listen-Karten (`.exam-card-group`, Bestwert rechts + Chevron) für Direktstart je Stufe, eigene Karte für „Eigene Zusammenstellung“ (Intervalle & Solfège). Auswertung: rahmenlose Hero-Karte, 48-px-Pastellkachel, 3er-Kennzahlenleiste (`.exam-metrics-strip`), gruppierte Rückschau mit 32-px-Status-Kacheln & Salbei-Hörknöpfen. Das Verlaufs-Blatt nutzt dieselbe Kennzahlenleiste und ein randloses Lösch-Banner.

## Text-Layout-Smoke-Test ([scripts/text-layout-smoke.js](../../scripts/text-layout-smoke.js))

- Öffnet die App im iframe, ruft alle Ansichten, Fenster, Wissens-Seiten und Übungen (inkl. falscher Antwort & „Warum?“) auf und prüft jeden sichtbaren Text: abgeschnitten (`clip-x/-y`), aus dem Kasten ragend (`spill`), verdeckt (`covered`), seitlicher Überlauf, Wort ohne Trennstrich umbrochen (`word-break`), Zeichen allein in einer Zeile bzw. Satzzeichen am Zeilenanfang (`lone-symbol`, `punct-start` – z. B. französisches „ ?“ oder „)“ nach einer Akkord-Pille), sichtbare Platzhalter.
- Warnungen für „…“-Kürzung in Knöpfen/Überschriften, umbrochene Segment-/Tab-Knöpfe, Silbentrennung in Knöpfen, getrennte Zahl+Einheit, deutsche Reste in anderen Sprachen, Linksbündigkeit in RTL.
- Gegen Fehlalarme: Animationen aus, Doppelmessung, echte Glyphenhöhe per Canvas `measureText` (Andika & arabische Schriften haben hohe Metriken), nur sichtbare Ausschnitte, Swipe-Reihen/eingeklappte Bereiche/Popover ausgenommen.
- Bewusste Ausnahmen in `TEXT_SMOKE_ALLOWLIST` (mit Begründung) oder per `data-text-smoke-allow="…"` / `data-text-smoke="ignore"` im Markup.
- Aufruf: `runLauscherTextSmoke({ langs, groups, screens, viewports })` (Standard: alle Sprachen & Gruppen, 360×640, ca. 25 Min.; `viewports: "full"` ergänzt 667×375 & 1024×768); Ergebnis in `window.__lauscherTextSmoke` (`summary`, `findings` zusammengefasst über Sprachen/Ansichten). `python3 scripts/text-smoke-scope.py` liefert den passenden Aufruf (geänderte Übersetzungszeilen → genau diese Sprachen; Code/CSS → Stress-Auswahl de, fr, pl, uk, ar, ur).
- Nach Änderungen an den Prüfregeln muss `runLauscherTextSmokeSelfTest()` (Prüfseite mit Soll-Befunden und Gegenproben) `ok: true` liefern.
