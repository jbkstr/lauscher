/**
 * Lauscher • Farbdesigner für eigene Themes & WCAG-Kontrastbericht
 *
 * Enthält Theme-Vorlagen, Platzverwaltung, Live-Vorschau, Farbwähler-Sync und
 * Kontrastprüfung im Konto-Blatt. Wird direkt nach js/profile.js geladen.
 */

"use strict";

// Startvorlage für einen leeren Theme-Platz: passend zum aktiven Theme UND zum gerade sichtbaren Hell/Dunkel-Modus.
// Sonst würde die Live-Vorschau eine helle Vorlage über ein dunkles Theme legen und die App sprünge auf hell,
// während in den Einstellungen weiter „Dunkel“ aktiv ist.
function getCustomThemeStartTemplateKey() {
  const theme = state.settings.theme;
  if (theme === "metal") return "metal-dark";
  const customEntry = typeof getCustomThemeEntry === "function" ? getCustomThemeEntry(theme) : null;
  const isDark = customEntry
    ? Boolean(customEntry.isDark)
    : (theme === "mitternacht" || theme === "klangkosmos" || resolveEffectiveAppearance(state.settings.appearance) === "dark");
  const base = ["morgentau", "abenddaemmerung", "ambient", "tuttifrutti"].includes(theme) ? theme : "waldlichtung";
  return `${base}-${isDark ? "dark" : "light"}`;
}

function getThemeEditorTemplateColors(templateKey) {
  const tpl = CUSTOM_THEME_TEMPLATES[templateKey] || CUSTOM_THEME_TEMPLATES["waldlichtung-light"];
  return sanitizeCustomThemeColors(tpl);
}

function getCustomThemeSlotLabel(slotIndex) {
  return tf("Platz {n}", "Slot {n}", { n: (Number(slotIndex) || 0) + 1 });
}

// Nur wenn dauerhafter Browser-Speicher fehlt (im Farb-Editor); sonst ist alles wie gewohnt lokal gesichert
function renderCustomThemeStorageHint() {
  const el = document.getElementById("customThemeStorageHint");
  if (!el) return;
  const writable = isCustomThemeStorageWritable();
  el.classList.toggle("hidden", writable);
  el.textContent = writable
    ? ""
    : tr(
        "Hinweis: Dauerhafter Browser-Speicher ist hier eingeschränkt – deine 3 Themes gelten für diese Sitzung (über .json unten sicherbar).",
        "Note: Persistent browser storage is restricted here — your 3 custom themes stay active for this session (back up via .json below)."
      );
}

// Drei Plätze als gleich große Kacheln: belegt = Farbtupfer + Name (Antippen bearbeitet), frei = „+“
function renderCustomThemeSlots() {
  const listEl = document.getElementById("spaceCustomThemeSlots");
  if (!listEl) return;

  const slots = Array.isArray(state.profile?.customThemes) ? state.profile.customThemes : [null, null, null];
  const activeTheme = state.settings.theme;

  listEl.innerHTML = CUSTOM_THEME_SLOT_IDS.map((slotId, idx) => {
    const entry = slots[idx];
    const slotBadge = getCustomThemeSlotLabel(idx);
    if (!entry) {
      const aria = `${slotBadge}: ${tr("Freier Speicherplatz", "Empty Save Slot")} – ${tr("+ Gestalten", "+ Design")}`;
      return `
        <button type="button" class="custom-theme-tile is-empty" data-edit-custom-slot="${idx}" aria-label="${escapeHtml(aria)}">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
          <span class="custom-theme-tile-meta">${escapeHtml(slotBadge)}</span>
        </button>
      `;
    }

    const isActive = activeTheme === entry.id;
    const sw = (entry.paletteMeta?.swatches || [entry.colors.bgBase, entry.colors.sage, entry.colors.peach, entry.colors.lilac]).slice(0, 3);
    const meta = isActive ? `${slotBadge} · ${tr("Aktiv", "Active")}` : slotBadge;
    return `
      <button type="button" class="custom-theme-tile is-filled${isActive ? " is-active" : ""}" data-edit-custom-slot="${idx}" aria-label="${escapeHtml(`${tr("Theme bearbeiten", "Edit theme")}: ${entry.name} (${meta})`)}">
        <span class="custom-theme-tile-swatches" aria-hidden="true">
          ${sw.map(col => `<span class="swatch-dot swatch-dot-checker"><span class="swatch-dot-fill" style="background:${escapeHtml(col)};"></span></span>`).join("")}
        </span>
        <span class="custom-theme-tile-text">
          <span class="custom-theme-tile-name">${escapeHtml(entry.name)}</span>
          <span class="custom-theme-tile-meta">${escapeHtml(meta)}</span>
        </span>
      </button>
    `;
  }).join("");

  listEl.querySelectorAll("[data-edit-custom-slot]").forEach(btn => {
    btn.addEventListener("click", () => {
      openCustomThemeEditor(parseInt(btn.dataset.editCustomSlot, 10) || 0);
    });
  });
}

