# Fertige Prompts für Gemini

Zum Kopieren in einen Chat mit dem Skill `lauscher-art-director` (per `/` bzw. `@` auswählen oder einfach drauflos schreiben). Text in `[eckigen Klammern]` anpassen. Hänge bei Bildaufgaben zuerst **`references/ref_idle.png`** für Figur und Stil an. Ergänze bei Bedarf bis zu zwei Beispiele für Haltung oder Kleidung.

---

## 0. Einstieg (erste Nachricht in einem neuen Chat)

> Lies `character-model.pdf` und den Stilleitfaden. Schau dir die vier Referenzen auf den Seiten 3, 4, 5 und 11 in `lauscher-references.pdf` an. Fasse mir in 5 Stichpunkten zusammen, was Lauscher ausmacht und worauf du bei jedem Bild achtest. Noch kein Bild erzeugen.

So prüfst du, ob Gemini den Kontext verstanden hat, bevor Quota in Bilder fließt.

---

## 1. Neue Variante einer Grundstimmung (Standard-Look)

Anhängen: `references/ref_idle.png` und für die Geste `references/ref_[stimmung].png`.

> Erstelle eine neue Variante für die Stimmung **[awaiting]** im Standard-Look. Idee: [Lauscher sitzt im Schneidersitz und tippt erwartungsvoll mit einer Pfote auf sein Knie]. Halte dich für Figur und Stil an `standard_idle_01` aus dem Charaktermodell. Transparenter Hintergrund. Dateiname: `standard_[awaiting]_[9].png`.

Bestand (Stand 10.12.2026 abends, Standard / Metal): `question` 13 / 8, `idle` 11 / 9, `listening` 11 / 5, `happy` 11 / 7, `thinking` 10 / 8, `awaiting` 10 / 7, `break` 8 / 7. Ab etwa 10 Varianten fällt weitere Abwechslung kaum noch auf; im Standard-Look sind die Grundstimmungen damit gut abgedeckt. Die Nummer im Dateinamen ist nur ein Zähler; den Platz in der App vergibt der Einbau.

Die Ideenliste vom 10.12. ist umgesetzt (Bauchlage, Muschel-Ohr, Kopfhörer, Dirigentenfinger; Klatschen, Faust-Jubel, Tanzschritt, High five; „Ups“, Notenblatt, Schulterzucken; Dehnen, Apfel, Pflanze; „Du bist dran“, Hocker; an den Fingern abzählen). Offen sind noch:
- `thinking` (+1): tippt sich mit der Pfote an die Schläfe
- `break` (+1): gähnt herzhaft
- Metal-Look: `listening` (5) und die übrigen Stimmungen auf je 8–10 Varianten

### 1b. Neue Stimmungen

Die Stimmungen `celebrate`, `encourage`, `singing`, `pointing` und `empty` (Tabelle im Leitfaden, Abschnitt 2.3) gibt es in der App noch nicht. Claude Code baut sie ein, sobald Bilder da sind. Für den Anfang reichen 3–4 Varianten je Stimmung. Anhängen: `references/ref_idle.png` und eine Pose mit ähnlicher Körperhaltung aus `poses/standard/`.

> Erstelle ein Bild für die neue Stimmung **[celebrate]** im Standard-Look: [Lauscher hält stolz einen kleinen goldenen Pokal mit Notenschlüssel-Griff hoch, um ihn herum ein paar Noten wie Konfetti]. Halte dich für Figur und Stil an `standard_idle_01` aus dem Charaktermodell. Transparenter Hintergrund. Dateiname: `standard_[celebrate]_[1].png`.

Ideen:
- `celebrate`: Pokal hochhalten; Orden an der Brust und stolz die Brust rausstrecken; Arme hoch im Noten-Konfetti; verbeugt sich wie nach einem Konzert
- `encourage`: sanfter Daumen hoch mit warmem Lächeln; legt die Pfote aufs Herz und nickt; hält ein kleines Herz oder einen Stern hin
- `singing`: singt mit offenem Mund, Pfote auf der Brust; singt mit ausgebreiteten Armen; hält eine einzelne große Note in den Pfoten und „singt“ sie
- `pointing`: zeigt mit ausgestrecktem Arm nach links; zeigt nach oben; zeigt mit beiden Pfoten zur Seite wie ein Ansager (Blick jeweils in die Zeigerichtung)
- `empty`: sitzt geduldig neben einem leeren Notenpult; hält ein leeres Notenblatt hoch und schaut fragend-freundlich

---

## 2. Illustration / Szene

Anhängen: `references/ref_idle.png` und eine passende Pose aus `poses/`.

> Erstelle eine Illustration für [den Moment, in dem das Bonus-Theme „Konzertsaal“ freigeschaltet wird]: [Lauscher verbeugt sich auf einer kleinen Bühne mit rotem Vorhang, warmes Bühnenlicht]. Querformat [16:9]. Hintergrund im selben Aquarell-Stil, sehr hell und zurückhaltend, viel Weißraum, Lauscher deutlich im Vordergrund. Kein Text. Dateiname: `scene_[unlock_concert].png`.

Weitere Szenen-Ideen:
- `scene_unlock_midnight`: Lauscher sitzt auf einem Dach unter Sternen und hört dem Nachthimmel zu (dunkelblau, `#0A0F1F` als Leitfarbe)
- `scene_milestone_trophy`: Lauscher hält stolz einen kleinen goldenen Notenschlüssel-Pokal
- `scene_welcome`: Lauscher winkt freundlich und hält eine eingerollte Notenrolle
- `scene_empty_exams`: Lauscher sitzt geduldig neben einem leeren Notenpult
- `scene_tuner`: Lauscher stimmt konzentriert eine Gitarre, ein Ohr Richtung Saiten

---

## 3. Nachbessern

> Fast gut. Bitte ändere nur: [die Augenmaske ist zu schwarz und zu scharf, sie soll weicher auslaufen wie im Modellblatt] / [der Schwanz ist abgeschnitten] / [die Kontur wirkt zu gleichmäßig, mehr Tusche-Charakter] / [der Hintergrund hat einen Schatten, bitte rein weiß]. Sonst alles exakt gleich lassen.

Häufige Abweichungen, auf die du achten solltest:
- Augenmaske zu hart oder schwarz
- Ohren innen rosa statt Koralle
- Konturen schwarz statt warm-dunkelbraun
- Figur zu „3D“ oder glänzend
- gemaltes Schachbrett statt echter Transparenz; durchsichtige Augen, Bauch oder Notenblätter
- abgeschnittene Ohren, Füße oder Schwanzspitze
- zu viele kleine Details, die bei 48 px verschwimmen

---

## 4. Übergabe

> Übersicht. Liste nur die freigegebenen Bilder mit Dateiname und einer Zeile Beschreibung auf.

Bilder dann herunterladen, nach der Liste benennen und in einen Ordner legen, z. B. `design/gemini-output/[datum]/`. Den Ordner gibst du anschließend Claude Code zum Einbauen.

---

## 5. Bestehende Pose in HD neu zeichnen

Eigene Anleitung mit Vorlagen, Prompt und Checkliste: [redraw-hd.md](redraw-hd.md). Kurzfassung: Vorlage `hd_<look>_<stimmung>_<nr>.png` plus `quality_reference_<look>.jpg` anhängen, Pose exakt übernehmen lassen, Ergebnis unter genau dem Vorlagen-Namen in `design/gemini-output/<datum>/` ablegen.
