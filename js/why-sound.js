// =====================================================
// „WARUM KLINGT DAS SO?“ FÜR WEITERE ÜBUNGEN (js/why-sound.js)
// =====================================================
// Karten, Unterschied und Hörbeispiele für Umkehrungen, Taktarten, Grooves, Rhythmus-Diktat,
// Frequenzen, Stereobild und Solfège. Fenster, Knöpfe und die übrigen Karten: js/knowledge-bridge.js.
// Übungen ohne Hörpaar-Karte (Solfège, Rhythmus-Diktat, Stereobild) melden den Fehler mit
// noteWhySoundPick, der Knopf steht dann in der Referenz-Zeile (#whySoundRefBtn).
"use strict";

// Gezählte Schläge je Taktart, betonte in WHY_SOUND_METER_ACCENTS
const WHY_SOUND_METER_ACCENTS = {
  "4/4": [1, 3], "3/4": [1], "2/4": [1], "6/8": [1, 4], "5/4": [1, 4], "7/8": [1, 3, 5]
};

// ---------- Fehler merken (Übungen ohne Hörpaar-Karte) ----------

/** pick: { targetKey, chosenKey, index?, trackId? }. Gilt bis zur Lösung, zum nächsten Fehler oder zur nächsten Aufgabe. */
function noteWhySoundPick(ex, pick) {
  if (!ex) return;
  ex.whySoundPick = pick || null;
  syncWhySoundButton(ex);
  if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(true);
}

function clearWhySoundPick(ex) {
  if (!ex?.whySoundPick) return;
  noteWhySoundPick(ex, null);
}

// ---------- Bausteine ----------

function renderWhySoundMeta(label, html) {
  return `<p class="why-sound-meta"><strong>${label}</strong> ${html}</p>`;
}

/** Zählreihe, z. B. „1 + 2 +“: Betontes bzw. Gespieltes ist fett. */
function renderWhySoundCount(labels, accents) {
  const marked = new Set(accents);
  const html = labels.map((label, i) => marked.has(i) ? `<strong>${escapeHtml(label)}</strong>` : escapeHtml(label)).join(" ");
  return renderWhySoundMeta(tr("So zählst du mit:", "Count along:"), `<span class="why-sound-count" dir="ltr">${html}</span>`);
}

function getWhySoundEighthLabels(beats) {
  return Array.from({ length: beats * 2 }, (_, i) => i % 2 ? "+" : String(i / 2 + 1));
}

function renderWhySoundText(text) {
  return text ? `<p class="why-sound-char">${escapeHtml(text)}</p>` : "";
}

// ---------- Umkehrungen ----------

function getInversionWhyText(key) {
  switch (key) {
    case "inv0":
      return tr("Der Grundton liegt unten und trägt den ganzen Akkord.",
        "The root is at the bottom and carries the whole chord.");
    case "inv1":
      return tr("Die Terz liegt unten. Der Akkord wirkt leichter und beweglicher, als wollte er weitergehen.",
        "The third is at the bottom. The chord feels lighter and more mobile, as if it wanted to move on.");
    case "inv2":
      return tr("Die Quinte liegt unten, der Grundton trägt nicht mehr. Der Akkord schwebt und wartet auf eine Auflösung.",
        "The fifth is at the bottom, so the root no longer carries the chord. It floats and waits for a resolution.");
    case "inv3":
      return tr("Die Septime liegt unten und reibt sich am Grundton. Das drängt weiter, meist einen Schritt abwärts.",
        "The seventh is at the bottom and rubs against the root. It pushes onward, usually one step down.");
    default:
      return "";
  }
}

function getWhySoundInversionVoicing(ex, key) {
  const def = getLocalizedChordInversionDef(key);
  if (!def || !Number.isFinite(ex?.targetItem?.rootMidi)) return null;
  const rootKey = ex.rootKey || state.currentKey;
  const chordKey = ex.type === "chord-type-inversion" ? ex.targetItem.chordKey : ex.chordKey;
  const voicing = buildChordVoicingForSpacing(ex.targetItem.rootMidi, chordKey, def.stepIndex, ex.voicing || "triad", rootKey);
  return {
    def,
    notes: voicing.notes,
    names: formatChordMidiNoteList(voicing.midis, ex.targetItem.rootMidi, rootKey, voicing.degrees),
    title: formatInversionChordTitle(ex.targetItem.rootMidi, rootKey, chordKey, voicing.bassMidi, def.stepIndex)
  };
}

function buildWhySoundInversionCard(key, ex) {
  const voicing = getWhySoundInversionVoicing(ex, key);
  if (!voicing) return null;
  return {
    title: `${escapeHtml(voicing.def.short)} · <span dir="ltr">${escapeHtml(voicing.title)}</span>`,
    body: renderWhySoundText(getInversionWhyText(key))
      + renderWhySoundMeta(tr("Von unten nach oben:", "From bottom to top:"), `<span dir="ltr">${escapeHtml(voicing.names.join(" · "))}</span>`),
    hasExample: true
  };
}

// ---------- Rhythmus ----------

function getMeterWhyText(key) {
  switch (key) {
    case "4/4":
      return tr("Vier Schläge pro Takt: Die Eins ist am schwersten, die Drei bekommt einen kleinen Nebenakzent.",
        "Four beats per bar: beat one is the heaviest, beat three gets a lighter accent.");
    case "3/4":
      return tr("Drei Schläge pro Takt: schwer, leicht, leicht. Das dreht sich wie ein Walzer.",
        "Three beats per bar: strong, light, light. It turns like a waltz.");
    case "2/4":
      return tr("Zwei Schläge pro Takt: schwer, leicht. Die Eins kommt schnell wieder, wie links, rechts beim Marschieren.",
        "Two beats per bar: strong, light. Beat one comes back quickly, like left, right when marching.");
    case "6/8":
      return tr("Sechs schnelle Achtel in zwei Dreiergruppen. Dein Fuß wippt nur zweimal pro Takt, auf 1 und 4.",
        "Six quick eighth notes in two groups of three. Your foot taps only twice per bar, on 1 and 4.");
    case "5/4":
      return tr("Fünf Schläge pro Takt, aufgeteilt in 3 + 2. Die kurze Gruppe am Ende lässt den Takt leicht stolpern.",
        "Five beats per bar, split into 3 + 2. The short group at the end makes the bar stumble slightly.");
    case "7/8":
      return tr("Sieben schnelle Achtel, aufgeteilt in 2 + 2 + 3. Die letzte Gruppe ist länger, deshalb hinkt der Takt.",
        "Seven quick eighth notes, split into 2 + 2 + 3. The last group is longer, so the bar limps.");
    default:
      return "";
  }
}

