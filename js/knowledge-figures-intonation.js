// Lauscher – Grafiken im Wissen „Intonation“: Cent-Skala, Schwebung, reine Intervalle, Obertöne, Rolle und Tendenzen.
// Bausteine: js/knowledge-figures-sound.js. Texte: knowledge/copy/intonation.js.
"use strict";

// Reine Intervalle: Verhältnis, Halbtöne am Klavier und Platz in INTONATION_REFERENCE_COPY.sec3Ratios
const INTONATION_RATIOS = Object.freeze([
  { ratio: 2, label: "2 : 1", semis: 12 },
  { ratio: 3 / 2, label: "3 : 2", semis: 7 },
  { ratio: 5 / 4, label: "5 : 4", semis: 4 },
  { ratio: 6 / 5, label: "6 : 5", semis: 3 }
]);

// Rolle eines Tons: Abweichung vom Klavier. Beim Leitton gibt es keinen festen Wert, +10 ct ist die pythagoreische Stimmung.
const INTONATION_ROLES = Object.freeze({
  major: { cents: -14, role: "third" },
  minor: { cents: 16, role: "fifth" },
  anchor: { cents: 2, role: "root" },
  leading: { cents: 10, role: "seventh", zone: [0, 20] }
});

// Wohin Töne gern rutschen: nach unten, nach oben oder in beide Richtungen
const INTONATION_TRAPS = Object.freeze([[-1, 0], [-1, 1], [-1, 1], [0, 1]]);

const shiftIntonationHz = (hz, cents) => hz * Math.pow(2, cents / 1200);

function getIntonationOffsetCents({ ratio, semis }) {
  return 1200 * Math.log2(ratio) - semis * 100;
}

/** Knopftext „▶ Zu tief (−25 ct)“ als Beschriftung und Zusatz der Auswahl */
function splitFigureButtonLabel(text) {
  const [, label, sub = ""] = stripFigureMarkup(text).match(/^▶?\s*(.*?)\s*(?:[(（](.*)[)）])?$/);
  return { label, sub };
}

function playIntonationCueAt(options) {
  audioEngine.playIntonationCue({ refDurSec: 2.8, targetDelaySec: 0.4, targetDurSec: 2.1, ...options });
}

function getIntonationRootHz() {
  return shiftIntonationHz(getIntonationA4Hz(), -2100); // C3
}

/** Terzen und Akkorde als Hörbeispiel (exakte Frequenzen ohne Chorus). */
function playKnowledgeIntonationDemo(kind) {
  const currentId = startKnowledgeFigureSound();
  const root = getIntonationRootHz();
  const oct = root * 2;
  const fifth = root * 1.5;
  const drone = [root, fifth, oct];

  if (kind === "m3-et") {
    audioEngine.playIntonationCue({ refFreqs: [root, oct], targetHz: oct * Math.pow(2, 4 / 12), refDurSec: 2.8, targetDelaySec: 0.35, targetDurSec: 2.2 });
  } else if (kind === "m3-just") {
    audioEngine.playIntonationCue({ refFreqs: [root, oct], targetHz: oct * (5 / 4), refDurSec: 2.8, targetDelaySec: 0.35, targetDurSec: 2.2 });
  } else if (kind === "chord-compare") {
    // Erst gleichstufiger Dur-Akkord (Terz +13,7 ct), dann rein gestimmter Dur-Akkord (5:4)
    const etChord = [root, root * Math.pow(2, 7 / 12), oct, oct * Math.pow(2, 4 / 12)];
    const justChord = [root, fifth, oct, oct * (5 / 4)];
    audioEngine.playIntonationCue({ refFreqs: etChord, refDurSec: 1.9 });
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== currentId) return;
      audioEngine.playIntonationCue({ refFreqs: justChord, refDurSec: 2.3 });
    }, 2150);
  } else if (kind === "chord-sharp") {
    audioEngine.playIntonationCue({ refFreqs: drone, targetHz: shiftIntonationHz(oct * (5 / 4), 18), refDurSec: 2.8, targetDelaySec: 0.4, targetDurSec: 2.1 });
  } else if (kind === "chord-just") {
    audioEngine.playIntonationCue({ refFreqs: drone, targetHz: oct * (5 / 4), refDurSec: 2.8, targetDelaySec: 0.4, targetDurSec: 2.1 });
  } else if (kind === "minor-chord-just") {
    audioEngine.playIntonationCue({ refFreqs: drone, targetHz: oct * (6 / 5), refDurSec: 2.8, targetDelaySec: 0.4, targetDurSec: 2.1 });
  }
}

