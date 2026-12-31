---
paths:
  - "js/learning-paths.js"
  - "js/categories.js"
  - "js/categories-progress.js"
  - "js/categories-intervals.js"
  - "js/categories-notation.js"
  - "js/categories-quickmix.js"
  - "js/knowledge-ui.js"
  - "js/knowledge-demos.js"
  - "js/exam.js"
  - "js/exam-setup.js"
  - "js/exam-review.js"
---

# Ansichten

## Übungsauswahl (`#viewCategory`)

- **Übungsauswahl (`#viewCategory`, js/categories.js):** Aufgabentyp-Menü und Stufen-Auswahl als gruppierte weiße Karten (`.category-types-list`, `.subpage-nodes-grid`) mit linksbündigen Überschriften (`.cat-sec-head`, `.subpage-section-title`), Kacheln `.node-circle` und Listen-Zeilen (`.category-type-card`, `.subpage-node-btn` via `enhanceCategoryLevelRows`). Fortschritts-Signale (`Start`, Ring, Häkchen, `Auffrischen`, `Als Nächstes`) stehen rechts in `.node-row-trail` vor dem Chevron; Prüfung, „So funktioniert’s“ und Theorie-Link teilen sich eine Abschluss-Karte (`appendCategoryPageFooter`). Je Kategorie eine Builder-Funktion in `CATEGORY_PAGE_BUILDERS`; `openCategoryPage` verteilt nur. 2er-/3er-Filterreihen (`.notation-key-quick-row`) erscheinen automatisch als Segment-Leisten.
- **Gliederung und Querverweise:** `renderCategoryTypeMenu` fasst aufeinanderfolgende Einträge mit gleichem `group` zusammen. Die Notationsseite ordnet nach Tätigkeit (`NOTATION_MENU_GROUPS`: lesen, bilden, Diktate, Musiklehre, Gitarre & Bass), neue Übungen dort eintragen. Steht Ähnliches in einer anderen Kategorie, führt ein Knopf unter der Gruppe hin (`groupEndHtml`, `.cat-cross-links`, z. B. `NOTATION_DICTATION_LINKS`), keine zweite Zeile in der Liste.
- **Tabulatur-Seite** (`renderTablaturePageHtml`): Die Reiter nennen nur ein Wort, deshalb steht der Satz zur Übung auch ohne „Details“ da (`.is-always-shown`) und grenzt Ähnliches ab: „Hören“ wählt aus, „Diktat“ schreibt, „Setzen“ ist eine Aufgabe, das Griffbrett ein Nachschlagewerk. Die Zeile zum Griffbrett erscheint nur, wenn eine Gitarre zu sehen ist, denn es kennt keine Bass-Stimmung. `openTablaturePage(mode)` öffnet die Seite gleich beim passenden Teil.
- **Melodien** (gleichmäßig, rhythmisch, Kombi-Diktat): sechs Stufen, darüber zwei Umschalter für Tonart und Umfang (`renderMelodyVariantToolbar`, Auswahl in `melodyKeyMode` und `melodyOctaveMode`). Der Fortschritt zählt je Variante. Was in den ausgeblendeten Varianten geübt ist, nennt die Zeile „Auch geübt: …“ an der Stufe (`renderMelodyVariantNote`, nur mit „Fortschrittshinweisen“). Im Entdecker-Modus entfällt der Umfang.

## Lernpfade (`#viewPaths`, `#viewPathDetail`)

- **Lernpfade (`#viewPaths`, `#viewPathDetail`, js/learning-paths.js):** Unterseiten des Reiters „Übungen“ (kein eigener Reiter). Nutzen die Listen-Zeilen der Übungsauswahl – die Clean-Selektoren `#viewCategory …` sind dafür auf `:is(#viewCategory, #viewPaths, #viewPathDetail) …` erweitert (Kompakt-Modus `:not(.show-category-details)` gilt nur für `#viewCategory`). Aktiver Pfad als Zeile `#homePathRow` in der Aktionskarte der Startseite, Einstieg `#homePathsEntry` unter den Kategorien (nur ohne aktiven Pfad), Abschnitt `#spaceLearningPathWrap` im Konto.

## Wissen (`#viewKnowledge`)

- **Wissen (`#viewKnowledge`, `#viewKnowledgeDetail`, `#viewCategoryHelp`, js/knowledge-ui.js):** 0,75-rem-Header-Abstand wie Startseite & Konto, Segment-Reiter (`#knowledgeTabsRow`), thematisch gruppierte Listen-Karten (`.k-hub-section`, `.k-card-group`) für Theorie (5 Abschnitte, „Klang & Produktion“ im Entdecker-Modus ausgeblendet), Artikel (3 Abschnitte in `KNOWLEDGE_ARTICLE_GROUPS`), Instrumente (2 Abschnitte) und Suchergebnisse. Der „Details“-Schalter der Übungsauswahl sitzt auch im Kopf des ersten Abschnitts jedes Reiters (`mountKnowledgeDetailsToggles`, gleiche Einstellung `profile.showCategoryDetails`); aus = Kompaktzeilen ohne `.ref-hub-sub` und `.k-tab-intro`, Suchergebnisse bleiben ausführlich. Detail-Module und Kategorie-Hilfen: Flächenkontrast-Innenboxen, Pastell-Tags, Segment-Leisten für 2er-/3er-Filter, Salbei-Hörknöpfe (`.btn-tool`) und eine weiße Abschluss-Karte („Jetzt im Gehör trainieren“) als einziger Primär-CTA.

## Werkzeuge (`#viewTools`)

- **Werkzeuge (`#viewTools` + 10 Unteransichten):** Hub mit 0,75-rem-Header-Abstand (max. 720 px zentriert), 3 thematische Listen-Karten (`.tools-hub-section`, `.tools-card-group`, `.tool-hub-row`: Üben & Stimmen in Salbei, Instrumente in Pfirsich, Theorie & Umrechnen in Flieder – letzteres im Entdecker-Modus ausgeblendet). Unteransichten: Flächenkontrast-Innenboxen, Salbei-Hörknöpfe, flacher Primär-Startknopf (Pfirsich-Soft im laufenden Zustand), einheitliche „Direkt weiterüben“-Abschlusskarte (`.tool-train-bridge-wrap`). Das Griffbrett behält seine themen-spezifische Oberfläche (`--fb-board-bg`) mit feiner Tiefen-Schattierung. Von dort führen „Griffe setzen“ und „Tabulatur“ in die Übungen und der Link im Streifen „Als Tab“ ins Wissen.

## Prüfungen (`#viewExamSetup`, `#viewExamResult`)

- **Prüfungen (`#viewExamSetup`, `#viewExamResult`, Verlauf im Konto-Blatt, js/exam.js):** Auswahl ohne doppelten Hero-Kasten, Segment-Leisten für Optionen (bzw. kompakte Entdecker-Karte), gruppierte Listen-Karten (`.exam-card-group`, Bestwert rechts + Chevron) für Direktstart je Stufe, eigene Karte für „Eigene Zusammenstellung“ (Intervalle & Solfège). Auswertung: rahmenlose Hero-Karte, 48-px-Pastellkachel, 3er-Kennzahlenleiste (`.exam-metrics-strip`), gruppierte Rückschau mit 32-px-Status-Kacheln & Salbei-Hörknöpfen. Das Verlaufs-Blatt nutzt dieselbe Kennzahlenleiste und ein randloses Lösch-Banner.
