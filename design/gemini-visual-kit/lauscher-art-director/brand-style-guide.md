# Lauscher – Marken- & Stilleitfaden für Bildmaterial

Stand 30.12.2026 · App nach PR #222 · Charaktermodell 1.0

---

## 1. Die App in drei Sätzen

**Lauscher** ist eine kostenlose App für Gehörbildung und Musiktheorie im Web, auf Android und iOS. Sie läuft vollständig auf dem Gerät, ohne Login, Werbung oder Tracking. Die 21 Sprachfassungen richten sich an Einsteiger und erfahrene Musizierende und umfassen auch Arabisch und Urdu mit Leserichtung von rechts nach links.

**Slogan:** „Genauer hinhören.“
**Tonfall:** freundlich, ermutigend, ruhig, ein bisschen verschmitzt. Nie kindisch, nie laut, nie belehrend.

## 2. Das Maskottchen: Lauscher (der „Lauschebär“)

Ein Waschbär (auf Deutsch „Waschbär“ + „lauschen“ = „Lauschebär“). In der App heißt er einfach **Lauscher**, wie die App. Er begleitet beim Üben, hört mit, freut sich mit und tröstet bei Fehlern.

**Persönlichkeit:** neugierig, aufmerksam, warmherzig, geduldig, mit leisem Humor. Ein Übe-Kumpel, kein Lehrer und kein Clown.

### 2.1 Charaktermodell 1.0

Das [verbindliche Charaktermodell](character-model.pdf) legt die Figur für Standard und Metal fest. Die Namen folgen dem HD-Katalog. Die Seitenzahlen in der Tabelle beziehen sich auf `lauscher-references.pdf`.

| Referenz | Seite | Verbindlich für |
|---|---|---|
| `standard_idle_01` | 3 | Hauptreferenz für Gesicht, Proportionen, Fell, Farben und Strich |
| `standard_listening_01` | 4 | Geneigter Kopf, entspannte Lider und offene Pfote am Ohr |
| `standard_happy_01` | 5 | Offene Pfoten, lachende Augen und Mund mit rosa Zunge |
| `metal_idle_01` | 11 | Offene Lederweste, Nieten, Armbänder und Handzeichen |

Bei Abweichungen hat die Hauptreferenz Vorrang. Andere Bilder liefern Pose, Blickrichtung und Requisiten. Das vereinfachte Logo bleibt ein Sonderfall. Für eine neue Geste dürfen sich Haltung, Mimik und Blick ändern. Alter, Gesichtsform und Körperbau bleiben erkennbar gleich.

**Richtmaße der frontalen Standpose.** Von der höchsten Ohrspitze bis zur Fußsohle sind es 100 Einheiten. Davon entfallen rund 41 auf die Kopfhöhe einschließlich Ohren. Die Wangen sind zusammen 52 Einheiten breit, die Augenmitten liegen 17 auseinander, die Nase ist 6 breit. Bei Neigung und Drehung folgen Augen, Maske und Schnauze der Kopfhaltung. Sitzende und liegende Figuren behalten ihre Proportionen auch bei anderer Bildhöhe.

#### Anatomie

| Merkmal | Festlegung |
|---|---|
| Körperbau | breite Wangen, kurzer Hals, runder Bauch, kurze kräftige Beine, Füße im Stand leicht nach außen |
| Fell | warmes Grau-Beige (≈ `#B9A793` hell, `#8F7D6C` Schatten), feine Fellstriche an Wangen und Brust |
| Bauch, Schnauze, Augenbrauen-Bogen | Creme (≈ `#F4E8D5`) |
| Augenmaske | zwei weich zu den Wangen auslaufende graubraune Flächen, heller Nasensteg und cremefarbene Bögen |
| Augen | offen rund und dunkelbraun mit sichtbarem Augenweiß und kleinem weißem Glanzpunkt |
| Nase | kleine dunkle, abgerundete Dreiecksnase |
| Mund | kleiner Strich-Mund; beim Freuen offen mit rosa Zunge |
| Ohren | zwei rund zulaufende Spitzen mit kleinen Fellzacken am Ansatz, innen **Koralle/Lachs** (≈ `#D9805F`), außen creme gerandet |
| Schwanz | tief angesetzt und buschig, **vier dunkle Abschnitte einschließlich Spitze** (≈ `#654B3B`) im Wechsel mit hellem Grau-Beige. Bei Verdeckung dürfen weniger sichtbar sein |
| Pfoten / Hände | dunkel Graubraun, je Vorderpfote drei runde Finger und ein Daumen. Beim Greifen können sich Finger verdecken |
| Kleidung | im Standard-Look **keine** (Ausnahme: Bonus-Theme „Metal“ mit eigener Lederweste) |