// ---------- 1. Cent-Skala ----------

registerKnowledgeFigure("inton-cents", {
  initial: () => ({ cents: "0" }),
  controls: () => {
    const copy = getLocalizedIntonationReferenceCopy();
    return [{
      key: "cents",
      label: copy.sec1ScaleLabel,
      options: [["-25", copy.sec1BtnFlat], ["0", copy.sec1BtnClean], ["25", copy.sec1BtnSharp]]
        .map(([value, text]) => ({ value, ...splitFigureButtonLabel(text) }))
    }];
  },
  stage: ({ cents }) => {
    const names = [[59, 6, -100], [60, 0, 0], [61, 0, 100]].map(([midi, letter, at]) => ({ cents: at, label: formatFigureToneName(midi, letter) }));
    const value = Number(cents);
    return {
      html: buildFigureCentScaleSVG({
        range: 110,
        ticks: names,
        marker: { cents: value, label: formatFigureCents(value), role: value ? "third" : "root" }
      }),
      label: `${formatFigureCents(value)}. ${tf("Skala von {low} bis {high}", "Scale from {low} to {high}", { low: names[0].label, high: names[2].label })}`
    };
  },
  caption: ({ cents }) => {
    const copy = getLocalizedIntonationReferenceCopy();
    if (cents === "0") return copy.sec1CleanCaption;
    return cents === "25" ? `<strong>${copy.sec1RightTitle}</strong><br>${copy.sec1RightText}` : `<strong>${copy.sec1LeftTitle}</strong><br>${copy.sec1LeftText}`;
  },
  play: ({ cents }) => {
    startKnowledgeFigureSound();
    const root = getIntonationRootHz();
    playIntonationCueAt({ refFreqs: [root, root * 1.5, root * 2], targetHz: shiftIntonationHz(root * 2, Number(cents)) });
  }
});

// ---------- 2. Schwebung ----------

/** Schwebungen pro Sekunde, wenn ein Ton um cents über dem Kammerton liegt. */
function getIntonationBeatHz(cents) {
  const a4 = getIntonationA4Hz();
  return shiftIntonationHz(a4, cents) - a4;
}

registerKnowledgeFigure("inton-beats", {
  initial: () => ({ cents: "30" }),
  controls: () => [{
    key: "cents",
    label: getLocalizedIntonationReferenceCopy().sec2ScaleLabel,
    options: ["30", "20", "10", "0"].map(value => ({ value, label: formatFigureCents(Number(value)), ltr: true }))
  }],
  stage: ({ cents }) => ({
    html: buildFigureBeatsSVG(getIntonationBeatHz(Number(cents))),
    label: getLocalizedIntonationReferenceCopy().sec2Rate
      .replace("{n}", formatFigureNumber(getIntonationBeatHz(Number(cents)), 1)).replace("{hz}", formatFigureNumber(getIntonationA4Hz(), 1))
  }),
  caption: ({ cents }) => {
    const copy = getLocalizedIntonationReferenceCopy();
    const fact = copy.sec2Facts[["30", "20", "10", "0"].indexOf(cents)];
    const rate = copy.sec2Rate.replace("{n}", formatFigureNumber(getIntonationBeatHz(Number(cents)), 1)).replace("{hz}", formatFigureNumber(getIntonationA4Hz(), 1));
    return `<strong>${fact.name}</strong><br>${fact.desc}${cents === "0" ? "" : ` ${rate}`}`;
  },
  play: ({ cents }) => {
    startKnowledgeFigureSound();
    const a4 = getIntonationA4Hz();
    playIntonationCueAt({ refFreqs: [a4 / 2, a4], targetHz: shiftIntonationHz(a4, Number(cents)), refDurSec: 3.1, targetDurSec: 2.5 });
  }
});