function renderSettingsCustomThemes() {
  const wrap = document.getElementById("settingsCustomThemeList");
  const outerWrap = document.getElementById("settingsCustomThemeWrap");
  if (!wrap) return;
  const slots = Array.isArray(state.profile?.customThemes) ? state.profile.customThemes : [];
  const saved = slots.filter(Boolean);
  if (saved.length === 0) {
    wrap.classList.add("hidden");
    outerWrap?.classList.add("hidden");
    wrap.innerHTML = "";
    return;
  }

  wrap.classList.remove("hidden");
  outerWrap?.classList.remove("hidden");
  const activeTheme = state.settings.theme;
  wrap.innerHTML = saved.map(entry => {
    const isSel = activeTheme === entry.id;
    const sw = entry.paletteMeta?.swatches || [entry.colors.bgBase, entry.colors.sage, entry.colors.peach, entry.colors.lilac];
    return `
      <button class="theme-preview-item settings-theme-card ${isSel ? "active" : ""}" type="button" data-theme-choice="${escapeHtml(entry.id)}" aria-pressed="${String(isSel)}">
        <div class="settings-theme-top">
          <div class="theme-swatches">
            ${sw.map((col, sIdx) => `<span class="swatch-dot swatch-dot-checker"><span class="swatch-dot-fill" data-swatch="${sIdx}" style="background:${escapeHtml(col)};"></span></span>`).join("")}
          </div>
          <span class="settings-theme-check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></span>
        </div>
        <div class="theme-info">
          <span class="theme-name">${escapeHtml(entry.name)}</span>
          <span class="theme-status">${isSel ? tr("Aktiv", "Active") : escapeHtml(getCustomThemeSlotLabel(entry.slotIndex))}</span>
        </div>
      </button>
    `;
  }).join("");

  wrap.querySelectorAll("[data-theme-choice]").forEach(btn => {
    btn.addEventListener("click", () => setThemePreference(btn.dataset.themeChoice));
  });
}

function applyCustomThemeDraftPreview() {
  const ed = state.customThemeEditor;
  if (!ed?.open || !ed.livePreview) return;
  const built = buildDerivedCustomThemeVars(ed.colors);
  applyCustomThemeCssVars(built);
  if (typeof document !== "undefined" && document.documentElement) {
    document.documentElement.setAttribute("data-theme", CUSTOM_THEME_SLOT_IDS[ed.slotIndex] || "custom_1");
    document.documentElement.setAttribute("data-appearance", built.isDark ? "dark" : "light");
  }
  const metaEl = typeof document !== "undefined" ? document.getElementById("metaThemeColor") : null;
  if (metaEl && built.metaBg) {
    metaEl.setAttribute("content", built.metaBg);
  }
}

function renderCustomThemeMiniPreview() {
  const wrap = document.getElementById("customThemeMiniPreview");
  if (!wrap) return;
  const ed = state.customThemeEditor;
  const built = buildDerivedCustomThemeVars(ed.colors);
  const v = built.cssVars;
  const previewName = (ed.name || "").trim() || tr("Vorschau", "Preview", { fr: "Aperçu", it: "Anteprima", da: "Forhåndsvisning", no: "Forhåndsvisning", tr: "Önizleme", ar: "معاينة" });

  wrap.style.backgroundColor = v["--bg-base"];
  wrap.style.borderColor = v["--border-strong"];

  wrap.innerHTML = `
    <div class="theme-mini-card" style="background:${escapeHtml(v["--surface-white"])};border:1px solid ${escapeHtml(v["--border-soft"])};">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
        <strong style="font-size:0.8rem;color:${escapeHtml(v["--raccoon-dark"])};">${escapeHtml(previewName)}</strong>
        <span style="font-size:0.68rem;color:${escapeHtml(v["--raccoon-mid"])};">${tr("Live-Vorschau", "Live Preview", { fr: "Aperçu en direct", it: "Anteprima dal vivo", da: "Forhåndsvisning i realtid", no: "Forhåndsvisning i sanntid", tr: "Canlı önizleme", ar: "معاينة مباشرة" })}</span>
      </div>
      <div class="theme-mini-badges">
        <span class="theme-mini-pill" style="background:${escapeHtml(v["--sage"])};color:${escapeHtml(v["--sage-strong"])};">${tr("Tonika / Salbei", "Tonic / Sage")}</span>
        <span class="theme-mini-pill" style="background:${escapeHtml(v["--peach"])};color:${escapeHtml(v["--peach-strong"])};">${tr("Dominante", "Dominant")}</span>
        <span class="theme-mini-pill" style="background:${escapeHtml(v["--lilac"])};color:${escapeHtml(v["--lilac-strong"])};">${tr("Moll / Klang", "Minor / Color")}</span>
      </div>
      <div class="theme-mini-badges">
        <span class="theme-mini-pill" style="background:${escapeHtml(v["--surface-warm"])};color:${escapeHtml(v["--status-ok-text"])};border:1px solid ${escapeHtml(v["--status-ok"])};">✓ ${tr("OK", "OK")}</span>
        <span class="theme-mini-pill" style="background:${escapeHtml(v["--surface-warm"])};color:${escapeHtml(v["--status-warn-text"])};border:1px solid ${escapeHtml(v["--status-warn"])};">! ${tr("Warnung", "Warn")}</span>
        <span class="theme-mini-pill" style="background:${escapeHtml(v["--surface-warm"])};color:${escapeHtml(v["--status-err-text"])};border:1px solid ${escapeHtml(v["--status-err"])};">✕ ${tr("Fehler", "Err")}</span>
      </div>
    </div>
  `;
  renderCustomThemeContrastReport(built.contrastReport);
}

// Kontrastverhältnis in Landesschreibweise, z. B. „4,5:1“
function formatContrastRatioLabel(ratio) {
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  const num = (Math.floor(Math.max(1, Number(ratio) || 1) * 10) / 10).toFixed(1);
  return `${["en", "ur", "ar", "ja", "ko"].includes(lang) ? num : num.replace(".", ",")}:1`;
}