### 2.2 Zeichenstil („Tusche & Aquarell“)

- **Kontur:** handgezeichnete Tusche-Linie in warmem Dunkelbraun (≈ `#483A2F`), leicht variierende Strichstärke, nie schwarz und nie gleichmäßig wie Vektor.
- **Füllung:** weiche Aquarell-Lasuren mit sanften Übergängen, leicht entsättigt und warm. Fellstruktur angedeutet, nicht fotorealistisch.
- **Schatten:** wenig, weich, in derselben Farbfamilie. Kein harter Cel-Shading-Schatten, keine Glanzlichter wie bei 3D.
- **Gesamteindruck:** wie ein liebevoll illustriertes Kinderbuch für Erwachsene. Ruhig, warm, hochwertig.
- **Props** (Tasse, Kissen, Kopfhörer, Pokal …) im selben Stil, gedeckte Farben (Salbeigrün, Creme, Holzbraun, gedämpftes Gold).

**Nicht erlaubt:** 3D-/Pixar-Look, Anime/Manga, Vektor-Flat-Design mit gleichmäßigen Linien, Fotorealismus, Neonfarben, Glitzer-Effekte, dicke schwarze Comic-Konturen, Text oder Buchstaben im Bild.

### 2.3 Die 8 Grundstimmungen

Die App wählt das Bild nach Stimmung. Pro Stimmung gibt es mehrere Varianten, die abwechselnd gezeigt werden (siehe `lauscher-references.pdf`, Seiten 1–10).

| Schlüssel | Wann sichtbar | Körpersprache |
|---|---|---|
| `idle` | Startseite, Sprachwahl, neutral | steht, lächelt, winkt, Daumen hoch, Hände in den Hüften |
| `listening` | ein Klang läuft | Kopf zur Pfote neigen, entspannt geschlossene Lider oder ein neugieriger, aufmerksamer Blick |
| `happy` | richtige Antwort, Erfolg | Arme hoch, Augen zugekniffen vor Freude, Hüpfer, Pokal/Stern |
| `awaiting` | wartet auf die Antwort des Nutzers | Pfoten vor der Brust, erwartungsvoll, entspannt liegend/sitzend |
| `question` | ein Ton ist gesucht oder eine Eingabe noch offen | neugieriger Blick, leicht gehobene Braue, Pfote am Kinn oder Lupe |
| `thinking` | Grübeln, Teilerfolg oder gemeinsames Vergleichen nach einem Fehler | Pfote am Kopf, ruhiges Schulterzucken, nachdenklicher Blick |
| `break` | Pausen-Erinnerung | Tasse Tee, schlafen, Meditation, auf Kissen liegen |
| `logo` | Brustbild (Kopf + Schultern), frontal | ruhiges Lächeln, symmetrisch |

**Ausdruck im Lernmoment** (Bildbeispiele auf Seite 23)

- Bei `metal_listening_01` unterstützen der offene Aufwärtsblick und die Lücke zwischen Wange und erhobener Pfote die Hörgeste. Erhalte beides bei einem Auflösungswechsel.
- Nach einer falschen Antwort lädt Lauscher zum erneuten Hören ein. `standard_thinking_01` zeigt die passende weiche Mimik. Die gerunzelte Stirn über der Notenrolle in `standard_thinking_08` bleibt dem Grübeln vorbehalten.
- Die offenen Arme und lachenden Augen von `standard_question_11` zeigen Mitfreude. Die App nutzt diese Pose nur für `happy`, ohne Fragezeichen. Der alte Dateiname bleibt zur Wiedererkennung erhalten.

**Geplante zusätzliche Stimmungen** (erscheinen erst, wenn sie in der App eingebaut sind; gleiche technische Vorgaben wie oben):