// ---------- 3. Reine Intervalle gegen das Klavier ----------

function buildIntonationOffsetsSVG(active) {
  const center = 190;
  const x = cents => center + cents * 6;
  const rows = INTONATION_RATIOS.map((item, i) => {
    const cents = getIntonationOffsetCents(item);
    const y = 42 + i * 32;
    const role = i === active ? "root" : "color";
    const label = formatFigureCents(Math.round(cents));
    return (i === active ? `<rect class="kf-zone is-row" x="0" y="${y - 15}" width="${KFIG_WIDTH}" height="30" rx="8"/>` : "") +
      kfText(34, y + 5, item.label, "kf-degree") +
      (Math.abs(cents) > 0.5 ? kfLine(center, y, x(cents), y, "kf-voice") : "") +
      `<circle class="kf-mark is-${role}" cx="${kfNum(x(cents))}" cy="${y}" r="7"/>` +
      kfText(x(cents) + (cents < 0 ? -12 : 12), y + 5, label, "kf-degree is-small", cents < 0 ? "end" : "start");
  }).join("");
  return wrapFigureSVG(158, kfText(center, 14, getLocalizedIntonationReferenceCopy().sec3Piano) + kfLine(center, 20, center, 156, "kf-pointer") + rows);
}

registerKnowledgeFigure("inton-pure", {
  initial: () => ({ interval: 2 }),
  controls: () => {
    const copy = getLocalizedIntonationReferenceCopy();
    return [{
      key: "interval",
      label: copy.sec3IntervalLabel,
      options: copy.sec3Ratios.map(({ name }, i) => ({ value: i, label: splitFigureButtonLabel(name).label }))
    }];
  },
  stage: ({ interval }) => {
    const copy = getLocalizedIntonationReferenceCopy();
    return {
      html: buildIntonationOffsetsSVG(Number(interval)),
      label: copy.sec3OffsetAria.replace("{list}", copy.sec3Ratios.map(({ name, offset }) => `${stripFigureMarkup(name)}: ${offset}`).join(", "))
    };
  },
  caption: ({ interval }) => {
    const { name, offset, desc } = getLocalizedIntonationReferenceCopy().sec3Ratios[interval];
    return `<strong>${name}: <span dir="ltr">${offset}</span></strong><br>${desc}`;
  },
  actions: () => [{ id: "compare", label: getLocalizedIntonationReferenceCopy().sec3BtnCompare }],
  play: ({ interval }, id) => {
    const currentId = startKnowledgeFigureSound();
    const { ratio, semis } = INTONATION_RATIOS[interval];
    const root = getIntonationRootHz();
    const refFreqs = [root, root * 2];
    const playPure = () => playIntonationCueAt({ refFreqs, targetHz: root * 2 * ratio });
    if (!id) return playPure();
    playIntonationCueAt({ refFreqs, targetHz: shiftIntonationHz(root * 2, semis * 100), refDurSec: 2.1, targetDurSec: 1.5 });
    audioEngine.registerTimer(() => { if (audioEngine.playbackId === currentId) playPure(); }, 2700);
  }
});

// ---------- 3b. Warum 5 : 4 einrastet ----------