function buildWhySoundMeterCard(key) {
  const def = getLocalizedRhythmMeter(key);
  if (!def) return null;
  const labels = Array.from({ length: def.beats }, (_, i) => String(i + 1));
  return {
    title: `<span dir="ltr">${escapeHtml(def.symbol)}</span> · ${escapeHtml(def.short)}`,
    body: renderWhySoundText(getMeterWhyText(key))
      + renderWhySoundCount(labels, (WHY_SOUND_METER_ACCENTS[key] || [1]).map(n => n - 1)),
    hasExample: true
  };
}

function getGrooveWhyText(key) {
  switch (key) {
    case "march":
      return tr("Die Snare schlägt auf 1 und 3, zusammen mit der Bassdrum. Das klingt schwer und geradeaus wie beim Marschieren.",
        "The snare hits on 1 and 3, together with the kick drum. It sounds heavy and straight, like marching.");
    case "backbeat":
      return tr("Die Bassdrum spielt 1 und 3, die Snare antwortet auf 2 und 4. Dieser Wechsel trägt die meisten Pop- und Rocksongs.",
        "The kick drum plays 1 and 3, the snare answers on 2 and 4. This back and forth drives most pop and rock songs.");
    case "syncopation":
      return tr("Die stärksten Akzente liegen auf den „Und“ zwischen den Schlägen. Weil sie neben dem Puls sitzen, zieht der Groove nach vorn.",
        "The strongest accents fall on the “ands” between the beats. Because they sit off the pulse, the groove pulls forward.");
    case "swing":
      return tr("Die Achtel sind ungleich lang: lang, kurz, lang, kurz, etwa im Verhältnis 2 zu 1. Das federt.",
        "The eighth notes are uneven: long, short, long, short, at a ratio of about 2 to 1. That gives it bounce.");
    case "poly32":
      return tr("Zwei Zählweisen laufen gleichzeitig: drei Schläge im Holzblock über zwei in der Bassdrum. Sie treffen sich nur am Anfang jeder Gruppe.",
        "Two counts run at once: three hits on the woodblock over two on the kick drum. They only meet at the start of each group.");
    default:
      return "";
  }
}

/** Versatz der Snare in ms, wie ihn das Hörbeispiel spielt (bei „Exakt“ als Lösung der Ersatzwert für die Wahl) */
function getWhySoundMicroMs(ex) {
  return ex.microMagMs || RHYTHM_MICRO_COMPARE_MS;
}

function buildWhySoundGrooveCard(key, ex) {
  if (ex.grooveKind === "offbeat") {
    const def = getLocalizedRhythmOffbeat(key);
    if (!def) return null;
    const n = Math.floor(def.beatPos) + 1;
    const isOffbeat = def.beatPos % 1 !== 0;
    return {
      title: `${escapeHtml(def.roman)} · ${escapeHtml(def.short)}`,
      body: renderWhySoundText(isOffbeat
        ? tf("Der Akzent fällt auf das „Und“ nach Schlag {n}, genau zwischen zwei Pulsschläge. Das wirkt leicht und zieht nach vorn.",
            "The accent falls on the “and” after beat {n}, right between two pulses. It feels light and pulls forward.", { n })
        : tf("Der Akzent fällt genau auf Schlag {n}, zusammen mit dem Puls. Das wirkt fest und klar.",
            "The accent falls right on beat {n}, together with the pulse. It feels firm and clear.", { n }))
        + renderWhySoundCount(getWhySoundEighthLabels(4), [def.beatPos * 2]),
      hasExample: true
    };
  }
  if (ex.grooveKind === "micro") {
    const def = getLocalizedRhythmMicroTiming(key);
    if (!def) return null;
    const ms = getWhySoundMicroMs(ex);
    const text = key === "early"
      ? tf("Die Snare kommt {ms} ms vor dem Schlag. Der Groove schiebt und drängt nach vorn.",
          "The snare comes {ms} ms before the beat. The groove pushes ahead.", { ms })
      : key === "late"
      ? tf("Die Snare kommt {ms} ms nach dem Schlag. Der Groove lehnt sich zurück und wirkt entspannt.",
          "The snare comes {ms} ms after the beat. The groove leans back and feels relaxed.", { ms })
      : tr("Snare und Hi-Hat treffen sich genau auf dem Schlag. Nichts drängt, nichts hängt nach.",
          "Snare and hi-hat meet exactly on the beat. Nothing pushes, nothing drags.");
    return { title: `${escapeHtml(def.roman)} · ${escapeHtml(def.short)}`, body: renderWhySoundText(text), hasExample: true };
  }
  const def = getLocalizedRhythmGroove(key);
  if (!def) return null;
  return {
    title: `${escapeHtml(def.roman)} · ${escapeHtml(def.short)}`,
    body: renderWhySoundText(getGrooveWhyText(key)),
    hasExample: true
  };
}

