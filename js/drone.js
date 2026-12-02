// =====================================================
// WERKZEUG: BORDUN- & STIMMTON-GENERATOR (#viewDrone)
// Kontinuierlicher Stimmton / Bordun mit 12 Grundtönen,
// Oktave 2–5, Voicing (Grundton, Reine Quinte 3:2, Oktave, Voll),
// 4 Klangfarben (Streicher, Tanpura, Orgel, Sinus), Kammerton-A4-Sync
// und Lautstärke-Regler.
// =====================================================
"use strict";

const DRONE_PITCH_CLASSES = [
  { pc: 0,  intl: "C",  de: "C" },
  { pc: 1,  intl: "C♯/D♭", de: "C♯/D♭" },
  { pc: 2,  intl: "D",  de: "D" },
  { pc: 3,  intl: "E♭", de: "E♭" },
  { pc: 4,  intl: "E",  de: "E" },
  { pc: 5,  intl: "F",  de: "F" },
  { pc: 6,  intl: "F♯/G♭", de: "F♯/G♭" },
  { pc: 7,  intl: "G",  de: "G" },
  { pc: 8,  intl: "A♭", de: "A♭" },
  { pc: 9,  intl: "A",  de: "A" },
  { pc: 10, intl: "B♭", de: "B" },
  { pc: 11, intl: "B",  de: "H" }
];

const DRONE_OCTAVES = [2, 3, 4, 5];

function getDroneState() {
  if (!state.droneState) {
    state.droneState = {
      pc: 0,           // C
      octave: 3,       // C3
      voicing: "fifth", // "root" | "fifth" | "octave" | "full"
      timbre: "strings", // "strings" | "tanpura" | "organ" | "sine"
      volume: 0.65
    };
  }
  const ds = state.droneState;
  ds.pc = ((parseInt(ds.pc, 10) || 0) % 12 + 12) % 12;
  if (!DRONE_OCTAVES.includes(ds.octave)) ds.octave = 3;
  if (!["root", "fifth", "octave", "full"].includes(ds.voicing)) ds.voicing = "fifth";
  if (!["strings", "tanpura", "organ", "sine"].includes(ds.timbre)) ds.timbre = "strings";
  if (!Number.isFinite(ds.volume)) ds.volume = 0.65;
  ds.volume = Math.max(0.1, Math.min(1, ds.volume));
  return ds;
}

function getDroneA4Hz() {
  if (typeof getTunerPrefs === "function") {
    const prefs = getTunerPrefs();
    if (prefs && Number.isFinite(prefs.a4)) return prefs.a4;
  }
  return 440;
}

function stepDroneA4Hz(delta) {
  const minHz = typeof TUNER_A4_MIN === "number" ? TUNER_A4_MIN : 415;
  const maxHz = typeof TUNER_A4_MAX === "number" ? TUNER_A4_MAX : 466;
  const next = Math.max(minHz, Math.min(maxHz, getDroneA4Hz() + delta));
  if (typeof setTunerPrefs === "function") {
    setTunerPrefs({ a4: next });
  }
  if (typeof audioEngine !== "undefined" && audioEngine.isDroneGeneratorRunning?.()) {
    restartDroneWithCurrentState();
  }
  renderDroneView();
}

function formatDronePitchClass(pc) {
  const entry = DRONE_PITCH_CLASSES[((pc % 12) + 12) % 12] || DRONE_PITCH_CLASSES[0];
  const useGerman = typeof nnsUseGermanH === "function" ? nnsUseGermanH() : (state?.profile?.notation === "de");
  return useGerman ? entry.de : entry.intl;
}

function computeDroneFrequencyHz(pc, octave, a4Hz = 440) {
  const safePc = ((pc % 12) + 12) % 12;
  const safeOct = Number.isFinite(octave) ? octave : 3;
  const safeA4 = Number.isFinite(a4Hz) && a4Hz > 200 ? a4Hz : 440;
  const midi = (safeOct + 1) * 12 + safePc;
  return safeA4 * Math.pow(2, (midi - 69) / 12);
}