/** Teiltöne 5 (C) und 4 (E): die Frequenzen, die bei der reinen Terz zusammenfallen */
function getIntonationThirdPartials(tuning) {
  const c = getIntonationRootHz() * 2;
  const e = tuning === "pure" ? c * 5 / 4 : shiftIntonationHz(c, 400);
  return { c, e, c5: c * 5, e4: e * 4 };
}

function buildIntonationPartialsSVG(tuning) {
  const { c, e, c5, e4 } = getIntonationThirdPartials(tuning);
  const left = 24;
  const x = hz => left + hz / (c * 6.2) * (KFIG_WIDTH - left);
  const row = (base, count, hit, y, role, name) => kfText(8, y + 5, name, "kf-degree") + kfLine(left, y, KFIG_WIDTH, y, "kf-guide") +
    Array.from({ length: count }, (_, i) => `<circle class="kf-mark is-${role}" cx="${kfNum(x(base * (i + 1)))}" cy="${y}" r="${i + 1 === hit ? 11 : 9}"/>` +
      kfText(x(base * (i + 1)), y + 4, i + 1, `kf-mark-text is-${role} is-small`)).join("");
  const names = [formatFigureToneName(60, 0), formatFigureToneName(64, 2)];
  // Lupe: 45 Hz rund um die Stelle, an der sich 5. und 4. Teilton treffen
  const box = { x: 96, y: 92, w: 226, h: 76 };
  const zoom = hz => box.x + box.w / 2 + (hz - (c5 + e4) / 2) * (box.w / 45);
  const pure = tuning === "pure";
  const spike = (hz, role) => kfLine(zoom(hz), box.y + 30, zoom(hz), box.y + box.h - 8, `kf-spike is-${role}`);
  const diff = pure ? "" : `<path class="kf-line" d="M${kfNum(zoom(c5))} ${box.y + 24}v-5H${kfNum(zoom(e4))}v5"/>`;
  const lens = kfLine(x(c5) - 12, 78, box.x, box.y + 6, "kf-guide") + kfLine(x(c5) + 12, 78, box.x + box.w, box.y + 6, "kf-guide") +
    `<rect class="kf-lens" x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" rx="10"/>` + diff +
    kfText(box.x + box.w / 2, box.y + 15, pure ? `${formatFigureNumber(c5)} Hz` : `${formatFigureNumber(e4 - c5)} Hz`, "kf-degree is-small") +
    (pure ? spike(c5, "both") : spike(c5, "root") + spike(e4, "third") +
      kfText(zoom(c5) - 7, box.y + 50, formatFigureNumber(c5), "kf-line-text", "end") + kfText(zoom(e4) + 7, box.y + 50, formatFigureNumber(e4), "kf-line-text", "start"));
  return wrapFigureSVG(172, `<rect class="kf-zone is-row" x="${kfNum(x(c5) - 15)}" y="2" width="30" height="76" rx="12"/>` +
    row(c, 6, 5, 20, "root", names[0]) + row(e, 4, 4, 60, "third", names[1]) + lens);
}

registerKnowledgeFigure("inton-partials", {
  initial: () => ({ tuning: "pure" }),
  controls: () => {
    const copy = getLocalizedIntonationReferenceCopy();
    return [{
      key: "tuning",
      label: copy.sec3TuningLabel,
      options: [{ value: "pure", label: copy.sec3Pure, sub: "5 : 4" }, { value: "equal", label: copy.sec3Piano, sub: "+14 ct" }]
    }];
  },
  stage: ({ tuning }) => ({
    html: buildIntonationPartialsSVG(tuning),
    label: getLocalizedIntonationReferenceCopy()[tuning === "pure" ? "sec3PureAria" : "sec3EqualAria"]
  }),
  caption: ({ tuning }) => {
    const { c5, e4 } = getIntonationThirdPartials(tuning);
    return getLocalizedIntonationReferenceCopy()[tuning === "pure" ? "sec3PureCaption" : "sec3EqualCaption"]
      .replace("{c}", formatFigureNumber(c5)).replace("{e}", formatFigureNumber(e4)).replace(/\{n\}/g, formatFigureNumber(e4 - c5));
  },
  actions: () => [{ id: "chord", label: getLocalizedIntonationReferenceCopy().sec3BtnChordCompare }],
  play: ({ tuning }, id) => {
    if (id) return playKnowledgeIntonationDemo("chord-compare");
    playKnowledgeIntonationDemo(tuning === "pure" ? "m3-just" : "m3-et");
  }
});