function getRhythmCellWhyText(key) {
  switch (key) {
    case "quarter":
      return tr("Ein Anschlag genau auf dem Schlag, danach ist Platz bis zum nächsten.",
        "One hit right on the beat, then space until the next one.");
    case "eighth2":
      return tr("Zwei gleich lange Töne: einer auf dem Schlag, einer genau in der Mitte.",
        "Two notes of equal length: one on the beat, one exactly halfway through.");
    case "rest":
      return tr("Kein Anschlag. Der Puls läuft weiter, aber dieser Schlag bleibt leer.",
        "No hit. The pulse keeps going, but this beat stays empty.");
    case "offbeat":
      return tr("Auf dem Schlag ist Stille, der Anschlag kommt erst auf „und“.",
        "The beat itself is silent, the hit only comes on the “and”.");
    case "triplet":
      return tr("Drei gleich lange Töne in einem Schlag. Das rollt, statt sich in zwei Hälften zu teilen.",
        "Three notes of equal length in one beat. It rolls instead of splitting into two halves.");
    case "eighths16":
      return tr("Lang, kurz, kurz: Die zwei schnellen Sechzehntel kommen erst in der zweiten Hälfte.",
        "Long, short, short: the two quick sixteenth notes only come in the second half.");
    case "sixteenths8":
      return tr("Kurz, kurz, lang: Die zwei schnellen Sechzehntel kommen zuerst, dann hält die Achtel.",
        "Short, short, long: the two quick sixteenth notes come first, then the eighth note holds.");
    case "sixteenth4":
      return tr("Vier gleich lange, schnelle Töne füllen den ganzen Schlag.",
        "Four quick notes of equal length fill the whole beat.");
    case "dotEighth16":
      return tr("Lang, kurz: Der zweite Ton kommt erst knapp vor dem nächsten Schlag. Das hüpft.",
        "Long, short: the second note comes just before the next beat. It skips.");
    case "sixteenDotEighth":
      return tr("Kurz, lang: Der zweite Ton folgt sofort auf den ersten, danach ist Platz.",
        "Short, long: the second note follows right after the first, then there is space.");
    case "sync16":
      return tr("Auf dem Schlag ist Stille. Ein Anschlag kommt kurz danach, der zweite kurz vor dem nächsten Schlag.",
        "The beat itself is silent. One hit comes just after it, the second just before the next beat.");
    default:
      return "";
  }
}

function buildWhySoundCellCard(key, ex) {
  const cell = getLocalizedRhythmCell(key);
  if (!cell) return null;
  const glyph = `<div class="why-sound-glyph" dir="ltr">${getRhythmCellSVG(key, cell.values ? 104 : 66, 39)}</div>`;
  if (!cell.values) {
    return { title: escapeHtml(cell.label), body: glyph + renderWhySoundText(getRhythmCellWhyText(key)), hasExample: true };
  }
  // Ganze Takte: Notenwerte im Titel, darunter die Achtel des Taktes mit den Einsätzen
  const labels = cell.unit === 3 ? ["1", "2", "3", "4", "5", "6"] : getWhySoundEighthLabels(ex.beatsPerBar);
  return {
    title: `${escapeHtml(cell.short)} · ${escapeHtml(cell.label)}`,
    body: glyph + renderWhySoundCount(labels, cell.offsets.map(offset => Math.round(offset * cell.unit))),
    hasExample: true
  };
}

// ---------- Produktion ----------

/** Bänder ohne eigene Karte im Wissensmodul „Produktion“ */
function getFrequencyWhyText(key) {
  switch (key) {
    case "800":
      return tr("Hier klingen Stimmen und Gitarren holzig und nasal. Zu viel davon wirkt hohl, wie durch ein Telefon.",
        "This is where voices and guitars sound woody and nasal. Too much of it seems hollow, like a telephone.");
    case "1600":
      return tr("Hier sitzt der Anschlag von Saiten und Trommelfellen. Zu viel davon klingt hart und blechern.",
        "This is where you hear the attack of strings and drumheads. Too much of it sounds hard and tinny.");
    case "2500":
      return tr("Hier hört dein Ohr besonders empfindlich. Eine Anhebung tritt sofort nach vorn und bekommt Biss.",
        "Your ear is especially sensitive here. A boost steps right to the front and gains bite.");
    case "6300":
      return tr("Hier zischen S-Laute und Becken. Etwas mehr klingt klar, zu viel wird schnell scharf.",
        "This is where S sounds and cymbals hiss. A little more sounds clear, too much quickly gets harsh.");
    default:
      return "";
  }
}

function buildWhySoundFrequencyCard(key) {
  const def = getLocalizedProdFreq(key);
  if (!def) return null;
  const bands = pickLocalizedKnowledgeData("productionReferenceCopy")?.bands;
  const band = Array.isArray(bands) ? bands.find(b => b.hz === def.freqHz) : null;
  // Texte aus dem Wissen enthalten eigene Auszeichnung (<strong>)
  const body = band?.desc ? `<p class="why-sound-char">${band.desc}</p>` : renderWhySoundText(getFrequencyWhyText(key));
  return { title: `<span dir="ltr">${escapeHtml(def.symbol)}</span> · ${escapeHtml(def.short)}`, body, hasExample: true };
}

/** Position in % (−100 … 100) zu einem Zonen-Schlüssel („L50“) oder einem Prozentwert */
function getWhySoundPanPct(key, ex) {
  const pct = Number(key);
  return Number.isFinite(pct) ? pct : getSoundstageZoneDef(key, ex.level).pct;
}

function getPanWhyText(pct) {
  const size = Math.abs(pct);
  if (size < 4) {
    return tr("Beide Seiten sind gleich laut. Dein Gehör setzt das Instrument deshalb genau in die Mitte.",
      "Both sides are equally loud, so your ear places the instrument right in the middle.");
  }
  const isLeft = pct < 0;
  if (size > 95) {
    return isLeft
      ? tr("Der Klang kommt fast nur von links, rechts bleibt es still. Das Instrument steht ganz am Rand.",
          "The sound comes almost only from the left, the right stays silent. The instrument stands at the very edge.")
      : tr("Der Klang kommt fast nur von rechts, links bleibt es still. Das Instrument steht ganz am Rand.",
          "The sound comes almost only from the right, the left stays silent. The instrument stands at the very edge.");
  }
  if (size >= 45) {
    return isLeft
      ? tr("Links ist deutlich lauter, rechts hörst du nur noch einen Rest.",
          "The left is clearly louder, on the right you only hear a remainder.")
      : tr("Rechts ist deutlich lauter, links hörst du nur noch einen Rest.",
          "The right is clearly louder, on the left you only hear a remainder.");
  }
  return isLeft
    ? tr("Links ist nur etwas lauter als rechts. Das Instrument rückt ein Stück aus der Mitte.",
        "The left is only slightly louder than the right. The instrument moves a little off center.")
    : tr("Rechts ist nur etwas lauter als links. Das Instrument rückt ein Stück aus der Mitte.",
        "The right is only slightly louder than the left. The instrument moves a little off center.");
}

