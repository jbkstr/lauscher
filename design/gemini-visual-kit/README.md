# Gemini-Paket: Lauscher-Bilder & Looks

Mit diesem Paket kann Gemini neue Bilder von Lauscher erstellen (neue Posen, Looks, kleine Illustrationen), die zu Figur, Stil und Marke passen. Fertige Bilder kommen danach zurück ins Projekt, wo Claude Code sie einbaut.

## Inhalt

| Datei | Wofür |
|---|---|
| `lauscher-art-director/` | **Der Gemini-Skill**, als Ordner zum Hochladen. Enthält nur Formate, die Skills annehmen: `SKILL.md` (der Prompt mit Name und Beschreibung), `brand-style-guide.md` (Figur, Stil, Stimmungen, technische Vorgaben, Looks, Checkliste, Dateinamen) und `lauscher-references.pdf` (alle Referenzbilder, eine pro Seite, 22 Seiten). |
| `task-prompts.md` | Fertige Prompts zum Kopieren: neue Varianten, neuer Look, Umziehen, Szenen, Nachbessern, Übergabe. Kann zusätzlich in den Skill, dann reicht im Chat z. B. „Mach Schritt 2a für den Look Studio“. |
| `references/` | Die Referenzbilder aus der PDF als einzelne Bilddateien, **zum Anhängen im Chat**: Modellblatt, Übersichtsbögen aller Posen, Abgabe-Probe (`delivery-check.png`), Farbpalette, App-Icon, Screenshots sowie die 8 Grundstimmungen (`ref_*.png`) und 7 Metal-Grundposen (`metal_ref_*.png`), 512 × 512 px auf Weiß. Weiß statt transparent, weil manche Bild-KIs angehängte Transparenz als Schwarz lesen. Aus den HD-Posen (384 px) gebaut, nur das Logo-Brustbild ist noch klein und daher weich. |
| `poses/standard/*.jpg`, `poses/metal/*.jpg` | Alle Posen der App einzeln (512 px auf Weiß), benannt wie im Übersichtsbogen, z. B. `standard_listening_03.jpg` |
| `redraw-hd.md` | **Anleitung: bestehende Posen in HD neu zeichnen lassen** (Vorlagen mit Namen in `design/gemini-redraw/templates/`, Prompt, Checkliste, Rückweg ins HD-Bundle). |

**Aktualisieren:** `python3 scripts/build-gemini-references.py` baut PDF, `references/` und `poses/` aus den aktuellen HD-Posen neu (nach dem Einbau neuer Posen). Mit `--screens <ordner>` ersetzt es auch die Screenshots (`home-light.png`, `exercise-light.png`, `home-metal.png`, 390 × 844 @2x). Danach den Skill in Gemini per **Replace skill** neu hochladen.

## Einrichten (einmalig, ca. 2 Minuten)

Gemini hat Gems im November 2026 durch **Skills** ersetzt. Ein Skill ist ein Ordner mit einer `SKILL.md` und Referenzdateien. Der Ordner `lauscher-art-director/` ist genau so ein Skill und kann direkt hochgeladen werden.