// Lesbarkeit im Farb-Editor: Haupttext (gewählte Farbe), Nebentext & Statustexte (automatisch geschützt)
function renderCustomThemeContrastReport(report) {
  const wrap = document.getElementById("customThemeContrastReport");
  if (!wrap) return;
  if (!report) {
    wrap.innerHTML = "";
    return;
  }
  const minRatio = typeof CUSTOM_THEME_MIN_TEXT_CONTRAST === "number" ? CUSTOM_THEME_MIN_TEXT_CONTRAST : 4.5;
  const stateText = {
    ok: tr("gut lesbar", "easy to read", {
      fr: "bien lisible", es: "fácil de leer", it: "ben leggibile", nl: "goed leesbaar", da: "godt læsbar", no: "godt lesbar", pl: "dobrze czytelny", cs: "dobře čitelné",
      tr: "kolay okunur", uk: "добре читається", ur: "واضح", ar: "سهل القراءة", sv: "lätt att läsa", el: "ευανάγνωστο", fi: "helppolukuinen", pt: "fácil de ler", ja: "読みやすい", ko: "잘 보여요", hu: "jól olvasható"
    }),
    adjusted: tr("angepasst", "adjusted", {
      fr: "ajusté", es: "ajustado", it: "regolato", nl: "aangepast", da: "tilpasset", no: "tilpasset", pl: "dopasowany", cs: "upraveno",
      tr: "ayarlandı", uk: "скориговано", ur: "درست کیا گیا", ar: "معدّل", sv: "anpassad", el: "προσαρμοσμένο", fi: "mukautettu", pt: "ajustado", ja: "自動調整", ko: "조정됨", hu: "igazítva"
    }),
    low: tr("schwer lesbar", "hard to read", {
      fr: "peu lisible", es: "difícil de leer", it: "poco leggibile", nl: "moeilijk leesbaar", da: "svært at læse", no: "vanskelig å lese", pl: "słabo czytelny", cs: "špatně čitelné",
      tr: "zor okunur", uk: "важко читати", ur: "پڑھنا مشکل", ar: "صعب القراءة", sv: "svår att läsa", el: "δυσανάγνωστο", fi: "vaikealukuinen", pt: "difícil de ler", ja: "読みにくい", ko: "잘 안 보여요", hu: "nehezen olvasható"
    })
  };
  const rows = [
    {
      label: tr("Haupttext", "Main text", {
        fr: "Texte principal", es: "Texto principal", it: "Testo principale", nl: "Hoofdtekst", da: "Hovedtekst", no: "Hovedtekst", pl: "Tekst główny", cs: "Hlavní text",
        tr: "Ana metin", uk: "Основний текст", ur: "مرکزی متن", ar: "النص الرئيسي", sv: "Huvudtext", el: "Κύριο κείμενο", fi: "Pääteksti", pt: "Texto principal", ja: "本文", ko: "본문", hu: "Fő szöveg"
      }),
      part: report.mainText
    },
    { label: tr("Nebentext", "Secondary text"), part: report.secondaryText },
    {
      label: tr("Statustexte", "Status text", {
        fr: "Textes d’état", es: "Textos de estado", it: "Testi di stato", nl: "Statusteksten", da: "Statustekster", no: "Statustekster", pl: "Teksty statusu", cs: "Stavové texty",
        tr: "Durum metinleri", uk: "Тексти стану", ur: "حالت کے متن", ar: "نصوص الحالة", sv: "Statustexter", el: "Κείμενα κατάστασης", fi: "Tilatekstit", pt: "Textos de status", ja: "状態の文字", ko: "상태 표시", hu: "Állapotszövegek"
      }),
      part: report.statusText
    }
  ].map(row => {
    const ratio = Number(row.part?.ratio) || 1;
    const state = ratio < minRatio ? "low" : (row.part?.adjusted ? "adjusted" : "ok");
    return { ...row, ratio, state };
  });
  const anyAdjusted = rows.some(r => r.state === "adjusted");
  const mainLow = rows[0].state === "low";
  const notes = [];
  if (mainLow) {
    notes.push(tr(
      "Der Haupttext hebt sich kaum vom Hintergrund ab – wähle eine dunklere oder hellere Farbe.",
      "Main text barely stands out from the background – pick a darker or lighter color.",
      {
        fr: "Le texte principal se distingue à peine du fond – choisis une couleur plus foncée ou plus claire.",
        es: "El texto principal apenas se distingue del fondo: elige un color más oscuro o más claro.",
        it: "Il testo principale si distingue appena dallo sfondo: scegli un colore più scuro o più chiaro.", nl: "De hoofdtekst steekt nauwelijks af tegen de achtergrond – kies een donkerdere of lichtere kleur.",
        da: "Hovedteksten skiller sig knapt fra baggrunden – vælg en mørkere eller lysere farve.",
        no: "Hovedteksten skiller seg knapt fra bakgrunnen – velg en mørkere eller lysere farge.",
        pl: "Tekst główny ledwo odróżnia się od tła – wybierz ciemniejszy lub jaśniejszy kolor.",
        cs: "Hlavní text se od pozadí skoro neodlišuje – zvol tmavší nebo světlejší barvu.",
        tr: "Ana metin arka plandan zor ayırt ediliyor – daha koyu veya daha açık bir renk seç.",
        uk: "Основний текст ледве вирізняється на тлі – обери темніший або світліший колір.",
        ur: "مرکزی متن پس منظر سے مشکل سے الگ دکھائی دیتا ہے – گہرا یا ہلکا رنگ چنیں۔",
        ar: "النص الرئيسي بالكاد يظهر على الخلفية – اختر لونًا أغمق أو أفتح.",
        sv: "Huvudtexten syns knappt mot bakgrunden – välj en mörkare eller ljusare färg.",
        el: "Το κύριο κείμενο μόλις ξεχωρίζει από το φόντο. Διάλεξε πιο σκούρο ή πιο ανοιχτό χρώμα.",
        fi: "Pääteksti erottuu taustasta huonosti – valitse tummempi tai vaaleampi väri.",
        pt: "O texto principal quase não se destaca do fundo. Escolha uma cor mais escura ou mais clara.",
        ja: "本文が背景に埋もれています。もっと濃い色か、明るい色を選んでください。",
        ko: "본문이 배경과 거의 구별되지 않아요. 더 어둡거나 더 밝은 색을 고르세요.",
        hu: "A fő szöveg alig válik el a háttértől – válassz sötétebb vagy világosabb színt."
      }
    ));
  }
  if (anyAdjusted) {
    notes.push(tr(
      "Schriftfarben mit zu wenig Kontrast passt Lauscher automatisch an, damit Texte lesbar bleiben. Flächen behalten deine Farbe.",
      "Lauscher automatically adjusts text colors with too little contrast so text stays readable. Fills keep your color.",
      {
        fr: "Lauscher ajuste automatiquement les couleurs de texte trop peu contrastées pour qu’elles restent lisibles. Les surfaces gardent ta couleur.",
        es: "Lauscher ajusta automáticamente los colores de texto con poco contraste para que sigan siendo legibles. Las superficies conservan tu color.",
        it: "Lauscher regola automaticamente i colori del testo con poco contrasto, così resta leggibile. Le superfici mantengono il tuo colore.", nl: "Tekstkleuren met te weinig contrast past Lauscher automatisch aan, zodat teksten leesbaar blijven. Vlakken behouden jouw kleur.",
        da: "Lauscher tilpasser automatisk tekstfarver med for lav kontrast så teksten forbliver læsbar. Felterne beholder den farve, du har valgt.",
        no: "Lauscher tilpasser automatisk tekstfarger med for lav kontrast slik at teksten forblir lesbar. Flatene beholder fargen din.",
        pl: "Lauscher automatycznie dopasowuje kolory tekstu o zbyt małym kontraście, aby pozostał czytelny. Powierzchnie zachowują twój kolor.",
        cs: "Barvy písma s příliš malým kontrastem Lauscher automaticky upraví, aby texty zůstaly čitelné. Plochy si nechají tvou barvu.",
        tr: "Lauscher, kontrastı düşük metin renklerini okunur kalsın diye otomatik olarak ayarlar. Yüzeyler senin rengini korur.",
        uk: "Lauscher автоматично коригує кольори тексту із замалим контрастом, щоб текст залишався читабельним. Поверхні зберігають твій колір.",
        ur: "Lauscher کم کنٹراسٹ والے متن کے رنگ خود بخود درست کرتا ہے تاکہ متن پڑھنے کے قابل رہے۔ سطحیں تمہارا رنگ برقرار رکھتی ہیں۔",
        ar: "يضبط Lauscher تلقائيًا ألوان النص ذات التباين المنخفض لتبقى مقروءة. تحتفظ الأسطح بلونك.",
        sv: "Lauscher justerar automatiskt textfärger med för låg kontrast så att texten går att läsa. Ytorna behåller din färg.",
        el: "Ο Lauscher προσαρμόζει αυτόματα τα χρώματα κειμένου με μικρή αντίθεση, ώστε να διαβάζονται. Οι επιφάνειες κρατούν το χρώμα σου.",
        fi: "Lauscher säätää liian heikosti erottuvia tekstivärejä automaattisesti, jotta teksti pysyy luettavana. Täyttövärit pysyvät valitsemissasi väreissä.",
        pt: "O Lauscher ajusta automaticamente cores de texto com pouco contraste para manter a leitura fácil. As superfícies mantêm a sua cor.",
        ja: "コントラストが足りない文字色は、Lauscherが読みやすいように自動で調整します。塗りの色はそのままです。",
        ko: "대비가 부족한 글자색은 읽기 쉽도록 Lauscher가 자동으로 조정해요. 배경 면의 색은 그대로예요.",
        hu: "A túl kevés kontrasztú betűszíneket a Lauscher magától igazítja, hogy a szövegek olvashatók maradjanak. A felületek megtartják a választott színt."
      }
    ));
  }
  const heading = tr("Lesbarkeit", "Readability", {
    fr: "Lisibilité", es: "Legibilidad", it: "Leggibilità", nl: "Leesbaarheid", da: "Læsbarhed", no: "Lesbarhet", pl: "Czytelność", cs: "Čitelnost",
    tr: "Okunabilirlik", uk: "Читабельність", ur: "پڑھنے میں آسانی", ar: "سهولة القراءة", sv: "Läsbarhet", el: "Αναγνωσιμότητα", fi: "Luettavuus", pt: "Legibilidade", ja: "読みやすさ", ko: "읽기 쉬운 정도", hu: "Olvashatóság"
  });
  wrap.innerHTML = `
    <div class="theme-contrast-head">${escapeHtml(heading)}</div>
    <ul class="theme-contrast-list">
      ${rows.map(r => `
        <li class="theme-contrast-item is-${r.state}">
          <span class="theme-contrast-label">${escapeHtml(r.label)}</span>
          <bdi class="theme-contrast-ratio" dir="ltr">${escapeHtml(formatContrastRatioLabel(r.ratio))}</bdi>
          <span class="theme-contrast-state">${escapeHtml(stateText[r.state])}</span>
        </li>
      `).join("")}
    </ul>
    ${notes.map(n => `<p class="theme-contrast-note">${escapeHtml(n)}</p>`).join("")}
  `;
}

