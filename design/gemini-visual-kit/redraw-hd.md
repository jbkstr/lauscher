# Lauscher-Posen in HD neu zeichnen lassen (Gemini)

**Worum es geht:** Ursprünglich gab es 41 Posen scharf, weil die Gemini-Originale (1024–2048 px) noch da sind. Für die übrigen **59 Posen** (26 Standard, 33 Metal) gab es nur die kleinen 168-px-Bilder aus der App. Gemini soll genau diese Posen noch einmal sauber und groß zeichnen. Danach baut Claude Code sie ins HD-Bundle ein (`samples/mascot-hd-bundle.js`), und die Posen erscheinen auch auf der Startseite, im Konto, in der Pause und in den Fenstern scharf.

> **Stand 03.12.:** Alle 26 Standard-Posen sind neu gezeichnet und eingebaut, groß wie klein (die kleinen 168-px-Posen kommen per `python3 scripts/build-mascot-small.py replace <ordner>` aus derselben Neuzeichnung). Offen sind noch die 33 Metal-Posen (`hd_metal_*`), danach genauso klein ersetzen.

Es geht **nicht** um neue Posen. Pose, Ausdruck und Gegenstände bleiben genau gleich, nur die Bildqualität wird besser. Einzige gewollte Änderung: Alte „Knopfaugen“ (kleine dunkle Punkte ohne Weiß) bekommen dabei den aktuellen Augen-Stil, siehe [Augen angleichen](#augen-angleichen).

---

## Was du bekommst

Im Haupt-Checkout liegt der Ordner **`design/gemini-redraw/templates/`** (nur lokal, nicht im Repo):

| Datei | Wofür |
|---|---|
| `hd_standard_idle_01.png` … `hd_metal_thinking_05.png` | Eine Vorlage pro Pose: die App-Pose auf Weiß, auf 512 px vergrößert (darum weich). **Der Dateiname ist gleichzeitig der Name, unter dem die Neuzeichnung zurückkommt.** |
| `overview.jpg` | Alle Vorlagen auf einen Blick, mit Namen |
| `quality_reference_standard.jpg`, `quality_reference_metal.jpg` | Je ein scharfes Gemini-Original als Maßstab für Linien, Fell und Farben |
| `eye_reference.jpg` | Sechs Köpfe (oben Standard, unten Metal) mit dem aktuellen Augen-Stil in verschiedenen Blickrichtungen |

Neu erzeugen (z. B. nachdem schon ein Teil fertig ist; dann stehen nur noch die offenen Posen drin):

```bash
python3 scripts/export-mascot-redraw-templates.py
```

---

## Reihenfolge (was am meisten bringt)

Die Liste in `overview.jpg` ist schon so sortiert. Am meisten sieht man:

1. **`hd_standard_break_01` bis `_04`**: Die Pausen-Erinnerung hat bisher nur eine einzige scharfe Pose und zeigt deshalb immer dasselbe Bild.
2. **`hd_standard_idle_*`, `hd_standard_happy_*`, `hd_standard_listening_*`**: Startseite, Konto und Willkommen.
3. **`hd_metal_listening_01` bis `_05`**: Für Metal-„zuhören“ gibt es noch gar keine scharfe Pose.
4. Danach alles Übrige (`awaiting`, `question`, `thinking`, restliches Metal).

Es muss nicht alles auf einmal sein. Jede fertige Pose wird beim nächsten Einbau sofort genutzt.

---

## Ablauf pro Bild

1. In Gemini einen **neuen Chat** öffnen und den Skill `lauscher-art-director` wählen (siehe [README.md](README.md)). Ein Chat pro Stimmung (z. B. alle `break`-Posen) ist gut, so bleibt der Stil innerhalb der Gruppe gleich.
2. **Bilder anhängen**, in dieser Reihenfolge:
   1. die Vorlage, z. B. `hd_standard_break_01.png`
   2. die Qualitäts-Referenz desselben Looks: `quality_reference_standard.jpg` bzw. `quality_reference_metal.jpg`
   3. nur wenn die Pose **offene Knopfaugen** hat (Liste unten): `eye_reference.jpg`
3. Den **Prompt unten** einfügen (bei Knopfaugen plus den Augen-Absatz), den Dateinamen anpassen, abschicken.
4. Ergebnis mit der **Checkliste** prüfen und bei Bedarf nachbessern lassen (ein Punkt pro Nachricht).
5. Das freigegebene Bild herunterladen und **exakt wie die Vorlage benennen**, nur die Endung darf anders sein: `hd_standard_break_01.png` oder `hd_standard_break_01.jpg`. Kurzformen wie `metal-idle01.jpg` erkennt das Build-Skript **nicht** als Platz in der Liste (so heißen schon die alten Metal-Originale vom 01.12., deren Nummer nichts mit der Pose zu tun hat), sie werden dann nur per Bildvergleich zugeordnet, und der scheitert bei geänderten Augen oder Kopfhaltung leicht.
6. In einen Datumsordner legen: `design/gemini-output/<JJJJ-MM-TT>/` (z. B. `design/gemini-output/2026-12-05/`).

Ab der zweiten Pose im selben Chat reicht: Vorlage anhängen und „Gleiche Aufgabe für `hd_standard_break_02`“. Gemini kennt den Auftrag dann schon. Wird der Stil im Lauf des Chats ungenauer, die Qualitäts-Referenz noch einmal mitschicken.

---

## Prompt zum Kopieren

**Standard-Look:**

> Zeichne die Pose aus dem **ersten** Bild als neues, gestochen scharfes Bild in hoher Auflösung neu. Das erste Bild ist nur klein und unscharf hochgerechnet, es zeigt aber die verbindliche Pose.
>
> Übernimm **exakt**: Körperhaltung, Kopfneigung, Blickrichtung, Gesichtsausdruck (Augen offen/zu, Mund), Haltung von Pfoten, Ohren und Schwanz sowie alle Gegenstände und ihre Farben. Nichts hinzufügen, nichts weglassen, nichts umgestalten – keine zusätzlichen Noten, Funken, Schatten oder Requisiten.
>
> Linien, Fellstruktur und Farben sollen so sauber und detailliert sein wie im **zweiten** Bild (Qualitätsreferenz). Ganzer Körper, nichts abgeschnitten, transparenter Hintergrund (PNG mit echtem Alphakanal, auch in Lücken zwischen Arm und Körper; kein gemaltes Schachbrett) ohne Boden und ohne Schatten, Figur mittig mit etwas Rand. Quadratisch, mindestens 1024 × 1024 px.
>
> Dateiname: `hd_standard_[break_01].png`

**Metal-Look:** derselbe Prompt, mit diesem Satz zusätzlich nach „… und ihre Farben.“:

> Er trägt den Metal-Look wie in der Vorlage: schwarze Lederweste mit Nieten und alle Accessoires (Sonnenbrille, Mütze, Armbänder, Instrumente) genau so wie dort.

und Dateiname `hd_metal_[listening_01].png`.

---

## Augen angleichen

Viele ältere Posen haben noch **Knopfaugen**: kleine, ganz dunkle Punkte mit einem Lichtpunkt, ohne Weiß drumherum. Die neueren Gemini-Posen (Standard **und** Metal) haben große runde Augen mit weißem Rand. Beim Neuzeichnen werden die Knopfaugen gleich mit angeglichen; alles andere bleibt gleich.

**Betroffen (offene Knopfaugen):**

| Look | Posen |
|---|---|
| Standard | `awaiting_01`, `awaiting_02` · `happy_02` (nur das offene Auge, das zwinkernde bleibt zu), `happy_04` · `idle_01`, `idle_02`, `idle_04` · `listening_02`, `listening_03`, `listening_04` · `question_01` bis `_03` · `thinking_01` bis `_04` |
| Metal | alle mit offenen, sichtbaren Augen: z. B. `awaiting_01` bis `_03`, `idle_01`, `idle_03`, `idle_05`, `listening_01`, `listening_03`, `listening_04`, `question_01`, `question_03`, `question_04`, `thinking_01` bis `_05` |

**Nicht anfassen:** geschlossene Augen (schlafen, lachen, genießen), Zwinkern und Augen hinter der Sonnenbrille. Bei Metal-Posen mit Sonnenbrille bleibt die Brille genau wie sie ist. Im Zweifel: Ist in der Vorlage kein Augenweiß zu sehen und das Auge offen, ist es ein Knopfauge.

**Absatz zum Prompt dazu** (nach „… nichts umgestalten …“ einfügen; das dritte Bild ist `eye_reference.jpg`):

> **Einzige Ausnahme sind die Augen:** Die Vorlage hat noch alte „Knopfaugen“ (kleine dunkle Punkte). Zeichne die **offenen** Augen im Stil des **dritten** Bildes: groß und rund, dunkelbraune Iris mit etwas hellerem braunem Rand, schwarze Pupille, ein sichtbarer weißer Rand um die Iris, zwei weiße Glanzpunkte (ein großer, ein kleiner) und eine dünne warm-dunkelbraune Kontur – eingebettet in die weiche dunkle Augenmaske. Die Augen sitzen an **derselben Stelle** wie in der Vorlage und schauen in **dieselbe Richtung**; Augenbrauen, Lider und der Ausdruck (fröhlich, skeptisch, fragend, verschmitzt) bleiben wie in der Vorlage. Geschlossene oder zwinkernde Augen bleiben geschlossen. Form und Größe der Augenmaske, Kopfgröße und alles andere im Bild bleiben unverändert.

Bei Metal zusätzlich (damit er seine Haltung behält):

> Bei Metal dürfen die Augen durch Lider und Augenbrauen etwas lässiger oder schmaler wirken, so wie im dritten Bild unten – Aufbau (Weiß, Iris, Glanzpunkte) aber gleich.

**Klappt es nicht in einem Schritt** (Gemini ändert dann oft auch Pose oder Gesicht): zuerst die Pose ganz normal 1:1 neu zeichnen lassen, das Ergebnis prüfen und dann im selben Chat nachschieben:

> Perfekt. Ändere jetzt **nur die Augen** im Stil des dritten Bildes (siehe Beschreibung oben). Blickrichtung, Augenbrauen, Lider und Ausdruck wie jetzt. Kein Pixel außerhalb der Augen soll sich ändern.

Das zweistufige Vorgehen hält den Rest am zuverlässigsten stabil, weil Gemini beim zweiten Schritt ein scharfes Bild als Ausgangspunkt hat.

---

## Checkliste

- [ ] **Gleiche Pose** wie die Vorlage: Arme, Beine, Schwanz, Kopfneigung (Vorlage und Ergebnis nebeneinander anschauen)
- [ ] **Gleiches Gesicht**: Augen offen oder geschlossen, Mund, Blickrichtung, Augenbrauen
- [ ] **Augen** (nur bei Knopfaugen-Posen): weißer Rand, braune Iris, zwei Glanzpunkte, **beide Augen gleich groß** und gleicher Blick wie in der Vorlage; nicht größer als in `eye_reference.jpg` (sonst wirkt er wie ein anderes Tier)
- [ ] **Gleiche Gegenstände** (Stimmgabel, Kissen, Gitarre, Kopfhörer …) und keine neuen
- [ ] Ganzer Körper, Ohren, Füße und Schwanzspitze vollständig
- [ ] Hintergrund **echt transparent** (ersatzweise rein weiß), kein gemaltes Schachbrettmuster, kein Bodenschatten
- [ ] Konturen warm-dunkelbraun, Ohren innen Koralle (nicht rosa), Augenmaske weich auslaufend
- [ ] Mindestens 1024 px, scharf

Nachbessern (wie in [task-prompts.md](task-prompts.md), Abschnitt 5):

> Fast gut. Bitte ändere nur: [der linke Arm soll wie in der Vorlage in die Hüfte gestützt sein] / [die Augen sind in der Vorlage geschlossen] / [die Stimmgabel fehlt in der rechten Pfote] / [die Augen schauen in der Vorlage nach links oben]. Sonst alles exakt gleich lassen.

---

## Zurück ins Projekt

Sag Claude Code einfach: **„Neue HD-Posen liegen in `design/gemini-output/<datum>/`, bitte HD-Bundle neu bauen.“**

Dabei passiert:
- `python3 scripts/build-mascot-hd.py` ordnet jede Datei über ihren Namen der Pose zu, stellt sie frei, übernimmt Bildausschnitt und Lage der App-Pose und gleicht Ohren- und Fellfarben an die kleine Pose an, damit groß und klein gleich aussehen.
- Eingeschlossene weiße Flächen (z. B. unter einem Kopfhörerbügel) werden durchsichtig, wenn sie es in der kleinen Pose auch sind; Glas, Buchseiten und Augenweiß bleiben.
- Projekt-Check, Service Worker, Mobile-Bundle, Commit und Android-Sync.

**Ganz neue Posen** (nicht neu gezeichnet, sondern zusätzlich) kommen zuerst ins kleine Bundle: `python3 scripts/build-mascot-small.py add --look standard --mood idle <bild> …` (stellt frei, gleicht die Farben an den Look an und hängt die Pose hinten an die Stimmung). Danach ordnet das HD-Skript sie per Bildvergleich zu.

Die Originale in `design/gemini-output/` bitte **aufheben**: Aus ihnen wird das HD-Bundle bei jedem Neubau erzeugt.