| Schlüssel | Wann sichtbar | Körpersprache |
|---|---|---|
| `celebrate` | Meilenstein, Lernpfad-Etappe, Wochenziel geschafft | größer als `happy`: hält Pokal oder Orden hoch, Noten-Konfetti, stolz |
| `encourage` | nach mehreren falschen Antworten hintereinander | warmes Lächeln, sanfter Daumen hoch, „Kopf hoch, das wird“ |
| `singing` | Nachsing-Übungen, Einsingen | Mund offen beim Singen, Pfote auf der Brust oder ausgebreitet, Augen halb zu |
| `pointing` | Tutorials, Willkommen, Hinweise | zeigt mit ausgestrecktem Arm zur Seite bzw. nach oben, Blick in dieselbe Richtung |
| `empty` | leere Listen (noch keine Prüfung, keine Hausaufgaben) | sitzt geduldig neben einem leeren Notenpult oder hält ein leeres Notenblatt |

### 2.4 Technische Vorgaben für jedes Maskottchen-Bild

1. **Format quadratisch 1:1**, gern 1024 × 1024 px. Die App nutzt Kleinbilder bis 168 px, HD-Bilder mit 384 px und ausgewählte Lauschposen auf dem Startbildschirm mit 576 px.
2. **Ganzkörper, nichts abgeschnitten** (Ohrspitzen, Schwanz, Füße). Figur mittig, etwa 85–90 % der längeren Achse ausfüllen. Liegende Posen dürfen die Breite nutzen.
3. **Hintergrund: echt transparent** (PNG mit Alphakanal), ohne Boden, Schlagschatten, Papiertextur, Rahmen oder Vignette. Auch eingeschlossene Lücken (zwischen Arm und Körper, in Kabel- oder Ständer-Schlaufen, in Pokal-Henkeln) sind durchsichtig. Augenweiß, Bauch, Notenblätter, Buchseiten und Glas bleiben voll deckend. Kleine Bodenelemente wie ein Kissen oder eine Matte sind erlaubt, wenn sie zur Pose gehören. *Nie* ein gemaltes Transparenz-Schachbrett. Ersatzweise geht ein einfarbig reinweißer Hintergrund `#FFFFFF`, den die App beim Einbau automatisch freistellt.
4. **Kleinformat.** Blick, Brauen und Geste müssen schon bei 42 px erkennbar sein. Prüfe die Silhouette zusätzlich bei 64 und 96 px auf hellem und dunklem Grund. Höchstens ein bis zwei einfache Requisiten.
5. **Raum für Effekte.** Bei `listening` bleibt neben dem zugewandten Ohr Platz für die Hörbögen oder den Notenfaden. Je nach Haltung liegt dieser Bereich links oder rechts. Bei `question` bleibt eine Ecke für das Fragezeichen frei. Die App platziert diese Zeichen pro Pose und ergänzt die Stickerkante. Lass sie aus der Zeichnung heraus. `awaiting` und `happy` kommen ohne eigenes Stimmungszeichen aus.
6. **Unten rechts frei:** Gemini setzt je nach Abo ein kleines sichtbares Wasserzeichen unten rechts. Die Figur sollte dort nicht hinreichen, damit es beim Freistellen wegfällt.
7. **Kein Text, keine Buchstaben, keine Zahlen, keine Markenlogos.** Instrumente bleiben markenlos.
8. **Gleiche Figur, gleiche Proportionen, gleiche Farben** wie in den Referenzen. Für die Figur gilt `standard_idle_01` gemäß Abschnitt 2.1.

## 3. Sonderfall: Bonus-Theme „Metal“

Neben den Standard-Posen gibt es ein eigenes Posen-Set für das Bonus-Theme „Metal“ (siehe `lauscher-references.pdf`, Seiten 11–18): dieselbe Figur im selben Stil, dazu schwarze Leder-Kutte mit Nieten, Nieten-Armbänder, manchmal Beanie oder runde Sonnenbrille, dazu E-Gitarre, Drumsticks, Snare, Verstärker, Mikro-Ständer. Er bleibt trotz Metal-Attitüde **freundlich** (Pommesgabel, Grinsen, nie bedrohlich). Achte bei Instrumenten auf die Perspektive. Bei der umgehängten Gitarre in `metal_thinking_08` sieht man die Rückseite von Hals und Kopfplatte.

## 4. Marke rund um Lauscher

### 4.1 App-Icon (bleibt unverändert)