1. [gemini.google.com](https://gemini.google.com) im Browser öffnen. Hochladen geht nur dort (und in der Mac-App), nicht in der Handy-App.
2. Seitenleiste → **Customize** (ggf. erst **More**) → oben **Skills**. In der deutschen Oberfläche kann das anders heißen, z. B. „Anpassen“.
3. **Create** → **Upload** → den Ordner `lauscher-art-director` wählen → **Open**.
   - Klappt der Ordner nicht, den Ordner zippen und die ZIP-Datei hochladen. `SKILL.md` muss dabei direkt in der obersten Ebene liegen.
   - Der Ordnername muss dem Skill-Namen entsprechen (`lauscher-art-director`). Deshalb nicht umbenennen.
4. **Optional `task-prompts.md` als zusätzliche Datei hinzufügen** (beim Erstellen oder später über **Add files**).
5. Prüfen, ob der Skill aktiv ist. Gemini nutzt ihn dann automatisch, sobald es um Lauscher geht. Gezielt aufrufen kannst du ihn im Chat mit `/` (bald `@`) und `lauscher-art-director`.

**Schon einen Gem angelegt?** Den hat Gemini automatisch in einen Skill umgewandelt. Öffne ihn auf der Skills-Seite und ersetze ihn über **More** → **Replace skill** durch den Ordner. Alternativ löschst du ihn und lädst den Ordner neu hoch.

**Nach Änderungen** am Leitfaden oder an `SKILL.md`: ebenfalls **More** → **Replace skill**. Danach prüfen, ob `task-prompts.md` noch da ist, denn „Replace“ ersetzt den ganzen Skill.

**Bilddateien** (PNG/JPG) nimmt der Skill-Upload nicht an, nur PDF, CSV, PY, TXT und MD. Deshalb stecken alle Bild-Referenzen in `lauscher-references.pdf`. Neue Leitbilder (z. B. das freigegebene Brustbild eines Looks) also nicht einzeln hochladen, sondern Claude Code bitten, sie in die PDF aufzunehmen.

**Ohne Skill:** In einem neuen Chat den Text von `SKILL.md` (ohne den Kopf zwischen den `---`-Zeilen) als erste Nachricht schicken und `brand-style-guide.md` sowie `lauscher-references.pdf` anhängen. Das musst du dann in jedem neuen Chat wiederholen.

## Arbeiten

1. Neuen Chat öffnen, mit `/` den Skill wählen und mit dem **Einstiegs-Prompt** aus `task-prompts.md` (Abschnitt 0) prüfen, ob Gemini den Kontext verstanden hat.
2. Für jede Bildaufgabe **1–3 passende Einzelbilder anhängen**, am besten die weißen `ref_*.png` aus `references/` oder weitere Posen aus `poses/`. Im Chat werden Bilder angenommen. Die PDF im Skill nutzt Gemini als Kontext, direkt angehängte Bilder hält es aber deutlich genauer ein.
   - **Erst testen:** Google dokumentiert nicht, ob die Bildgenerierung mit aktivem Skill voll funktioniert (Canvas, Deep Research, Video und Musik gehen mit Skills ausdrücklich nicht). Klappt die Bildgenerierung nicht, den Weg „Ohne Skill“ nehmen.
3. Ein Bild pro Runde erzeugen lassen, bewerten, gezielt nachbessern (Abschnitt 5).
4. Für **Looks** zuerst das Brustbild (`<look>_logo.png`) als Leitbild festzurren und danach die anderen Stimmungen davon ableiten. Am schnellsten und konsistentesten ist „Umziehen“ (Abschnitt 3): ein bestehendes Bild bearbeiten lassen statt neu zeichnen.
5. Einen langen Chat pro Look verwenden, damit Gemini die bisherigen Bilder als Referenz im Verlauf behält.

## Gut zu wissen

- **Transparenz:** Seit Nano Banana 3 erzeugt Gemini PNGs mit echtem Alphakanal. Der Leitfaden verlangt deshalb einen transparenten Hintergrund; das Build-Skript übernimmt den Alphakanal direkt (sauberere Kanten, Lücken zwischen Arm und Körper sind gleich richtig). Ältere bzw. weiße Bilder stellt es wie bisher frei. Ein **gemaltes** Schachbrettmuster (Grau-Weiß-Karos, die beim Öffnen in Vorschau deckend sind) ist keine Transparenz: Bild neu anfordern. Das Skript warnt in dem Fall auch.
- **Herunterladen:** über den Download-Knopf als PNG, nicht per Kopieren oder Screenshot (dabei geht die Transparenz verloren).
- **Wasserzeichen:** Je nach Abo setzt Gemini ein kleines sichtbares Symbol unten rechts. Deshalb soll die Figur dort nicht hinreichen; beim Freistellen fällt es weg. Zusätzlich steckt ein unsichtbares SynthID-Wasserzeichen im Bild, das stört nicht.
- **Auflösung:** Gemini liefert meist ca. 1024 px. In der App werden die Bilder auf ca. 168 px verkleinert. Was bei 48 px nicht mehr erkennbar ist, bringt nichts.
- Die Referenzbilder sind klein (128–168 px), weil es von den Posen keine größeren Originale im Repo gibt. Wie man sie in HD neu zeichnen lässt, steht in [redraw-hd.md](redraw-hd.md). Liegen die Originale noch irgendwo (z. B. in einem früheren Gemini- oder ChatGPT-Chat), sind sie als Anhang noch besser.

## Zurück ins Projekt

1. Freigegebene Bilder als PNG herunterladen und nach dem Schema `<look>_<stimmung>_<nr>.png` benennen (siehe Leitfaden, Abschnitt 7).
2. In einen neuen Datumsordner im Haupt-Checkout legen, z. B. `design/gemini-output/2026-12-10/` (nicht ins Repo).
   Neue Posen (keine Neuzeichnung bestehender) gern in einen Unterordner `Neu/`.
3. Claude Code bitten, sie einzubauen. Dabei passiert:
   - Alphakanal übernehmen (bzw. weißen Hintergrund freistellen), zuschneiden, Farben angleichen, auf 168 px verkleinern
   - neue Standard-Varianten in `samples/mascot-bundle.js` ergänzen
   - danach `python3 scripts/build-mascot-hd.py` laufen lassen: baut aus denselben Originalen die scharfen 384-px-Versionen (`samples/mascot-hd-bundle.js`) für große Anzeigen. Originale deshalb in `design/gemini-output/` aufheben.
   - für Looks ein eigenes Bundle anlegen (wie `samples/mascot-metal-bundle.js`) und das Look-System (`MASCOT_LOOKS_ENABLED`, siehe `docs/ideas.md`) darauf umstellen
   - Projekt-Check, Mobile-Bundle und Android-Sync