function getWhySoundPanTrackId(ex) {
  return ex.whySoundPick?.trackId || ex.targetInstrumentId;
}

function buildWhySoundPanCard(key, ex) {
  const pct = getWhySoundPanPct(key, ex);
  return {
    title: `${escapeHtml(getSoundstageInstrumentLabel(getWhySoundPanTrackId(ex)))} · <span dir="ltr">${escapeHtml(formatSoundstagePanLabel(pct))}</span>`,
    body: renderWhySoundText(getPanWhyText(pct)),
    hasExample: true
  };
}

function buildWhySoundStudioEqCard(key, ex) {
  const parsed = typeof parseStudioEqChoiceKey === "function" ? parseStudioEqChoiceKey(key) : { direction: "boost", bandKey: key };
  const def = getLocalizedProdFreq(parsed.bandKey);
  if (!def) return null;
  const bands = pickLocalizedKnowledgeData("productionReferenceCopy")?.bands;
  const band = Array.isArray(bands) ? bands.find(b => b.hz === def.freqHz) : null;
  const dirText = parsed.direction === "cut"
    ? tr("Absenkung (− Cut): Dieser Bereich tritt zurück und wirkt schlanker oder hohler.", "Cut (− Cut): This range steps back and sounds thinner or more scooped.")
    : tr("Anhebung (+ Boost): Dieser Bereich tritt nach vorn und prägt die Klangfarbe.", "Boost (+ Boost): This range steps forward and colors the sound.");
  const dirTag = parsed.direction === "cut" ? "− Cut" : "+ Boost";
  const body = (band?.desc ? `<p class="why-sound-char">${band.desc}</p>` : renderWhySoundText(getFrequencyWhyText(parsed.bandKey)))
    + (ex?.allowCut ? `<p class="why-sound-meta">${escapeHtml(dirText)}</p>` : "");
  return {
    title: `<span dir="ltr">${escapeHtml(def.symbol)}</span> · ${escapeHtml(ex?.allowCut ? dirTag : def.short)}`,
    body,
    hasExample: true
  };
}

function getStudioBalanceWhyText(db) {
  const n = Number(db) || 0;
  const abs = Math.abs(n);
  if (abs < 0.1) {
    return tr("Unveränderte Referenz (0 dB): Das Instrument sitzt genau in der Grundbalance der Band.",
      "Unchanged reference (0 dB): The instrument sits right in the band’s baseline balance.");
  }
  if (abs <= 2) {
    return n > 0
      ? tr("Eine feine Anhebung (+1,5 dB): Das Instrument rückt nur einen Hauch weiter nach vorn.",
          "A subtle lift (+1.5 dB): The instrument nudges just a touch closer.")
      : tr("Eine feine Absenkung (−1,5 dB): Das Instrument tritt nur ganz leicht in den Hintergrund.",
          "A subtle trim (−1.5 dB): The instrument steps back ever so slightly.");
  }
  if (abs <= 4) {
    return n > 0
      ? tr("Etwa +3 dB entsprechen der doppelten Schallleistung – das Instrument hebt sich klar von der Band ab.",
          "Around +3 dB doubles acoustic power — the instrument clearly steps out ahead of the band.")
      : tr("Etwa −3 dB halbieren die Schallleistung – das Instrument weicht spürbar hinter die Band zurück.",
          "Around −3 dB halves acoustic power — the instrument noticeably drops behind the band.");
  }
  return n > 0
    ? tr("Rund +6 dB verdoppeln den Schalldruck – das Instrument steht dominant ganz vorn im Mix.",
        "Around +6 dB doubles signal amplitude — the instrument dominates right at the front of the mix.")
    : tr("Rund −6 dB halbieren den Schalldruck – das Instrument ist deutlich leiser und tritt stark zurück.",
        "Around −6 dB halves signal amplitude — the instrument sits markedly quieter in the back.");
}

function buildWhySoundStudioBalanceCard(key, ex) {
  const z = typeof getProdBalanceZoneDef === "function" ? getProdBalanceZoneDef(key, ex?.level || 2) : { db: Number(key) || 0 };
  const trackId = ex?.whySoundPick?.trackId || ex?.targetInstrumentId;
  const instName = typeof getSoundstageInstrumentLabel === "function" ? getSoundstageInstrumentLabel(trackId) : "";
  const dbStr = typeof formatStudioDb === "function" ? formatStudioDb(z.db) : `${z.db}\u00A0dB`;
  return {
    title: `${escapeHtml(instName)} · <span dir="ltr">${escapeHtml(dbStr)}</span>`,
    body: renderWhySoundText(getStudioBalanceWhyText(z.db)),
    hasExample: true
  };
}