function rescueColorPickerToHost() {
  const pickerEl = document.getElementById("rgbaColorPicker");
  const hostEl = document.getElementById("customThemePickerHost");
  if (!pickerEl) return;
  pickerEl.classList?.add("hidden");
  if (hostEl && pickerEl.parentNode !== hostEl && typeof hostEl.appendChild === "function") {
    hostEl.appendChild(pickerEl);
  }
}

function syncActiveRoleDrawer() {
  const ed = state.customThemeEditor;
  const pickerEl = document.getElementById("rgbaColorPicker");
  const roleGrid = document.getElementById("customThemeRoleGrid");
  if (!pickerEl) return;

  roleGrid?.querySelectorAll?.("[data-role-item]")?.forEach(item => {
    const isAct = item.dataset?.roleItem === ed.activeRole;
    item.classList?.toggle("is-open", isAct);
  });
  roleGrid?.querySelectorAll?.("[data-theme-role]")?.forEach(btn => {
    const isAct = btn.dataset?.themeRole === ed.activeRole;
    btn.classList?.toggle("active", isAct);
    btn.setAttribute?.("aria-expanded", String(isAct));
  });

  if (!ed.activeRole) {
    rescueColorPickerToHost();
    return;
  }

  let targetDrawer = null;
  roleGrid?.querySelectorAll?.("[data-role-drawer]")?.forEach(dr => {
    if (dr.dataset?.roleDrawer === ed.activeRole) targetDrawer = dr;
  });
  if (targetDrawer && typeof targetDrawer.appendChild === "function" && pickerEl.parentNode !== targetDrawer) {
    targetDrawer.appendChild(pickerEl);
  }
  pickerEl.classList?.remove("hidden");
}