// ---------- 4. Rolle im Zusammenklang ----------

registerKnowledgeFigure("inton-role", {
  initial: () => ({ role: "major" }),
  controls: () => {
    const copy = getLocalizedIntonationReferenceCopy();
    return [{
      key: "role",
      label: copy.sec4RoleLabel,
      options: Object.keys(INTONATION_ROLES).map(role => ({ value: role, label: copy.sec4Roles[role] }))
    }];
  },
  stage: ({ role }) => {
    const copy = getLocalizedIntonationReferenceCopy();
    const { cents, role: color, zone } = INTONATION_ROLES[role];
    return {
      html: buildFigureCentScaleSVG({
        range: 26,
        ticks: [{ cents: -20, label: "−20" }, { cents: 0, label: copy.sec3Piano }, { cents: 20, label: "+20" }],
        zones: zone ? [{ from: zone[0], to: zone[1], cls: "is-tendency" }] : [],
        marker: { cents, label: formatFigureCents(cents), role: color }
      }),
      label: `${copy.sec4Roles[role]}: ${formatFigureCents(cents)}`
    };
  },
  caption: ({ role }) => getLocalizedIntonationReferenceCopy().sec4Captions[role],
  actions: ({ role }) => role === "major" ? [{ id: "sharp", label: stripFigureMarkup(getLocalizedIntonationReferenceCopy().sec4BtnChordSharp) }] : [],
  play: ({ role }, id) => {
    if (role === "major") return playKnowledgeIntonationDemo(id ? "chord-sharp" : "chord-just");
    if (role === "minor") return playKnowledgeIntonationDemo("minor-chord-just");
    const currentId = startKnowledgeFigureSound();
    const root = getIntonationRootHz();
    if (role === "anchor") return playIntonationCueAt({ refFreqs: [root, root * 2], targetHz: root * 3 });
    // H nach C: Leitton 10 Cent über dem Klavier
    playIntonationCueAt({ refFreqs: [], targetHz: shiftIntonationHz(root * 4, -90), targetDelaySec: 0, targetDurSec: 1.1 });
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId === currentId) playIntonationCueAt({ refFreqs: [], targetHz: root * 4, targetDelaySec: 0, targetDurSec: 1.5 });
    }, 1150);
  }
});

// ---------- 5. Tendenzen der Instrumente ----------

registerKnowledgeFigure("inton-traps", {
  initial: () => ({ group: 0 }),
  controls: () => {
    const copy = getLocalizedIntonationReferenceCopy();
    return [{
      key: "group",
      label: copy.sec5GroupLabel,
      options: copy.sec5Groups.map((label, i) => ({ value: i, label }))
    }];
  },
  stage: ({ group }) => {
    const copy = getLocalizedIntonationReferenceCopy();
    const [from, to] = INTONATION_TRAPS[group];
    const [low, mid, high] = copy.sec5Scale;
    return {
      html: buildFigureCentScaleSVG({
        range: 1.25,
        ticks: [{ cents: -1, label: low }, { cents: 0, label: mid }, { cents: 1, label: high }],
        zones: [{ from, to, cls: "is-tendency" }]
      }),
      label: `${copy.sec5Groups[group]}: ${[from && low, to && high].filter(Boolean).join(", ")}`
    };
  },
  caption: ({ group }) => {
    const { name, desc } = getLocalizedIntonationReferenceCopy().sec5Tips[group];
    return `<strong>${name}</strong><br>${desc}`;
  }
});
