---
paths:
  - "js/knowledge-figures*.js"
  - "css/knowledge-figures*.css"
  - "js/guide-figures*.js"
  - "css/guide-figures.css"
  - "knowledge/guides/*.js"
  - "knowledge/copy/guides.js"
  - "knowledge/copy/*.js"
  - "knowledge/references/*.js"
---
# Grafiken im Wissen

Ziel: weniger Text, mehr Bild, ohne dass Inhalt verloren geht. Muster ist das Modul „Akkorde“ (`renderChordsReferenceHTML`, [js/knowledge-figures-chords.js](../../js/knowledge-figures-chords.js)).

## Umbau eines Moduls

- **Was das Bild zeigt, steht nicht noch einmal im Text.** Der Absatz nennt die Idee in ein bis drei Sätzen, das Bild den Aufbau, die Bildunterschrift die eine Sache, auf die man achten soll. Nachschlagelisten zeigen eine Auswahl und einen Eintrag statt aller Karten untereinander.
- **Fachliche Aussagen nicht streichen**, ohne dass Bild oder Bildunterschrift sie übernehmen. Die Texte sind fachlich geprüft (PR 262 und 265): alte und neue Fassung Satz für Satz vergleichen.
- **Interaktiv nur, wenn der Vergleich etwas erklärt** (Dur gegen Moll, Springen gegen kurze Wege). Sonst ein stehendes Bild. Ein Tipp zeigt und spielt das Gewählte zugleich.
- **Nüchtern:** keine Figuren, Gesichter, Konfetti oder Metaphern im Bild. Bewegung nur, wenn sie etwas zeigt (ein Ton wandert), und nie bei reduzierter Bewegung.
- Geänderte Texte in `knowledge/copy/` nur mit `de` und `en` stehen lassen, damit `knowledge-batch.py` sie für die übrigen Sprachen als offen meldet.

## Bausteine