function getStudioReverbWhyText(key, level = 1) {
  if (Number(level) === 3) {
    switch (key) {
      case "dry":   return tr("Trocken (ohne Hall): Jeder Ton bricht sauber ab, sobald er endet – maximale Direktheit.", "Dry (no reverb): Every note ends cleanly with no lingering tail — maximum immediacy.");
      case "room":  return tr("Kleiner Raum (~0,3 s): Kurze, warme Reflexionen geben Körper, ohne eine lange Fahne nachzuziehen.", "Small room (~0.3 s): Short, warm reflections add body without a long lingering tail.");
      case "plate": return tr("Studio-Platte (~1,2 s): Dichter, heller Nachhall, der sich weich um das Instrument legt.", "Studio plate (~1.2 s): Dense, bright reverb that wraps smoothly around the instrument.");
      case "hall":  return tr("Großer Saal (~2,8 s): Weite, lange Hallfahne, die deutlich in die Pausen hineinträgt.", "Concert hall (~2.8 s): Wide, long reverb tail that carries well into the gaps.");
      default:      return "";
    }
  }
  switch (key) {
    case "close":
    case "dry":  return tr("Direktes Signal ohne Hall: Das Instrument wirkt zum Greifen nah ganz vorn im Mix.", "Direct signal without reverb: the instrument feels close enough to touch right up front.");
    case "near": return tr("Dezenter Raumanteil: Das Instrument steht weit vorn, hat aber eine leichte natürliche Umgebung.", "Subtle room touch: the instrument stays up front with just a hint of natural space.");
    case "mid":  return tr("Ausgewogener Raum: Direktklang und Hall sind im Gleichgewicht – das Instrument sitzt mitten auf der Bühne.", "Balanced space: direct sound and reverb sit in equilibrium — right in the middle of the stage.");
    case "deep": return tr("Deutlicher Hallanteil bei weicherem Direktsignal: Das Instrument rückt tief in den Hintergrund.", "Generous reverb with a softer direct signal: the instrument steps deep into the background.");
    case "far":  return tr("Viel Hall, gedämpfte Höhen und leiseres Direktsignal: Das Instrument schwebt weit hinten im Raum.", "Lush reverb, softer highs, and lower direct level: the instrument floats far back in the room.");
    default:     return "";
  }
}

function buildWhySoundStudioReverbCard(key, ex) {
  const lvl = ex?.level || 1;
  const trackId = ex?.whySoundPick?.trackId || ex?.targetInstrumentId;
  const instName = typeof getSoundstageInstrumentLabel === "function" ? getSoundstageInstrumentLabel(trackId) : "";
  const lbl = typeof getProdReverbOptionShort === "function" ? getProdReverbOptionShort(key, lvl) : String(key || "");
  return {
    title: `${escapeHtml(instName)} · ${escapeHtml(lbl)}`,
    body: renderWhySoundText(getStudioReverbWhyText(key, lvl)),
    hasExample: true
  };
}

function getStudioCompWhyText(key, level, ex) {
  if (Number(level) === 1) {
    const isTarget = key === ex?.targetItem?.key;
    return isTarget
      ? tr("In diesem Mix greift der Kompressor deutlich zu: Kick und Snare werden eingefangen, während leise Shaker und Ausklänge spürbar dichter nach vorn rücken.", "In this mix the compressor clamps down clearly: kick and snare peaks are tamed while quiet shakers and tails step noticeably forward.")
      : tr("Dieser Mix läuft komplett offen ohne Kompressor: Die Spitzen bleiben frei und spitz, die leisen Stellen zwischen den Schlägen bleiben zurückhaltend.", "This mix runs completely open without compression: peaks stay free and sharp while quiet details between hits stay tucked back.");
  }
  switch (key) {
    case "off":
      return tr("Ohne Kompression (1:1) bleiben volle Lautstärkespitzen erhalten – Kick und Snare stechen deutlich über den Rest hinaus.", "Without compression (1:1), full volume peaks stay intact — kick and snare stand out sharply above the rest.");
    case "medium":
      return tr("Mittlere Kompression (~6\u00A0dB GR) schweißt die Band hörbar zusammen, ohne die Schläge komplett plattzudrücken.", "Clear compression (~6\u00A0dB GR) glues the band together audibly without completely squashing the hits.");
    case "heavy":
      return tr("Starke Kompression (~25\u00A0dB GR) bügelt Spitzen fast vollständig glatt und holt leise Ausklänge laut nach vorn.", "Heavy compression (~25\u00A0dB GR) flattens peaks almost completely and brings quiet tails loudly forward.");
    case "fast":
      return tr("Schneller Attack (1\u00A0ms) greift sofort auf dem ersten Einschlag zu – die Snare wirkt weicher und runder, der Knack verschwindet.", "Fast attack (1\u00A0ms) grabs the very first hit immediately — the snare feels softer and rounder, losing its sharp snap.");
    case "slow":
      return tr("Langsamer Attack (55\u00A0ms) lässt den ersten Einschlag voll durch, bevor der Kompressor den Ausklang bremst – dadurch knallt es deutlich knackiger.", "Slow attack (55\u00A0ms) lets the initial hit punch through untouched before clamping the tail — making it sound noticeably snappier.");
    case "punchy":
      return tr("Punchy (50\u00A0ms Attack): Der erste Schlag knallt spitz durch, danach verdichtet der Kompressor den Groove straff.", "Punchy (50\u00A0ms attack): the initial transient snaps through sharply, then the compressor tightens the groove behind it.");
    case "smooth":
      return tr("Weich & ruhig (2\u00A0ms Attack, 480\u00A0ms Release): Der Kompressor fängt Spitzen sofort ab und hält den Pegel sanft und gleichmäßig unten.", "Smooth & steady (2\u00A0ms attack, 480\u00A0ms release): the compressor catches peaks immediately and holds the level down evenly without pumping.");
    case "pumping":
      return tr("Pumpend (sehr kurzer Release 38\u00A0ms): Nach jedem Kick- oder Snare-Schlag schnellt der Pegel sofort hoch, sodass der ganze Mix hörbar atmet.", "Pumping (very fast 38\u00A0ms release): right after every kick or snare hit, the level rebounds sharply so the whole mix audibly breathes.");
    default:
      return tr("Achte auf den Anschlag von Kick und Snare sowie die leisen Stellen zwischen den Schlägen.", "Listen to the kick and snare attacks as well as the quiet spaces between hits.");
  }
}

function buildWhySoundStudioCompCard(key, ex) {
  if (typeof getProdCompChoiceShort !== "function") return null;
  const lvl = ex?.level || 2;
  const short = getProdCompChoiceShort(key, lvl);
  const sub = typeof getProdCompChoiceSub === "function" ? getProdCompChoiceSub(key, lvl) : "";
  const title = sub && lvl > 1 ? `${short}\u00A0·\u00A0${sub}` : short;
  return {
    title: escapeHtml(title),
    body: renderWhySoundText(getStudioCompWhyText(key, lvl, ex)),
    hasExample: true
  };
}