function syncColorPickerUI() {
  const ed = state.customThemeEditor;

  document.querySelectorAll("[data-theme-role]").forEach(chip => {
    const key = chip.dataset?.themeRole;
    chip.classList?.toggle("active", key === ed.activeRole);
    chip.setAttribute?.("aria-expanded", String(key === ed.activeRole));
    const dot = chip.querySelector?.(".theme-role-dot");
    if (dot?.style && ed.colors[key]) {
      dot.style.backgroundColor = ed.colors[key];
    }
    const valEl = chip.querySelector?.(".theme-role-val");
    if (valEl && ed.colors[key]) {
      valEl.textContent = ed.colors[key];
    }
  });

  if (!ed.activeRole) {
    renderCustomThemeMiniPreview();
    return;
  }

  const field = CUSTOM_THEME_COLOR_FIELDS.find(f => f.key === ed.activeRole) || CUSTOM_THEME_COLOR_FIELDS[0];
  const colorStr = ed.colors[field.key] || field.def;
  const rgba = parseCssColorToRgba(colorStr, field.def);
  const hsv = ed.pickerHsv || rgbToHsv(rgba);

  const roleNameEl = document.getElementById("cpActiveRoleName");
  if (roleNameEl) roleNameEl.textContent = tr(field.de, field.en);

  const swatchEl = document.getElementById("cpPreviewSwatch");
  if (swatchEl?.style) swatchEl.style.backgroundColor = rgbaToExplicitString(rgba);

  const rgbaReadout = document.getElementById("cpReadoutRgba");
  if (rgbaReadout) rgbaReadout.textContent = rgbaToExplicitString(rgba);

  const hexReadout = document.getElementById("cpReadoutHex");
  if (hexReadout) hexReadout.textContent = rgbaToHex(rgba, true);

  const nativeInput = document.getElementById("cpNativeColorInput");
  if (nativeInput) nativeInput.value = rgbaToHex(rgba, false);

  const svPad = document.getElementById("cpSvPad");
  if (svPad?.style) svPad.style.backgroundColor = `hsl(${hsv.h}, 100%, 50%)`;
  // Zwei Werte in einem Regler: aria-valuenow trägt die Sättigung, vorgelesen werden beide
  svPad?.setAttribute("aria-valuenow", String(Math.round(hsv.s)));
  svPad?.setAttribute("aria-valuetext", tf("Sättigung {s} %, Helligkeit {v} %", "Saturation {s}%, brightness {v}%", { s: Math.round(hsv.s), v: Math.round(hsv.v) }));

  const svThumb = document.getElementById("cpSvThumb");
  if (svThumb?.style) {
    svThumb.style.left = `${Math.max(0, Math.min(100, hsv.s))}%`;
    svThumb.style.top = `${100 - Math.max(0, Math.min(100, hsv.v))}%`;
    svThumb.style.backgroundColor = `rgb(${rgba.r}, ${rgba.g}, ${rgba.b})`;
  }

  const hueSlider = document.getElementById("cpHueSlider");
  const hueVal = document.getElementById("cpHueVal");
  if (hueSlider) hueSlider.value = String(hsv.h);
  if (hueVal) hueVal.textContent = `${hsv.h}°`;

  const rRange = document.getElementById("cpRangeR");
  const rNum = document.getElementById("cpNumR");
  const gRange = document.getElementById("cpRangeG");
  const gNum = document.getElementById("cpNumG");
  const bRange = document.getElementById("cpRangeB");
  const bNum = document.getElementById("cpNumB");
  const aRange = document.getElementById("cpRangeA");
  const aNum = document.getElementById("cpNumA");
  const aTrack = document.getElementById("cpAlphaTrackFill");

  if (rRange) {
    rRange.value = String(rgba.r);
    if (rRange.style) rRange.style.background = `linear-gradient(to right, rgb(0, ${rgba.g}, ${rgba.b}), rgb(255, ${rgba.g}, ${rgba.b}))`;
  }
  if (rNum) rNum.value = String(rgba.r);

  if (gRange) {
    gRange.value = String(rgba.g);
    if (gRange.style) gRange.style.background = `linear-gradient(to right, rgb(${rgba.r}, 0, ${rgba.b}), rgb(${rgba.r}, 255, ${rgba.b}))`;
  }
  if (gNum) gNum.value = String(rgba.g);

  if (bRange) {
    bRange.value = String(rgba.b);
    if (bRange.style) bRange.style.background = `linear-gradient(to right, rgb(${rgba.r}, ${rgba.g}, 0), rgb(${rgba.r}, ${rgba.g}, 255))`;
  }
  if (bNum) bNum.value = String(rgba.b);

  if (aRange) aRange.value = String(Math.round(rgba.a * 100));
  if (aNum) aNum.value = rgba.a.toFixed(2);
  if (aTrack?.style) {
    aTrack.style.background = `linear-gradient(to right, rgba(${rgba.r}, ${rgba.g}, ${rgba.b}, 0), rgba(${rgba.r}, ${rgba.g}, ${rgba.b}, 1))`;
  }

  renderCustomThemeMiniPreview();
}