- **Rahmen:** `registerKnowledgeFigure(id, def)` und `${renderKnowledgeFigureHTML(id)}` im Renderer. Auswahl, Bild, Bildunterschrift, Hörknöpfe, Ansage, Fokus und wandernde Marken laufen von selbst, die Felder von `def` stehen in [js/knowledge-figures.js](../../js/knowledge-figures.js). `bindKnowledgeAudioButtons` bindet die Grafiken mit.
- **Klaviatur:** `buildFigureKeyboardSVG` mit Tönen, Klammern (`buildFigureStackBrackets`: Halbtöne) und Wanderpfeilen. Tonumfang innerhalb einer Grafik gleich lassen, damit man vergleichen kann.
- **Stimmenlinien:** `buildFigureVoiceLinesSVG` für Stimmführung, Basslinien, Melodien und Kontrapunkt. Liegende Töne sind breite Linien. `column.sub` setzt eine zweite Beschriftungszeile, `tone.focus` hebt eine Linie hervor (Muster `cadence-lexicon`).
- **Melodielinien:** `registerLineFigure` in [js/knowledge-figures-lines.js](../../js/knowledge-figures-lines.js) für eine oder mehrere Stimmen mit Tondauern. Die Höhe folgt den Tonstufen, damit parallele Terzen auch parallel aussehen.
- **Nur für Töne und Skalen** ([js/knowledge-figures-scales.js](../../js/knowledge-figures-scales.js)): `buildFigureWavePairSVG` (zwei Töne als Schwingung, Treffpunkte der Wellenberge), `buildFigureScaleStairsSVG` (Tonleiter als Treppe mit Weg), `buildFigureStepBrackets` (Ganz- und Halbtonschritte über der Klaviatur), Helligkeits-Raster der Modi.
- **Tonarten** (`js/knowledge-figures-keys.js`): `getFigureKey(pos)` liefert Namen, Vorzeichen und Grundtöne nach dem Platz im Zirkel (−6 bis 6). `buildFigureCircleSVG` (Zirkel mit Feldern und Wegen), `buildFigureStaffSVG` (Notenzeile) und `buildFigureSharedTones` (gemeinsame Töne) sind auch anderswo nutzbar. Ein durch ein Vorzeichen veränderter Ton ist dunkel (`is-altered`).
- **Tonnamen im Text:** `{fis}` in `knowledge/copy/keys.js` und `circle.js` füllt `fillKeyFigureText` in der eingestellten Schreibweise.
- **Rhythmus** (`js/knowledge-figures-rhythm.js`): `buildFigureBeatGridSVG` (Taktraster mit Schlägen, Dauerbalken, Gruppenklammern, Zählzeiten), `buildFigureNoteValueGlyph`, `playFigureRhythm` für Schlagmuster samt Hervorhebung.
- **Notenzeile** (`js/knowledge-figures-notation.js`): `buildFigureNotationStaffSVG` mit Namen, farbigem Hof und wandernden Noten, `getFigureStaffNote` liefert Platz, Name und MIDI-Nummer.
- **Vortragszeichen** (`js/knowledge-figures-marks.js`): `buildFigureToneTraceSVG` zeichnet Tonhöhe, Dauer und Lautstärke aus denselben Ereignissen, die `playNotationTermDemo` spielt. Neue Begriffe im Katalog erscheinen von selbst in der letzten Reihe ihrer Gruppe.
- **Griffbrett** (`js/knowledge-figures-tablature.js`): `buildTabNeckSVG` (hohe Saite oben wie im Tab, Kapo, hervorgehobene Saite), `buildTabSignCurveSVG` (Tonhöhenverlauf aus `planTabHits`).
- **Zeitraster:** `buildFigureTimelineSVG` ([js/knowledge-figures-timeline.js](../../js/knowledge-figures-timeline.js)) zeigt Spuren über der Zeit (Silben, Anschläge, Arrangements). `buildFigureArrangementLanes` und `playFigureArrangement` nehmen dieselben Spurdaten, damit Bild und Klang nicht auseinanderlaufen.
- **Modellstimme:** `playFigureVoice` (js/knowledge-figures-vocals.js) singt genau die Teiltöne, die das Spektrum zeigt. Als berechneten Klang kennzeichnen, echte Aufnahmen über `playFigureChoir`.
- **Auswahlformen:** `variant` `triple`, `quad`, `pairs` (feste Spalten), `words` (Wörter verschiedener Länge), `ladder` (Lautstärkeleiter) in `css/knowledge-figures-notation.css`.
- **Tabellen:** `.k-figure-table` mit `.is-extensions` (Zahlenreihen), `.is-recipe` (Bauplan-Raster) und `.is-names` (Vergleich mit breiter erster Spalte).
- **Ton:** `playKnowledgeChord` und `playKnowledgeChordSequence` (js/knowledge-demos.js). `onStep` meldet den hörbaren Schritt für die Hervorhebung.
- **Klang** ([js/knowledge-figures-sound.js](../../js/knowledge-figures-sound.js), lädt vor Physik, Intonation und Produktion): `buildFigureCurvePath` (Kurve aus einer Funktion), `buildFigureFreqAxis` (20 Hz bis 20 kHz, jede Oktave gleich breit), `buildFigureFilterSVG` (EQ-Kurve mit der Formel des Web-Audio-Filters), `buildFigureBeatsSVG` (Schwebung in einer Sekunde), `buildFigureCentScaleSVG`. Ton über `playKnowledgeFreqs` und `playKnowledgeFreqSteps`. Kurven rechnen statt zeichnen, damit Bild und Ton dieselben Werte haben.
- **Knopf- und Vorlesetexte** aus `knowledge/copy/` durch `stripFigureMarkup` schicken: Arabisch und Urdu enthalten dort `<span dir="ltr">`.
- **Farben:** Grundton Salbei, Terz Pfirsich, Quinte Flieder, Septime dunkel, Farbton umrandet, überall gleich und nie ohne Zahl oder Tonnamen. In der Stufenleiste (`variant: "degrees"`) steht die Farbe für Dur, Moll und vermindert, die gewählte Stufe behält sie und trägt einen Ring. Tonnamen über `formatFigureToneName`, damit H/B und Es/E♭ der Einstellung folgen.
- **Neues Thema:** eigene Datei `js/knowledge-figures-<thema>.js`, Platzhalter in `index.html`, Eintrag in `LAZY_MODULE_SPECS` und dort in den `deps` von `knowledge-ui`, dazu `text-smoke-scope.py`, `i18n-batch.py` und `scripts/tests/lib/suites.js`. Neue allgemeine Bausteine in `js/knowledge-figures.js`, ihre SVG-Klassen auch in `css/forced-colors.css`.
- **Suche:** In `extractRefBodyTextForSearch` `collectKnowledgeFigureCaptions(html)` anhängen, sonst findet sie nur den Startzustand.
- **Test:** Je Thema eine eigene Datei `scripts/tests/knowledge-figures-<thema>.test.js` mit Suite (Vorlage `knowledge-figures.test.js`). Prüfen, dass Bild, Klang und Text dieselben Töne nennen.