// ---------- Solfège ----------

function getWhySoundSolfegeStep(key, ex) {
  return getSolfegeScaleSteps(ex.tonality, ex.scale).find(step => step.key === key) || null;
}

function buildWhySoundSolfegeCard(key, ex) {
  const step = getWhySoundSolfegeStep(key, ex);
  if (!step) return null;
  const semitones = step.semitones % 12;
  const isMinor = ex.tonality === "minor";
  const find = list => list.find(entry => entry.semitones === semitones);
  // Harmonisch Moll leiht sich das Ti aus Dur
  const info = (isMinor && find(getLocalizedSolfegeMinorSteps())) || find(getLocalizedSolfegeSteps());
  const scaleSteps = getSolfegeScaleSteps(ex.tonality, ex.scale);
  const sylName = syllable => getSolfegeSyllableName(syllable, isMinor ? "minor" : "major");
  const path = step.resolveOffsets.map(offset => scaleSteps.find(s => s.semitones === offset)?.syllable).filter(Boolean).map(sylName);
  // Der Wissenstext zu Le nennt den Weg über Te, in harmonisch Moll führt er über Ti
  const desc = ex.scale === "harmonic-minor" && key === "Le" ? "" : info?.desc;
  const title = key === "Do_high" || !info?.degree
    ? getLocalizedSolfegeStepLabel(step.key, step.label)
    : `${sylName(step.syllable)} · ${info.degree}`;
  return {
    title: escapeHtml(title),
    body: renderWhySoundText(info?.character) + (desc ? `<p class="why-sound-meta">${escapeHtml(desc)}</p>` : "")
      + (path.length > 1 ? renderWhySoundMeta(tr("Weg nach Hause:", "Way home:"), `<span dir="ltr">${escapeHtml(path.join(" → "))}</span>`) : ""),
    hasExample: true
  };
}

// ---------- Unterschied in einem Satz ----------

function getWhySoundFrequencyDiff(targetHz, chosenHz) {
  const octaves = Math.abs(Math.log2(targetHz / chosenHz));
  if (octaves < 0.75) return tr("Abstand: weniger als eine Oktave. Die beiden Bänder liegen dicht beieinander.", "Distance: less than an octave. The two bands sit close together.");
  if (octaves < 0.97) return tr("Abstand: fast eine Oktave.", "Distance: almost an octave.");
  if (octaves < 1.15) return tr("Abstand: eine Oktave, also die doppelte Frequenz.", "Distance: one octave, so twice the frequency.");
  if (octaves < 1.5) return tr("Abstand: gut eine Oktave.", "Distance: a little over an octave.");
  return tf("Abstand: rund {n} Oktaven.", "Distance: about {n} octaves.", { n: Math.round(octaves) });
}

function getWhySoundBeatDiff(beats) {
  if (beats === 0.5) return tr("Abstand: ein halber Schlag.", "Distance: half a beat.");
  if (beats === 1) return tr("Abstand: ein Schlag.", "Distance: one beat.");
  return tf("Abstand: {n} Schläge.", "Distance: {n} beats.", { n: Number.isInteger(beats) ? beats : `${Math.floor(beats)}½` });
}