function setCustomThemeRoleColorFromRgba(nextRgba, syncHsv = true) {
  const ed = state.customThemeEditor;
  if (!ed.activeRole) return;
  const rgba = {
    r: clampByte(nextRgba?.r),
    g: clampByte(nextRgba?.g),
    b: clampByte(nextRgba?.b),
    a: clampAlpha(nextRgba?.a)
  };
  ed.colors[ed.activeRole] = rgbaToCssString(rgba);
  if (syncHsv) {
    const computed = rgbToHsv(rgba);
    const keepHue = (rgba.r === rgba.g && rgba.g === rgba.b) ? (ed.pickerHsv?.h || 0) : computed.h;
    ed.pickerHsv = { h: keepHue, s: computed.s, v: computed.v };
  }
  syncColorPickerUI();
  if (ed.open && ed.livePreview) {
    applyCustomThemeDraftPreview();
  }
}

function toggleCustomThemeRole(roleKey) {
  const ed = state.customThemeEditor;
  if (!CUSTOM_THEME_COLOR_FIELDS.some(f => f.key === roleKey)) return;
  if (ed.activeRole === roleKey) {
    ed.activeRole = null;
    syncActiveRoleDrawer();
    return;
  }
  ed.activeRole = roleKey;
  const rgba = parseCssColorToRgba(ed.colors[roleKey]);
  ed.pickerHsv = rgbToHsv(rgba);
  syncActiveRoleDrawer();
  syncColorPickerUI();
}

function selectCustomThemeEditorSlot(slotIndex) {
  const idx = Math.max(0, Math.min(2, Number(slotIndex) || 0));
  const ed = state.customThemeEditor;
  ed.slotIndex = idx;
  ed.activeRole = null;
  const existing = state.profile?.customThemes?.[idx];
  if (existing) {
    ed.name = existing.name;
    ed.colors = sanitizeCustomThemeColors(existing.colors);
  } else {
    ed.name = tf("Eigenes Theme {n}", "Custom Theme {n}", { n: idx + 1 });
    ed.colors = getThemeEditorTemplateColors(getCustomThemeStartTemplateKey());
  }
  const activeRgba = parseCssColorToRgba(ed.colors.bgBase);
  ed.pickerHsv = rgbToHsv(activeRgba);
}

const CUSTOM_THEME_TEMPLATE_SPECS = [
  { key: "waldlichtung-light",    i18nKey: "space.tplForestLight",  fallback: "Folk • Hell" },
  { key: "waldlichtung-dark",     i18nKey: "space.tplForestDark",   fallback: "Folk • Dunkel" },
  { key: "morgentau-light",       i18nKey: "space.tplCoastLight",   fallback: "Klassik • Hell" },
  { key: "morgentau-dark",        i18nKey: "space.tplCoastDark",    fallback: "Klassik • Dunkel" },
  { key: "abenddaemmerung-light", i18nKey: "space.tplDuskLight",    fallback: "Jazz • Hell" },
  { key: "abenddaemmerung-dark",  i18nKey: "space.tplDuskDark",     fallback: "Jazz • Dunkel" },
  { key: "ambient-light",         i18nKey: "space.tplAmbientLight", fallback: "Ambient • Hell" },
  { key: "ambient-dark",          i18nKey: "space.tplAmbientDark",  fallback: "Ambient • Dunkel" },
  { key: "metal-dark",            i18nKey: "space.tplMetal",        fallback: "Metal • Dunkel" },
  { key: "tuttifrutti-light",     i18nKey: "space.tplTuttiFruttiLight", fallback: "Tutti Frutti • Hell" },
  { key: "tuttifrutti-dark",      i18nKey: "space.tplTuttiFruttiDark",  fallback: "Tutti Frutti • Dunkel" }
];
let _customThemeTemplateKey = CUSTOM_THEME_TEMPLATE_SPECS[0].key;

// Die Metal-Vorlage gibt es im Entdecker-Modus nicht
function getCustomThemeTemplateOptions() {
  const explorer = typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled();
  return CUSTOM_THEME_TEMPLATE_SPECS
    .filter(spec => !explorer || spec.key !== "metal-dark")
    .map(spec => ({ key: spec.key, label: getStaticI18nText(spec.i18nKey) || spec.fallback }));
}

function getSelectedCustomThemeTemplateKey() {
  const options = getCustomThemeTemplateOptions();
  return options.some(opt => opt.key === _customThemeTemplateKey) ? _customThemeTemplateKey : options[0].key;
}

function renderCustomThemeTemplateDropdown() {
  renderFieldDropdown({
    containerEl: document.getElementById("customThemeTemplateDropdown"),
    key: "field-theme-template",
    ariaLabelledBy: "customThemeTemplateLabel",
    options: getCustomThemeTemplateOptions(),
    selectedKey: getSelectedCustomThemeTemplateKey(),
    onSelect: (nextKey) => { _customThemeTemplateKey = nextKey; }
  });
}