function getDroneVoicingReadout(pc, octave, voicing, a4Hz = 440) {
  const baseHz = computeDroneFrequencyHz(pc, octave, a4Hz);
  const rootName = `${formatDronePitchClass(pc)}${octave}`;
  const fifthPc = (pc + 7) % 12;
  const fifthOct = pc + 7 >= 12 ? octave + 1 : octave;
  const fifthName = `${formatDronePitchClass(fifthPc)}${fifthOct}`;
  const octName = `${formatDronePitchClass(pc)}${octave + 1}`;
  const items = [{ label: rootName, hz: baseHz, tag: "1" }];
  if (voicing === "fifth" || voicing === "full") {
    items.push({ label: fifthName, hz: baseHz * 1.5, tag: "5 (3:2)" });
  }
  if (voicing === "octave" || voicing === "full") {
    items.push({ label: octName, hz: baseHz * 2.0, tag: "8" });
  }
  return { baseHz, rootName, items };
}

function formatDroneHz(hz) {
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  const rounded = hz.toFixed(1);
  return lang === "en" ? `${rounded} Hz` : `${rounded.replace(".", ",")} Hz`;
}

function restartDroneWithCurrentState() {
  if (typeof prepareAudioNonBlocking === "function") {
    prepareAudioNonBlocking();
  }
  const ds = getDroneState();
  const baseHz = computeDroneFrequencyHz(ds.pc, ds.octave, getDroneA4Hz());
  if (typeof audioEngine !== "undefined" && typeof audioEngine.startDroneGenerator === "function") {
    audioEngine.startDroneGenerator({
      baseHz,
      voicing: ds.voicing,
      timbre: ds.timbre,
      volume: ds.volume
    });
  }
}

function toggleDronePlayback() {
  const running = typeof audioEngine !== "undefined" && audioEngine.isDroneGeneratorRunning?.();
  if (running) {
    audioEngine.stopDroneGenerator(0.18);
  } else {
    restartDroneWithCurrentState();
  }
  renderDroneView();
}

function stopDroneSession() {
  if (typeof audioEngine !== "undefined" && typeof audioEngine.stopDroneGenerator === "function") {
    audioEngine.stopDroneGenerator(0.12);
  }
  if (state?.currentView === "drone") {
    renderDroneView();
  }
}