/** Ein Satz unter den beiden Karten. Leer, wo die Karten für sich sprechen. */
function getWhySoundDiffText(kind, ex, targetKey, chosenKey) {
  if (kind === "inversion") {
    const target = getWhySoundInversionVoicing(ex, targetKey);
    const chosen = getWhySoundInversionVoicing(ex, chosenKey);
    if (!target || !chosen) return "";
    const isolate = name => `\u2066${name}\u2069`; // sonst stünde auf Arabisch und Urdu „♭E“ da
    return tf("Derselbe Akkord, nur der tiefste Ton wechselt: {target} statt {chosen}. Summ ihn mit.",
      "The same chord, only the lowest note changes: {target} instead of {chosen}. Hum it.",
      { target: isolate(target.names[0]), chosen: isolate(chosen.names[0]) });
  }
  if (kind === "meter") {
    const target = getLocalizedRhythmMeter(targetKey);
    const chosen = getLocalizedRhythmMeter(chosenKey);
    if (!target || !chosen) return "";
    return tf("Zähl von einer betonten Eins zur nächsten: Hier kommst du bis {target}, nicht bis {chosen}.",
      "Count from one accented downbeat to the next: here you get to {target}, not {chosen}.",
      { target: target.beats, chosen: chosen.beats });
  }
  if (kind === "groove") {
    if (ex.grooveKind === "offbeat") {
      return getWhySoundBeatDiff(Math.abs(RHYTHM_OFFBEAT_POSITIONS[targetKey].beatPos - RHYTHM_OFFBEAT_POSITIONS[chosenKey].beatPos));
    }
    if (ex.grooveKind === "micro") {
      return tr("Vergleiche Snare und Hi-Hat: Fallen beide zusammen, sitzt die Snare genau.", "Compare the snare and hi-hat: if they land together, the snare is spot on.");
    }
    if (targetKey === "swing") return tr("Achte auf die Hi-Hat: Sie spielt lang, kurz, lang, kurz.", "Listen to the hi-hat: it plays long, short, long, short.");
    if (targetKey === "syncopation" || targetKey === "poly32") {
      return tr("Tippe den Puls mit und achte darauf, wann der Holzblock daneben liegt.", "Tap the pulse along and notice when the woodblock falls beside it.");
    }
    return tr("Achte auf die Snare: Kommt sie mit der Bassdrum oder dazwischen?", "Listen to the snare: does it come with the kick drum or in between?");
  }
  if (kind === "cell") {
    const target = RHYTHM_DICTATION_CELLS[targetKey]?.offsets.length;
    const chosen = RHYTHM_DICTATION_CELLS[chosenKey]?.offsets.length;
    if (!Number.isFinite(target) || !Number.isFinite(chosen)) return "";
    return target === chosen
      ? tr("Gleich viele Töne, aber an anderen Stellen.", "The same number of notes, but in different places.")
      : tf("Zähl die Töne: {target} statt {chosen}.", "Count the notes: {target} instead of {chosen}.", { target, chosen });
  }
  if (kind === "frequency") {
    const target = getLocalizedProdFreq(targetKey);
    const chosen = getLocalizedProdFreq(chosenKey);
    return target && chosen ? getWhySoundFrequencyDiff(target.freqHz, chosen.freqHz) : "";
  }
  if (kind === "pan") {
    return getWhySoundPanPct(targetKey, ex) > getWhySoundPanPct(chosenKey, ex)
      ? tr("Das Instrument sitzt weiter rechts als deine Wahl.", "The instrument sits further right than your pick.")
      : tr("Das Instrument sitzt weiter links als deine Wahl.", "The instrument sits further left than your pick.");
  }
  if (kind === "studio-eq" && typeof parseStudioEqChoiceKey === "function") {
    const tParsed = parseStudioEqChoiceKey(targetKey);
    const cParsed = parseStudioEqChoiceKey(chosenKey);
    if (tParsed.bandKey === cParsed.bandKey && tParsed.direction !== cParsed.direction) {
      return tParsed.direction === "cut"
        ? tr("Dasselbe Band – hier wurde aber abgesenkt (− Cut), nicht angehoben.", "Same band — but here it was cut (− Cut), not boosted.")
        : tr("Dasselbe Band – hier wurde aber angehoben (+ Boost), nicht abgesenkt.", "Same band — but here it was boosted (+ Boost), not cut.");
    }
    const target = getLocalizedProdFreq(tParsed.bandKey);
    const chosen = getLocalizedProdFreq(cParsed.bandKey);
    return target && chosen ? getWhySoundFrequencyDiff(target.freqHz, chosen.freqHz) : "";
  }
  if (kind === "studio-balance" && typeof getProdBalanceZoneDef === "function") {
    const tDb = getProdBalanceZoneDef(targetKey, ex?.level || 2).db;
    const cDb = getProdBalanceZoneDef(chosenKey, ex?.level || 2).db;
    const diff = Math.abs(Math.round((tDb - cDb) * 10) / 10);
    if (diff < 0.1) return "";
    const diffStr = typeof formatStudioDb === "function" ? formatStudioDb(diff, { showPlus: false }) : `${diff}\u00A0dB`;
    return tDb > cDb
      ? tf("Unterschied: {diff} – das Ziel liegt lauter als deine Wahl.", "Difference: {diff} — the target is louder than your pick.", { diff: diffStr })
      : tf("Unterschied: {diff} – das Ziel liegt leiser als deine Wahl.", "Difference: {diff} — the target is quieter than your pick.", { diff: diffStr });
  }
  if (kind === "studio-reverb" && typeof getProdReverbOptionDef === "function") {
    const lvl = ex?.level || 1;
    const tDef = getProdReverbOptionDef(targetKey, lvl);
    const cDef = getProdReverbOptionDef(chosenKey, lvl);
    if (lvl === 3) {
      return (tDef.decaySec || 0) > (cDef.decaySec || 0)
        ? tr("Die gesuchte Hallfahne klingt deutlich länger nach als deine Wahl.", "The target reverb tail decays noticeably longer than your pick.")
        : tr("Die gesuchte Hallfahne klingt kürzer und trockener ab als deine Wahl.", "The target reverb tail decays shorter and drier than your pick.");
    }
    return (tDef.depth || 0) > (cDef.depth || 0)
      ? tr("Das Ziel steht weiter hinten im Raum (mehr Hall) als deine Wahl.", "The target sits further back in the room (more reverb) than your pick.")
      : tr("Das Ziel steht weiter vorn (trockener) als deine Wahl.", "The target sits closer up front (drier) than your pick.");
  }
  if (kind === "studio-comp" && typeof getProdCompPresetForChoice === "function") {
    const lvl = ex?.level || 2;
    if (lvl === 1) {
      return tr("Nur einer der beiden Mixe ist verdichtet – hör auf den dichteren Groove und die vorgeholten leisen Details.", "Only one of the two mixes is compressed — listen for the tighter groove and louder quiet details.");
    }
    if (lvl === 3) {
      return tr("Achte direkt auf den ersten Snare-Anschlag: schneller Attack macht ihn weich, langsamer Attack lässt ihn spitz durchknallen.", "Focus right on the initial snare hit: fast attack softens it, while slow attack lets its sharp snap punch through.");
    }
    if (lvl === 4) {
      return tr("Vergleiche den Snare-Knack und die Pausen zwischen den Schlägen: Punchy knallt, Weich bleibt ruhig, Pumpend atmet hoch.", "Compare snare snap and the gaps between hits: Punchy snaps, Smooth stays steady, Pumping breathes up.");
    }
    const tGr = Math.abs(getProdCompPresetForChoice(targetKey, lvl)?.nominalGrDb || 0);
    const cGr = Math.abs(getProdCompPresetForChoice(chosenKey, lvl)?.nominalGrDb || 0);
    return tGr > cGr
      ? tr("Im Ziel greift der Kompressor spürbar stärker zu und macht den Mix dichter als deine Wahl.", "In the target, the compressor clamps down noticeably harder and makes the mix denser than your pick.")
      : tr("Im Ziel arbeitet der Kompressor offener und lockerer als bei deiner Wahl.", "In the target, the compressor leaves the mix more open and relaxed than your pick.");
  }
  if (kind === "solfege") {
    const target = getWhySoundSolfegeStep(targetKey, ex);
    const chosen = getWhySoundSolfegeStep(chosenKey, ex);
    return target && chosen ? formatWhySoundSemitoneDiff(Math.abs(target.semitones - chosen.semitones)) : "";
  }
  return "";
}

// ---------- Hörbeispiele ----------