function renderCustomThemeEditor() {
  const edEl = document.getElementById("customThemeEditor");
  if (!edEl) return;
  const ed = state.customThemeEditor;
  edEl.classList.toggle("hidden", !ed.open);
  if (!ed.open) {
    rescueColorPickerToHost();
    return;
  }

  document.querySelectorAll("[data-editor-slot]").forEach(btn => {
    const idx = parseInt(btn.dataset?.editorSlot, 10);
    setToggleActive(btn, idx === ed.slotIndex);
    btn.textContent = getCustomThemeSlotLabel(idx);
  });

  const nameInput = document.getElementById("customThemeNameInput");
  if (nameInput && nameInput.value !== ed.name) {
    nameInput.value = ed.name;
  }

  const liveChk = document.getElementById("customThemeLivePreviewChk");
  if (liveChk) liveChk.checked = Boolean(ed.livePreview);
  // Löschen nur für einen belegten Platz
  document.getElementById("customThemeDeleteBtn")?.classList.toggle("hidden", !state.profile?.customThemes?.[ed.slotIndex]);

  const roleGrid = document.getElementById("customThemeRoleGrid");
  if (roleGrid) {
    rescueColorPickerToHost();
    roleGrid.innerHTML = CUSTOM_THEME_COLOR_FIELDS.map(f => {
      const val = ed.colors[f.key] || f.def;
      const isAct = ed.activeRole === f.key;
      const label = tr(f.de, f.en);
      return `
        <div class="theme-role-item ${isAct ? "is-open" : ""}" data-role-item="${f.key}">
          <button type="button" class="theme-role-chip ${isAct ? "active" : ""}" data-theme-role="${f.key}" aria-expanded="${String(isAct)}">
            <span class="theme-role-dot-wrap swatch-dot-checker"><span class="swatch-dot-fill theme-role-dot" style="background:${escapeHtml(val)};"></span></span>
            <span class="theme-role-text">
              <span class="theme-role-label">${escapeHtml(label)}</span>
              <span class="theme-role-val">${escapeHtml(val)}</span>
            </span>
            <span class="theme-role-chevron" aria-hidden="true">▾</span>
          </button>
          <div class="theme-role-drawer" data-role-drawer="${f.key}"></div>
        </div>
      `;
    }).join("");

    let dragStartX = 0;
    let dragStartY = 0;
    let touchMoved = false;
    roleGrid.querySelectorAll("[data-theme-role]").forEach(btn => {
      btn.addEventListener("pointerdown", (e) => {
        dragStartX = e.clientX || 0;
        dragStartY = e.clientY || 0;
        touchMoved = false;
      });
      btn.addEventListener("pointermove", (e) => {
        if (Math.abs((e.clientX || 0) - dragStartX) > 8 || Math.abs((e.clientY || 0) - dragStartY) > 8) {
          touchMoved = true;
        }
      });
      btn.addEventListener("click", () => {
        if (touchMoved) {
          touchMoved = false;
          return;
        }
        toggleCustomThemeRole(btn.dataset.themeRole);
      });
    });
  }

  renderCustomThemeTemplateDropdown();
  syncActiveRoleDrawer();
  syncColorPickerUI();
  if (ed.livePreview) {
    applyCustomThemeDraftPreview();
  }
}

// Der Farb-Editor lebt im Konto-Blatt; Schließen des Blatts (auf jedem Weg) schließt auch den Editor
function openCustomThemeEditor(slotIndex = 0) {
  selectCustomThemeEditorSlot(slotIndex);
  state.customThemeEditor.open = true;
  renderCustomThemeEditor();
  openAccountSheet("theme");
}

function closeCustomThemeEditor(revertPreview = true) {
  state.customThemeEditor.open = false;
  state.customThemeEditor.activeRole = null;
  rescueColorPickerToHost();
  document.getElementById("customThemeEditor")?.classList.add("hidden");
  if (revertPreview) {
    applyThemeAndAppearance();
  }
  if (getAccountSheetKind() === "theme") closeAccountSheet();
}

function saveCustomThemeSlot() {
  const ed = state.customThemeEditor;
  const idx = Math.max(0, Math.min(2, Number(ed.slotIndex) || 0));
  const rawName = (document.getElementById("customThemeNameInput")?.value ?? ed.name).trim();
  const entry = sanitizeCustomThemeEntry({
    id: CUSTOM_THEME_SLOT_IDS[idx],
    name: rawName || tf("Eigenes Theme {n}", "Custom Theme {n}", { n: idx + 1 }),
    colors: ed.colors,
    updatedAt: Date.now()
  }, idx);

  if (!Array.isArray(state.profile.customThemes)) {
    state.profile.customThemes = [null, null, null];
  }
  state.profile.customThemes[idx] = entry;
  saveUserProfile(state.profile);
  ed.open = false;
  ed.activeRole = null;
  rescueColorPickerToHost();
  document.getElementById("customThemeEditor")?.classList.add("hidden");
  if (getAccountSheetKind() === "theme") closeAccountSheet();
  setThemePreference(entry.id);
  if (typeof recordAchievementEvent === "function") {
    recordAchievementEvent({ type: "personal-style" });
  }
  return entry;
}

function deleteCustomThemeSlot(slotIndex) {
  const idx = Math.max(0, Math.min(2, Number(slotIndex) || 0));
  if (!Array.isArray(state.profile.customThemes)) return;
  const removed = state.profile.customThemes[idx];
  if (!removed) return;
  state.profile.customThemes[idx] = null;
  saveUserProfile(state.profile);

  const deletedId = CUSTOM_THEME_SLOT_IDS[idx];
  const wasActive = state.settings.theme === deletedId;
  if (wasActive) {
    setThemePreference("waldlichtung");
  } else {
    renderCustomThemeSlots();
    renderSettingsCustomThemes();
  }
  showUndoToast(tf("Theme „{name}“ gelöscht.", "Theme “{name}” deleted.", { name: removed.name || "" }), () => {
    if (!Array.isArray(state.profile.customThemes) || state.profile.customThemes[idx]) return;
    state.profile.customThemes[idx] = removed;
    saveUserProfile(state.profile);
    if (wasActive) {
      setThemePreference(deletedId);
    } else {
      renderCustomThemeSlots();
      renderSettingsCustomThemes();
    }
  });
}

function renderCustomThemeSection() {
  renderCustomThemeStorageHint();
  renderCustomThemeSlots();
  renderSettingsCustomThemes();
  if (state.customThemeEditor?.open) {
    renderCustomThemeEditor();
  }
}

let _customThemeEditorEventsBound = false;