## Anleitungen

Die Seiten „So funktioniert’s“ (`knowledge/guides/`, `#viewCategoryHelp`) erklären eine Übung durch Ausprobieren statt durch Text. Welche Anleitung welches Skript lädt, steht in `GUIDE_FIGURE_MODULES` ([js/categories.js](../../js/categories.js)).

- **Aufbau** (`registerGuideLayout`, [js/guide-figures.js](../../js/guide-figures.js)): ein Satz Einleitung, „Probier es aus“, „Was mit den Stufen dazukommt“, bei Bedarf „Weitere Übungen“, „Knöpfe in der Übung“. Höchstens eine weitere Grafik, wenn die Übung eigene Zeichen hat.
- **Probe-Aufgabe** (`registerGuideQuiz`): hören, antworten, vergleichen, mit den Antworten der ersten Stufe. Nichts wird gewertet oder gespeichert. Das Bild verrät die Lösung erst nach der richtigen Antwort, auch im Vorlesetext.
- **Stufen** kommen aus den Funktionen der Übung (`getIntervalPoolForLevel`, `getCadencePoolForLevel`, `getTabReadPlaces`), nie aus einer eigenen Liste.
- **Übungsliste:** Name wie auf der Kachel, ein kurzer Satz. Was die Probe-Aufgabe zeigt, steht nicht noch einmal da.
- **Knöpfe** sehen aus wie in der Übung (`GUIDE_BUTTONS`), ihre Texte stehen gemeinsam in `knowledge/copy/guides.js`, je höchstens sechs Wörter.
- **Singen** hat keine Probe-Aufgabe: Phasen, Tonumfänge und Programme samt Dauer kommen aus [js/warmup.js](../../js/warmup.js).
- **Tabulatur** (`js/guide-figures-tab-exercises.js`): Rückmeldungen nach einer falschen Antwort kommen aus der Übung (`explainTabEarChoice`, `explainTabChordChoice`, `explainTabPlaceGrip`). Ton- und Phrasenbeispiele folgen Gitarre oder Bass, Akkorde zeigen immer die Gitarre. Läuft der Tab im Bild mit, bekommt das Griffbrett `steps: false`.
- **Notation:** Übungen stehen in den Gruppen der Auswahlseite (`NOTATION_MENU_GROUPS`, `label` im Aufbau).
- **Produktion** (`js/guide-figures-production.js`): Alle Beispiele spielt `playStudioMix` mit den Werten der Übungen (`STUDIO_*`, `SOUNDSTAGE_*`), die Wellenformen rechnet `getGuideCompCurve` aus denselben Kompressor-Einstellungen. Neue Stufen einer Übung auch in `GUIDE_MIX_EXERCISES` und in den Texten ergänzen.
- **Lange Wörter:** Texte im Bild brechen nicht von selbst um. `splitGuideLabel` teilt Kacheltexte, `clampGuideTextX` hält sie im Bild, `buildGuideLead` setzt den Satzschluss der Sprache. Vor dem Merge bei 360 px auch Ukrainisch, Finnisch, Ungarisch und Arabisch ansehen, denn der Layout-Smoke misst keine SVG-Texte.
- **Test:** `scripts/tests/guide-figures.test.js`, neue Anleitungen dort in die Listen aufnehmen.