/** Tonika, dann die Stufe in der Lage der Aufgabe und ihr Weg nach Hause (Phrasierung wie nach der richtigen Antwort) */
function playWhySoundSolfege(key, ex) {
  const step = getWhySoundSolfegeStep(key, ex);
  if (!step) return;
  const playbackId = audioEngine.playbackId;
  const octaveShift = (ex.targetItem.playedMidi ?? ex.targetItem.midi) - ex.targetItem.midi;
  const tonic = buildChordNotes(ex.rootMidi, HARMONIC_DATA.degrees[ex.tonality === "minor" ? "i" : "I"]);
  audioEngine.playStep(tonic.chordNotes, 0.95, tonic.bassNote, "cadence");
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== playbackId) return;
    scheduleSolfegeResolution(step.resolveOffsets.map(offset => ex.rootMidi + offset + octaveShift), {
      bpm: state.activeBpm, tonality: ex.tonality
    });
  }, 1150);
}

/** Spielt gesuchte Antwort oder eigene Wahl mit denselben Klängen und in derselben Lage wie die Übung. */
function playWhySoundExample(kind, ex, key) {
  prepareAudioNonBlocking();
  stopPlayback(WRONG_COMPARE_STOP_OPTIONS);
  const bpm = state.activeBpm || 90;
  if (kind === "inversion") {
    const voicing = getWhySoundInversionVoicing(ex, key);
    if (voicing) audioEngine.playStep(voicing.notes, 1.2, null, "cadence");
  } else if (kind === "chord") {
    // „Akkordtyp + Stellung“: Typ und Stellung zusammen, wie in der Aufgabe
    const parsed = parseChordTypeInversionKey(key);
    if (!parsed) return;
    const { notes } = buildChordVoicingForSpacing(ex.targetItem.rootMidi, parsed.chordKey, parsed.stepIndex, ex.voicing || "triad", ex.rootKey || state.currentKey);
    audioEngine.playStep(notes, 1.2, null, "cadence");
  } else if (kind === "meter") {
    audioEngine.playRhythmSequence(buildRhythmMeterEvents(key, bpm, 2, false).events, getAudioClockSec() + 0.04);
  } else if (kind === "groove") {
    audioEngine.playRhythmSequence(buildRhythmGrooveCompareEvents(ex, key, bpm));
  } else if (kind === "cell") {
    const cell = RHYTHM_DICTATION_CELLS[key];
    const beatMs = 60000 / bpm;
    if (ex.byBar) {
      scheduleRhythmBars(planRhythmBars(1, ex.beatsPerBar, false), [cell], ex.beatsPerBar, beatMs, getAudioClockSec() + 0.04, audioEngine.playbackId);
    } else {
      audioEngine.playRhythmSequence(buildRhythmDictationBeatEvents(cell, ex.whySoundPick?.index || 0, beatMs));
    }
  } else if (kind === "frequency") {
    const { freqHz } = getLocalizedProdFreq(key);
    if (ex.type === "prod-tone") audioEngine.playProductionTone(freqHz, 1.2);
    else audioEngine.playProductionNoiseEQ({ mode: "ab-switch", freqHz, q: ex.q, gainDb: ex.boostDb, flatDurationSec: 0.9, boostDurationSec: 1.5 });
  } else if (kind === "pan") {
    const trackId = getWhySoundPanTrackId(ex);
    const pan = getWhySoundPanPct(key, ex) / 100;
    const tracks = ex.arrangement.tracks.map(track => track.id === trackId ? { ...track, pan } : track);
    audioEngine.playSoundstageMix({ ...ex.arrangement, tracks }, { soloTrackId: trackId });
  } else if (kind === "studio-eq" && ex?.arrangement && typeof buildProdEqMixOptions === "function") {
    const parsed = typeof parseStudioEqChoiceKey === "function" ? parseStudioEqChoiceKey(key) : { direction: "boost", bandKey: key };
    const def = getLocalizedProdFreq(parsed.bandKey);
    const cfg = (typeof STUDIO_EQ_MIX_LEVELS !== "undefined" && STUDIO_EQ_MIX_LEVELS[ex.level]) || { boostDb: 8, cutDb: -8, q: 1.6 };
    const gainDb = parsed.direction === "cut" ? (cfg.cutDb || -8) : cfg.boostDb;
    const eqParams = {
      freqHz: def?.freqHz || ex.freqHz || 1000,
      q: ex.q || cfg.q || 1.6,
      gainDb,
      makeupGain: computeStudioEqMakeupGain(gainDb, ex.q || cfg.q || 1.6)
    };
    audioEngine.playStudioMix(ex.arrangement, {
      ...buildProdEqMixOptions(ex, eqParams),
      bypassed: false
    });
  } else if (kind === "studio-balance" && ex?.arrangement && typeof buildProdBalanceMixOptions === "function") {
    const trackId = ex.whySoundPick?.trackId || ex.targetInstrumentId;
    const z = typeof getProdBalanceZoneDef === "function" ? getProdBalanceZoneDef(key, ex.level || 2) : { db: Number(key) || 0 };
    audioEngine.playStudioMix(ex.arrangement, {
      ...buildProdBalanceMixOptions(ex, { [trackId]: z.db }),
      bypassed: false
    });
  } else if (kind === "studio-reverb" && ex?.arrangement && typeof buildProdReverbMixOptions === "function") {
    const trackId = ex.whySoundPick?.trackId || ex.targetInstrumentId;
    audioEngine.playStudioMix(ex.arrangement, {
      ...buildProdReverbMixOptions(ex, { [trackId]: key }),
      soloTrackId: trackId,
      bypassed: false
    });
  } else if (kind === "studio-comp" && ex?.arrangement && typeof buildProdCompMixOptions === "function") {
    const lvl = ex.level || 2;
    const preset = lvl === 1
      ? (key === ex.targetItem?.key ? STUDIO_COMP_PRESETS.ab_comp : STUDIO_COMP_PRESETS.off)
      : getProdCompPresetForChoice(key, lvl);
    audioEngine.playStudioMix(ex.arrangement, {
      ...buildProdCompMixOptions(ex, preset),
      bypassed: false
    });
  } else if (kind === "solfege") {
    playWhySoundSolfege(key, ex);
  }
}