function initCustomThemeEditorEventListeners() {
  if (_customThemeEditorEventsBound) return;
  _customThemeEditorEventsBound = true;

  // Nutzer-Reiter: Eigene Themes (3 Speicherplätze) & RGBA Color-Picker
  document.querySelectorAll("[data-editor-slot]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.editorSlot, 10) || 0;
      selectCustomThemeEditorSlot(idx);
      renderCustomThemeEditor();
    });
  });

  document.getElementById("customThemeNameInput")?.addEventListener("input", (e) => {
    state.customThemeEditor.name = truncateUserText(e.target.value || "", 28, { trim: false });
    renderCustomThemeMiniPreview();
  });

  document.getElementById("customThemeLoadTemplateBtn")?.addEventListener("click", () => {
    state.customThemeEditor.colors = getThemeEditorTemplateColors(getSelectedCustomThemeTemplateKey());
    if (state.customThemeEditor.activeRole) {
      const activeRgba = parseCssColorToRgba(state.customThemeEditor.colors[state.customThemeEditor.activeRole]);
      state.customThemeEditor.pickerHsv = rgbToHsv(activeRgba);
    }
    syncColorPickerUI();
    if (state.customThemeEditor.open && state.customThemeEditor.livePreview) {
      applyCustomThemeDraftPreview();
    }
  });

  const bindRgbaChannelControl = (channelKey, rangeId, numId) => {
    const onChannelInput = (rawVal) => {
      const ed = state.customThemeEditor;
      if (!ed.activeRole) return;
      const cur = parseCssColorToRgba(ed.colors[ed.activeRole]);
      if (channelKey === "a") {
        cur.a = rangeId === numId ? clampAlpha(rawVal) : clampAlpha(parseFloat(rawVal));
      } else {
        cur[channelKey] = clampByte(rawVal);
      }
      setCustomThemeRoleColorFromRgba(cur, channelKey !== "a");
    };
    document.getElementById(rangeId)?.addEventListener("input", (e) => {
      const val = channelKey === "a" ? (parseFloat(e.target.value) / 100) : e.target.value;
      onChannelInput(val);
    });
    document.getElementById(numId)?.addEventListener("input", (e) => {
      onChannelInput(e.target.value);
    });
  };
  bindRgbaChannelControl("r", "cpRangeR", "cpNumR");
  bindRgbaChannelControl("g", "cpRangeG", "cpNumG");
  bindRgbaChannelControl("b", "cpRangeB", "cpNumB");
  bindRgbaChannelControl("a", "cpRangeA", "cpNumA");

  document.getElementById("cpHueSlider")?.addEventListener("input", (e) => {
    const ed = state.customThemeEditor;
    if (!ed.activeRole) return;
    const h = Math.max(0, Math.min(360, parseInt(e.target.value, 10) || 0));
    ed.pickerHsv = { ...(ed.pickerHsv || { h: 0, s: 100, v: 100 }), h };
    const rgb = hsvToRgb(ed.pickerHsv);
    const cur = parseCssColorToRgba(ed.colors[ed.activeRole]);
    setCustomThemeRoleColorFromRgba({ ...rgb, a: cur.a }, false);
  });

  document.getElementById("cpNativeColorInput")?.addEventListener("input", (e) => {
    const ed = state.customThemeEditor;
    if (!ed.activeRole) return;
    const parsed = parseCssColorToRgba(e.target.value);
    const cur = parseCssColorToRgba(ed.colors[ed.activeRole]);
    setCustomThemeRoleColorFromRgba({ r: parsed.r, g: parsed.g, b: parsed.b, a: cur.a }, true);
  });

  const svPad = document.getElementById("cpSvPad");
  if (svPad) {
    let svDragging = false;
    const setPadSv = (s, v) => {
      const ed = state.customThemeEditor;
      if (!ed.activeRole) return;
      const clampPct = value => Math.max(0, Math.min(100, Math.round(value)));
      ed.pickerHsv = { h: ed.pickerHsv?.h || 0, s: clampPct(s), v: clampPct(v) };
      const cur = parseCssColorToRgba(ed.colors[ed.activeRole]);
      setCustomThemeRoleColorFromRgba({ ...hsvToRgb(ed.pickerHsv), a: cur.a }, false);
    };
    const updateSvFromPointer = (clientX, clientY) => {
      const rect = svPad.getBoundingClientRect?.();
      if (!rect || !rect.width || !rect.height) return;
      setPadSv((clientX - rect.left) / rect.width * 100, (1 - (clientY - rect.top) / rect.height) * 100);
    };
    // ←/→ ändert die Sättigung, ↑/↓ die Helligkeit; mit Umschalt in Zehnerschritten
    svPad.addEventListener("keydown", (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const { s = 0, v = 0 } = state.customThemeEditor.pickerHsv || {};
      const step = e.shiftKey ? 10 : 1;
      const next = {
        ArrowLeft: [s - step, v], ArrowRight: [s + step, v], ArrowDown: [s, v - step], ArrowUp: [s, v + step],
        PageDown: [s, v - 10], PageUp: [s, v + 10], Home: [0, v], End: [100, v]
      }[e.key];
      if (!next) return;
      e.preventDefault();
      setPadSv(...next);
    });
    svPad.addEventListener("pointerdown", (e) => {
      svDragging = true;
      svPad.setPointerCapture?.(e.pointerId);
      updateSvFromPointer(e.clientX, e.clientY);
    });
    svPad.addEventListener("pointermove", (e) => {
      if (svDragging) updateSvFromPointer(e.clientX, e.clientY);
    });
    const endSvDrag = () => { svDragging = false; };
    svPad.addEventListener("pointerup", endSvDrag);
    svPad.addEventListener("pointercancel", endSvDrag);
  }

  document.getElementById("customThemeLivePreviewChk")?.addEventListener("change", (e) => {
    state.customThemeEditor.livePreview = Boolean(e.target.checked);
    if (state.customThemeEditor.livePreview) {
      applyCustomThemeDraftPreview();
    } else {
      applyThemeAndAppearance();
    }
  });

  document.getElementById("customThemeSaveBtn")?.addEventListener("click", () => {
    saveCustomThemeSlot();
  });

  document.getElementById("customThemeDeleteBtn")?.addEventListener("click", () => {
    const idx = state.customThemeEditor.slotIndex;
    closeCustomThemeEditor(true);
    deleteCustomThemeSlot(idx);
  });
}