function renderDroneView() {
  const container = document.getElementById("droneToolContent");
  if (!container) return;

  const ds = getDroneState();
  const a4Hz = getDroneA4Hz();
  const running = typeof audioEngine !== "undefined" && audioEngine.isDroneGeneratorRunning?.();
  const readout = getDroneVoicingReadout(ds.pc, ds.octave, ds.voicing, a4Hz);
  const volPct = Math.round(ds.volume * 100);

  const voicingOptions = [
    {
      id: "root",
      label: tr("Grundton (1)", "Root (1)", {
        fr: "Fondamentale (1)", es: "Tónica (1)", it: "Fondamentale (1)", pl: "Pryma (1)",
        tr: "Kök ses (1)", uk: "Основний тон (1)", ur: "بنیادی سُر (1)", ar: "القرار (1)"
      })
    },
    {
      id: "fifth",
      label: tr("Grundton + Quinte", "Root + Fifth", {
        fr: "Fondamentale + Quinte", es: "Tónica + Quinta", it: "Fondamentale + Quinta", pl: "Pryma + Kwinta",
        tr: "Kök + Beşli", uk: "Тон + Квінта", ur: "بنیادی + ففتھ", ar: "القرار + الخامسة"
      })
    },
    {
      id: "octave",
      label: tr("Grundton + Oktave", "Root + Octave", {
        fr: "Fondamentale + Octave", es: "Tónica + Octava", it: "Fondamentale + Ottava", pl: "Pryma + Oktawa",
        tr: "Kök + Oktav", uk: "Тон + Октава", ur: "بنیادی + آکٹیو", ar: "القرار + الأوكتاف"
      })
    },
    {
      id: "full",
      label: tr("Voll (1 + 5 + 8)", "Full (1 + 5 + 8)", {
        fr: "Complet (1 + 5 + 8)", es: "Completo (1 + 5 + 8)", it: "Pieno (1 + 5 + 8)", pl: "Pełny (1 + 5 + 8)",
        tr: "Tam (1 + 5 + 8)", uk: "Повний (1 + 5 + 8)", ur: "مکمل (1 + 5 + 8)", ar: "كامل (1 + 5 + 8)"
      })
    }
  ];

  const timbreOptions = [
    {
      id: "strings",
      label: tr("Streicher", "Strings", {
        fr: "Cordes", es: "Cuerdas", it: "Archi", pl: "Smyczki",
        tr: "Yaylılar", uk: "Струнні", ur: "اسٹرنگز", ar: "وتريات"
      })
    },
    {
      id: "tanpura",
      label: tr("Tanpura", "Tanpura", {
        fr: "Tanpura", es: "Tanpura", it: "Tanpura", pl: "Tanpura",
        tr: "Tanpura", uk: "Танпура", ur: "تنبورہ", ar: "تانبورا"
      })
    },
    {
      id: "organ",
      label: tr("Orgel", "Organ", {
        fr: "Orgue", es: "Órgano", it: "Organo", pl: "Organy",
        tr: "Org", uk: "Орган", ur: "آرگن", ar: "أورغن"
      })
    },
    {
      id: "sine",
      label: tr("Sinus pur", "Pure Sine", {
        fr: "Sinus pur", es: "Seno puro", it: "Seno puro", pl: "Czysty sinus",
        tr: "Saf sinüs", uk: "Чистий синус", ur: "خالص سائن", ar: "موجة جيبية نقية"
      })
    }
  ];

  const startLabel = tr("Bordun starten", "Start Drone", {
    fr: "Lancer le bourdon", es: "Iniciar bordón", it: "Avvia bordone", pl: "Uruchom burdon",
    tr: "Dem sesini başlat", uk: "Увімкнути бурдон", ur: "ڈروون شروع کریں", ar: "تشغيل النغمة المستمرة"
  });
  const stopLabel = tr("Bordun stoppen", "Stop Drone", {
    fr: "Arrêter le bourdon", es: "Detener bordón", it: "Ferma bordone", pl: "Zatrzymaj burdon",
    tr: "Dem sesini durdur", uk: "Зупинити бурдон", ur: "ڈروون روکیں", ar: "إيقاف النغمة المستمرة"
  });

  container.innerHTML = `
    <section class="k-card drone-card">
      <div class="drone-hero${running ? " is-playing" : ""}">
        <div class="drone-hero-top">
          <span class="k-card-tag tag-sage">${tr("Stimmton & Bordun", "Reference Tone & Drone", {
            fr: "Diapason & Bourdon", es: "Tono de referencia y Bordón", it: "Nota di riferimento e Bordone",
            pl: "Kamerton i Burdon", tr: "Referans Sesi & Dem", uk: "Камертон і Бурдон",
            ur: "حوالہ سُر اور ڈروون", ar: "نغمة مرجعية وبوردون"
          })}</span>
          <div class="drone-a4-stepper" aria-label="${escapeHtml(tr("Kammerton A4", "Reference Pitch A4", {
            fr: "Diapason La4", es: "Afinación La4", it: "Diapason La4", pl: "Strój A4",
            tr: "Referans A4", uk: "Камертон A4", ur: "حوالہ پِچ A4", ar: "التردد المرجعي A4"
          }))}">
            <button type="button" class="drone-a4-btn" id="droneA4DownBtn" aria-label="${escapeHtml(tr("Kammerton −1 Hz", "Reference pitch −1 Hz", {
              fr: "Diapason −1 Hz", es: "Afinación −1 Hz", it: "Diapason −1 Hz", pl: "Strój −1 Hz",
              tr: "Referans −1 Hz", uk: "Камертон −1 Гц", ur: "پِچ −1 Hz", ar: "التردد −1 هرتز"
            }))}">−</button>
            <span class="drone-a4-val" dir="ltr">A4 = ${a4Hz} Hz</span>
            <button type="button" class="drone-a4-btn" id="droneA4UpBtn" aria-label="${escapeHtml(tr("Kammerton +1 Hz", "Reference pitch +1 Hz", {
              fr: "Diapason +1 Hz", es: "Afinación +1 Hz", it: "Diapason +1 Hz", pl: "Strój +1 Hz",
              tr: "Referans +1 Hz", uk: "Камертон +1 Гц", ur: "پِچ +1 Hz", ar: "التردد +1 هرتز"
            }))}">+</button>
          </div>
        </div>

        <div class="drone-readout-row">
          <div class="drone-note-display">
            <strong class="drone-main-note" dir="ltr">${escapeHtml(readout.rootName)}</strong>
            <div class="drone-freq-pills">
              ${readout.items.map(item => `
                <span class="drone-freq-pill" dir="ltr">
                  <strong>${escapeHtml(item.label)}</strong> · ${escapeHtml(formatDroneHz(item.hz))}
                  ${item.tag === "5 (3:2)" ? `<small>3:2</small>` : ""}
                </span>
              `).join("")}
            </div>
          </div>

          <button type="button" id="droneToggleBtn" class="drone-play-btn${running ? " is-active" : ""}" aria-pressed="${running}">
            <span class="drone-play-dot" aria-hidden="true"></span>
            <span>${running ? stopLabel : startLabel}</span>
          </button>
        </div>
      </div>

      <!-- 12 Grundtöne -->
      <div class="drone-control-group">
        <div class="drone-control-label">${tr("Grundton", "Root Note", {
          fr: "Fondamentale", es: "Tónica", it: "Fondamentale", pl: "Dźwięk podstawowy",
          tr: "Kök Ses", uk: "Основний тон", ur: "بنیادی سُر", ar: "النغمة الأساسية"
        })}</div>
        <div class="drone-note-grid" role="radiogroup" aria-label="${escapeHtml(tr("Grundton wählen", "Choose root note", {
          fr: "Choisir la fondamentale", es: "Elegir tónica", it: "Scegli la fondamentale",
          pl: "Wybierz dźwięk podstawowy", tr: "Kök ses seç", uk: "Виберіть основний тон",
          ur: "بنیادی سُر چنیں", ar: "اختر النغمة الأساسية"
        }))}">
          ${DRONE_PITCH_CLASSES.map(item => {
            const active = item.pc === ds.pc;
            const lbl = formatDronePitchClass(item.pc);
            return `
              <button type="button"
                      class="drone-note-btn${active ? " active" : ""}"
                      data-drone-pc="${item.pc}"
                      role="radio"
                      aria-checked="${active}"
                      dir="ltr">${escapeHtml(lbl)}</button>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Oktave & Klangfarbe -->
      <div class="drone-two-col">
        <div class="drone-control-group">
          <div class="drone-control-label">${tr("Oktave", "Octave", {
            fr: "Octave", es: "Octava", it: "Ottava", pl: "Oktawa",
            tr: "Oktav", uk: "Октава", ur: "آکٹیو", ar: "الأوكتاف"
          })}</div>
          <div class="drone-pill-row">
            ${DRONE_OCTAVES.map(oct => `
              <button type="button"
                      class="drone-pill-btn${oct === ds.octave ? " active" : ""}"
                      data-drone-oct="${oct}"
                      aria-pressed="${oct === ds.octave}"
                      dir="ltr">${escapeHtml(formatDronePitchClass(ds.pc))}${oct}</button>
            `).join("")}
          </div>
        </div>

        <div class="drone-control-group">
          <div class="drone-control-label">${tr("Klangfarbe", "Timbre", {
            fr: "Timbre", es: "Timbre", it: "Timbro", pl: "Barwa",
            tr: "Tını", uk: "Тембр", ur: "آواز کا رنگ", ar: "لون الصوت"
          })}</div>
          <div class="drone-pill-row">
            ${timbreOptions.map(opt => `
              <button type="button"
                      class="drone-pill-btn${opt.id === ds.timbre ? " active" : ""}"
                      data-drone-timbre="${opt.id}"
                      aria-pressed="${opt.id === ds.timbre}">${escapeHtml(opt.label)}</button>
            `).join("")}
          </div>
        </div>
      </div>

      <!-- Schichtung / Voicing -->
      <div class="drone-control-group">
        <div class="drone-control-label">${tr("Schichtung (Voicing)", "Voicing", {
          fr: "Empilement (Voicing)", es: "Disposición (Voicing)", it: "Disposizione (Voicing)",
          pl: "Układ dźwięków", tr: "Ses katmanı", uk: "Склад бурдону",
          ur: "سُروں کی تہہ", ar: "توزيع النغمات"
        })}</div>
        <div class="drone-pill-row">
          ${voicingOptions.map(opt => `
            <button type="button"
                    class="drone-pill-btn${opt.id === ds.voicing ? " active" : ""}"
                    data-drone-voicing="${opt.id}"
                    aria-pressed="${opt.id === ds.voicing}">${escapeHtml(opt.label)}</button>
          `).join("")}
        </div>
      </div>

      <!-- Lautstärke -->
      <div class="drone-control-group">
        <div class="drone-vol-head">
          <label class="drone-control-label" for="droneVolumeSlider">${tr("Bordun-Lautstärke", "Drone Volume", {
            fr: "Volume du bourdon", es: "Volumen del bordón", it: "Volume del bordone",
            pl: "Głośność burdonu", tr: "Dem sesi seviyesi", uk: "Гучність бурдону",
            ur: "ڈروون والیوم", ar: "مستوى صوت البوردون"
          })}</label>
          <span id="droneVolumeVal" class="drone-vol-val" dir="ltr">${volPct} %</span>
        </div>
        <input type="range" id="droneVolumeSlider" class="drone-vol-slider" min="10" max="100" step="1" value="${volPct}" />
      </div>
    </section>

    <section class="k-card drone-tip-card">
      <p class="drone-tip-text">${tr(
        "<strong>Übe-Tipp:</strong> Lass den Bordun auf <strong>Grundton + Quinte (reine 3:2-Quinte)</strong> laufen und singe oder spiele langsam Tonleitern, Modi (z. B. Dorisch oder Lydisch) oder Zielintervalle darüber. Sobald dein Ton exakt rein schwingt, verschwindet jede Schwebung.",
        "<strong>Practice Tip:</strong> Run the drone on <strong>Root + Fifth (pure 3:2 just fifth)</strong> and slowly sing or play scales, modes (such as Dorian or Lydian), or target intervals above it. When your pitch locks in purely, any beating disappears.",
        {
          fr: "<strong>Astuce :</strong> Laissez tourner le bourdon sur <strong>Fondamentale + Quinte (quinte juste 3:2)</strong> et chantez ou jouez lentement des gammes, des modes (dorien, lydien…) ou des intervalles par-dessus. Quand la justesse est parfaite, tout battement disparaît.",
          es: "<strong>Consejo:</strong> Deja sonar el bordón en <strong>Tónica + Quinta (quinta justa 3:2)</strong> y canta o toca despacio escalas, modos (dórico, lidio…) o intervalos encima. Cuando la afinación encaja, desaparece cualquier batimiento.",
          it: "<strong>Consiglio:</strong> Lascia suonare il bordone su <strong>Fondamentale + Quinta (quinta giusta 3:2)</strong> e canta o suona lentamente scale, modi (dorico, lidio…) o intervalli sopra. Quando l’intonazione è pura, ogni battimento scompare.",
          pl: "<strong>Wskazówka:</strong> Uruchom burdon na <strong>Prymie + Kwincie (czysta kwinta 3:2)</strong> i powoli śpiewaj lub graj nad nim skale, mody (np. dorycki, lidyjski) albo interwały. Gdy strój jest idealnie czysty, zanika wszelkie dudnienie.",
          tr: "<strong>Çalışma ipucu:</strong> Dem sesini <strong>Kök + Beşli (tam 3:2 beşli)</strong> üzerinde açıp üstüne yavaşça gamlar, modlar (Doryen, Lidyen gibi) veya aralıklar söyleyip çal. Entonasyon tam oturduğunda dalgalanma kaybolur.",
          uk: "<strong>Порада для занять:</strong> Увімкніть бурдон на <strong>Основний тон + Квінта (чиста квінта 3:2)</strong> і повільно співайте чи грайте зверху гами, лади (дорійський, лідійський) або інтервали. Коли інтонація стає чистою, биття зникає.",
          ur: "<strong>مشق کا مشورہ:</strong> ڈروون کو <strong>بنیادی سُر + ففتھ (خالص 3:2 ففتھ)</strong> پر چلائیں اور اس کے اوپر آہستہ آہستہ اسکیلز، موڈز یا انٹرولز گائیں یا بجائیں۔ جب سُر بالکل ٹھیک بیٹھتا ہے تو لرزش ختم ہو جاتی ہے۔",
          ar: "<strong>نصيحة للتدريب:</strong> شغّل البوردون على <strong>القرار + الخامسة (خامسة نقية 3:2)</strong> وغنِّ أو اعزف ببطء سلالم أو مقامات (مثل الدوريان أو الليديان) أو مسافات فوقه. عندما يستقر النغم بدقة، يختفي أي تذبذب."
        }
      )}</p>
    </section>
  `;

  bindDroneViewEvents(container);
}

function bindDroneViewEvents(container) {
  const ds = getDroneState();

  container.querySelector("#droneToggleBtn")?.addEventListener("click", () => {
    toggleDronePlayback();
  });

  container.querySelector("#droneA4DownBtn")?.addEventListener("click", () => {
    stepDroneA4Hz(-1);
  });

  container.querySelector("#droneA4UpBtn")?.addEventListener("click", () => {
    stepDroneA4Hz(1);
  });

  container.querySelectorAll("[data-drone-pc]").forEach(btn => {
    btn.addEventListener("click", () => {
      const nextPc = parseInt(btn.dataset.dronePc || "0", 10);
      if (ds.pc === nextPc) return;
      ds.pc = nextPc;
      if (typeof audioEngine !== "undefined" && audioEngine.isDroneGeneratorRunning?.()) {
        restartDroneWithCurrentState();
      }
      renderDroneView();
    });
  });

  container.querySelectorAll("[data-drone-oct]").forEach(btn => {
    btn.addEventListener("click", () => {
      const nextOct = parseInt(btn.dataset.droneOct || "3", 10);
      if (ds.octave === nextOct) return;
      ds.octave = nextOct;
      if (typeof audioEngine !== "undefined" && audioEngine.isDroneGeneratorRunning?.()) {
        restartDroneWithCurrentState();
      }
      renderDroneView();
    });
  });

  container.querySelectorAll("[data-drone-timbre]").forEach(btn => {
    btn.addEventListener("click", () => {
      const nextTimbre = btn.dataset.droneTimbre || "strings";
      if (ds.timbre === nextTimbre) return;
      ds.timbre = nextTimbre;
      if (typeof audioEngine !== "undefined" && audioEngine.isDroneGeneratorRunning?.()) {
        restartDroneWithCurrentState();
      }
      renderDroneView();
    });
  });

  container.querySelectorAll("[data-drone-voicing]").forEach(btn => {
    btn.addEventListener("click", () => {
      const nextVoicing = btn.dataset.droneVoicing || "fifth";
      if (ds.voicing === nextVoicing) return;
      ds.voicing = nextVoicing;
      if (typeof audioEngine !== "undefined" && audioEngine.isDroneGeneratorRunning?.()) {
        restartDroneWithCurrentState();
      }
      renderDroneView();
    });
  });

  const slider = container.querySelector("#droneVolumeSlider");
  const valEl = container.querySelector("#droneVolumeVal");
  slider?.addEventListener("input", () => {
    const pct = Math.max(10, Math.min(100, parseInt(slider.value, 10) || 65));
    ds.volume = pct / 100;
    if (valEl) valEl.textContent = `${pct} %`;
    if (typeof audioEngine !== "undefined" && audioEngine.isDroneGeneratorRunning?.()) {
      audioEngine.setDroneGeneratorVolume(ds.volume);
    }
  });
}

function openDroneView(returnView = "tools") {
  state.droneReturnView = returnView;
  switchView("drone");
}