Schräg gestelltes **Waschbär-Ohr im Papierschnitt-Stil** (seit Dezember 2026): dunkle Navy-Ohrform (`#243545`) mit fransigem Fell am Ansatz, darin ein cremefarbener Rand (`#F2E2C9`) und eine gestufte Koralle-Ohrmuschel (`#FF6A52`), mit weichem Schatten auf einem hellen Salbei-Verlauf (`#C8D6C9` → `#A0B7A5`, Mitte etwa `#B1C4B5`). Keine Konturen, kein Text. Das Icon ist bewusst **anders** als das Maskottchen (geschichtetes Papier statt Aquarell). Die Koralle der Waschbär-Ohren verbindet beides.

### 4.2 App-Farben

Die Oberfläche nutzt ruhige Pastell-Akzente in Salbei, Pfirsich und Flieder. Eine Auswahl der Hintergrundfarben von Waldlichtung bis Metal und die Farben von Figur und App-Icon stehen in `lauscher-references.pdf` auf Seite 20.

Lauscher muss auf **hellen wie dunklen** Hintergründen gut aussehen. Die warme Tusche-Kontur trennt ihn auch vom dunklen Grund.

### 4.3 Schrift

Die App nutzt **Lauscher Sans** und **Lauscher Display**. Die Illustrationen selbst bleiben textfrei.

## 5. Weitere mögliche Bildaufgaben

Immer im Tusche-/Aquarell-Stil, mit Lauscher als Hauptfigur oder als kleiner Gast:

- **Neue Varianten** der Grundstimmungen, wenn eine eigene Geste den Lernmoment klarer ausdrückt
- **Meilenstein-Momente** (Lauscher feiert, bekommt einen Orden, steht auf einer kleinen Bühne)
- **Bonus-Theme-Enthüllung** (Lauscher im Konzertsaal; Lauscher unter dem Mitternachts-Sternenhimmel)
- **Onboarding/Willkommen** (Lauscher winkt, hält eine Notenrolle, zeigt auf etwas)
- **Leere Zustände** (z. B. „noch keine Prüfung gemacht“: Lauscher wartet geduldig mit einem leeren Notenblatt)
- **Werkzeug-Illustrationen** (Lauscher mit Stimmgerät, Metronom, Gitarre am Griffbrett)

Für Szenen mit Hintergrund gilt: Hintergrund ebenfalls im Aquarell-Stil, sehr zurückhaltend und hell, mit viel Weißraum, damit die App-Oberfläche ruhig bleibt.

## 6. Abnahme-Checkliste (vor jeder Abgabe prüfen)

- [ ] Ist es eindeutig **derselbe Waschbär** (Maske, Koralle-Ohren, geringelter Schwanz, creme Bauch)?
- [ ] Bei offenen Pfoten je vier Finger einschließlich Daumen und bei freiem Schwanz vier dunkle Abschnitte einschließlich Spitze?
- [ ] Tusche-Kontur warm-dunkelbraun und leicht unregelmäßig, Aquarell-Füllung, keine 3D-/Vektor-Optik?
- [ ] Ganzkörper, nichts abgeschnitten, quadratisch, mittig?
- [ ] Auf Weiß, Dunkel und Türkis geprüft? Hintergrund und Lücken transparent, ohne Schatten oder gemaltes Schachbrett? Augenweiß, Zähne, Bauch und Notenblatt deckend?
- [ ] Sind Blick und Geste bei 42 px sowie auf der 64- und 96-px-Bühne lesbar? Bleiben bei einem Wechsel der Auflösung Mimik, Haltung und Schwanz konsistent?
- [ ] Bleibt neben dem lauschenden Ohr oder in der Frageecke Platz für die App-Effekte? Ist die Zeichnung frei von eingebauten Effektzeichen und unten rechts frei?
- [ ] Kein Text, keine Logos, keine Markeninstrumente?
- [ ] Passt der Ausdruck zum Lernmoment? Bei Fehlern geduldig und zugewandt, bei Erfolg mitfreuend?
- [ ] Bei Metal-Posen: Lederweste sichtbar, Figur darunter unverändert?

## 7. Dateinamen für die Abgabe

`<standard|metal>_<stimmung>_<nr>.png`, alles klein und englisch, zum Beispiel:

- `standard_awaiting_11.png` (neue Variante im Standard-Look)
- `metal_listening_06.png` (neue Variante für das Metal-Theme)
- `scene_milestone_trophy.png` (freie Illustration)
