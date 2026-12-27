package de.jbkstr.lauscher;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Typeface;
import android.graphics.drawable.Drawable;
import android.graphics.fonts.Font;
import android.graphics.fonts.FontFamily;
import android.graphics.fonts.FontStyle;
import android.icu.text.CaseMap;
import android.os.Build;
import android.text.Layout;
import android.text.SpannableString;
import android.text.Spanned;
import android.text.StaticLayout;
import android.text.TextDirectionHeuristics;
import android.text.TextPaint;
import android.text.TextUtils;
import android.text.style.LineHeightSpan;
import java.util.Calendar;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Lauscher • Zeichnet die Inhalte der Android-Widgets als Bild.
 *
 * Android lädt in Widgets keine eigenen Schriften und kennt nur wenige Layout-Bausteine. Damit die Widgets
 * trotzdem wie die Karten der App aussehen (Lauscher Sans, Kalender-Kacheln, Abstände), malt diese Klasse sie
 * selbst. Alle Maße sind dp und entsprechen den CSS-Pixeln der App (.home-action-group, .practice-cal,
 * .space-weekly-goal). Der Kartengrund bleibt durchsichtig, Fläche und Ecken liefert das Layout.
 */
final class WidgetPainter {

    /** Ab dieser Breite passt die Zeilenform der App, darunter die gestapelte Kachelform. */
    static final float ROW_MIN_WIDTH = 230f;
    /** Ab dieser Höhe wirkt eine einzelne Zeile verloren, dann wird ebenfalls gestapelt. */
    static final float STACK_MIN_HEIGHT = 124f;

    private static final float PAD = 16f;
    private static final float TILE = 40f;
    private static final float GAP = 12f;
    private static final float BUTTON = 44f;
    /** So weit wachsen Schrift, Symbol und Knopf einer Zeile höchstens mit, wenn das Widget höher ist als die Zeile der App. */
    private static final float ROW_MAX_SCALE = 1.3f;
    /** So klein darf ein langer Titel werden, bevor er mit … endet. */
    private static final float TITLE_MIN_SCALE = 0.9f;
    private static final float SCALE_STEP = 0.04f;
    private static final String SEPARATOR = " · ";
    private static final int REGULAR = 400;
    private static final int MEDIUM = 500;
    private static final int BOLD = 700;

    private static final Map<Integer, Typeface> TYPEFACES = new HashMap<>();

    private final Context context;
    private final WidgetRenderer.ResolvedPalette palette;
    private final boolean rtl;
    private final Locale locale;
    private final float width;
    private final float height;
    private final float u;
    private final Bitmap bitmap;
    private final Canvas canvas;
    private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);

    WidgetPainter(Context context, WidgetRenderer.ResolvedPalette palette, JSONObject snapshot, float widthDp, float heightDp, float pxPerDp) {
        this.context = context;
        this.palette = palette;
        this.rtl = WidgetRenderer.isRtlSnapshot(snapshot);
        String lang = snapshot != null ? snapshot.optString("lang", "") : "";
        this.locale = lang.isEmpty() ? Locale.getDefault() : Locale.forLanguageTag(lang);
        this.width = widthDp;
        this.height = heightDp;
        this.u = pxPerDp;
        this.bitmap = Bitmap.createBitmap(
            Math.max(1, Math.round(widthDp * pxPerDp)),
            Math.max(1, Math.round(heightDp * pxPerDp)),
            Bitmap.Config.ARGB_8888
        );
        this.canvas = new Canvas(bitmap);
    }

    Bitmap getBitmap() {
        return bitmap;
    }

    // ---------- INHALTE ----------

    /** Inhalt einer Zeile oder Kachel, z. B. Weiterüben, Lernpfad, Tagesrunde oder „Gerade knifflig“. */
    static final class Item {
        String kicker = "";
        String title = "";
        String sub = "";
        /** Beschriftung des Hauptknopfs (nur Weiterüben) */
        String cta = "";
        /** Schlichte Aktion am Zeilenende in Pfirsich (nur „Gerade knifflig“) */
        String action = "";
        int icon;
        int tileBg;
        int tileFg;
        /** Fortschritt in Prozent, -1 = kein Balken */
        int progress = -1;
    }

    // ---------- SCHRIFT ----------

    static synchronized Typeface getTypeface(Context context, int weight) {
        Typeface cached = TYPEFACES.get(weight);
        if (cached != null) return cached;
        int fontRes = weight >= BOLD ? R.font.lauscher_sans_bold : (weight >= MEDIUM ? R.font.lauscher_sans_medium : R.font.lauscher_sans_regular);
        Typeface typeface = null;
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                // Griechisch kommt wie in der App aus der eigenen Ergänzungsschrift, Arabisch und Urdu vom System
                int greekRes = weight >= BOLD ? R.font.lauscher_sans_greek_bold : R.font.lauscher_sans_greek_regular;
                typeface = new Typeface.CustomFallbackBuilder(new FontFamily.Builder(new Font.Builder(context.getResources(), fontRes).setWeight(weight).build()).build())
                    .addCustomFallback(new FontFamily.Builder(new Font.Builder(context.getResources(), greekRes).setWeight(weight).build()).build())
                    .setStyle(new FontStyle(weight, FontStyle.FONT_SLANT_UPRIGHT))
                    .setSystemFallback("sans-serif")
                    .build();
            } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                typeface = context.getResources().getFont(fontRes);
            }
        } catch (Exception ignored) {
            // Systemschrift als Rückfall
        }
        if (typeface == null) typeface = weight >= BOLD ? Typeface.DEFAULT_BOLD : Typeface.DEFAULT;
        TYPEFACES.put(weight, typeface);
        return typeface;
    }

    /** Feste Zeilenhöhe wie line-height in CSS: Der Überschuss verteilt sich gleichmäßig über und unter der Schrift. */
    private static final class CssLineHeight implements LineHeightSpan {
        private final int px;

        CssLineHeight(int px) {
            this.px = px;
        }

        @Override
        public void chooseHeight(CharSequence text, int start, int end, int spanStartV, int lineHeight, Paint.FontMetricsInt fm) {
            int extra = px - (fm.descent - fm.ascent);
            int above = Math.floorDiv(extra, 2);
            fm.ascent -= above;
            fm.descent += extra - above;
            fm.top = fm.ascent;
            fm.bottom = fm.descent;
        }
    }

    private final class TextBlock {
        final StaticLayout layout;
        /** Höhe in dp */
        final float h;
        /** Breite der längsten Zeile in dp */
        final float w;

        TextBlock(String text, float size, float lineHeight, int weight, int color, float maxWidth, int maxLines, Layout.Alignment align, float tracking) {
            TextPaint tp = new TextPaint(Paint.ANTI_ALIAS_FLAG | Paint.SUBPIXEL_TEXT_FLAG);
            tp.setTypeface(getTypeface(context, weight));
            tp.setTextSize(size * u);
            tp.setColor(color);
            tp.setLetterSpacing(tracking);
            tp.setTextLocale(locale);
            SpannableString span = new SpannableString(text);
            span.setSpan(new CssLineHeight(Math.round(lineHeight * u)), 0, text.length(), Spanned.SPAN_INCLUSIVE_INCLUSIVE);
            int px = Math.max(1, (int) Math.floor(maxWidth * u));
            StaticLayout.Builder builder = StaticLayout.Builder.obtain(span, 0, span.length(), tp, px)
                .setAlignment(align)
                .setIncludePad(false)
                .setMaxLines(maxLines)
                .setEllipsize(TextUtils.TruncateAt.END)
                .setBreakStrategy(Layout.BREAK_STRATEGY_HIGH_QUALITY)
                .setTextDirection(rtl ? TextDirectionHeuristics.RTL : TextDirectionHeuristics.LTR);
            layout = builder.build();
            h = layout.getHeight() / u;
            float widest = 0f;
            for (int i = 0; i < layout.getLineCount(); i++) widest = Math.max(widest, layout.getLineWidth(i));
            w = widest / u;
        }

        /** Zeichnet den Block mit logischer Startkante x (bei RTL gespiegelt). */
        void draw(float x, float y) {
            canvas.save();
            float left = rtl ? (width - x) * u - layout.getWidth() : x * u;
            canvas.translate(left, y * u);
            layout.draw(canvas);
            canvas.restore();
        }

        /** Zweite Zeile, die mit „· “ beginnt, sieht nach einem Versehen aus */
        boolean startsWithSeparator() {
            return layout.getLineCount() > 1 && layout.getText().charAt(layout.getLineStart(1)) == '·';
        }

        boolean isCut() {
            int last = layout.getLineCount() - 1;
            return last >= 0 && layout.getEllipsisCount(last) > 0;
        }
    }

    private TextBlock text(String value, float size, float lineHeight, int weight, int color, float maxWidth, int maxLines) {
        if (value == null || value.isEmpty() || maxLines < 1 || maxWidth < 8f) return null;
        return new TextBlock(value, size, lineHeight, weight, color, maxWidth, maxLines, Layout.Alignment.ALIGN_NORMAL, 0f);
    }

    private TextBlock kicker(String value, float maxWidth, float scale) {
        if (value == null || value.isEmpty()) return null;
        String upper = Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q
            ? CaseMap.toUpper().apply(locale, value)
            : value.toUpperCase(locale);
        return new TextBlock(upper, 10.5f * scale, 14f * scale, BOLD, palette.inkMuted, maxWidth, 1, Layout.Alignment.ALIGN_NORMAL, 0.04f);
    }

    private static float heightOf(TextBlock block) {
        return block != null ? block.h : 0f;
    }

    // ---------- GRUNDFORMEN ----------

    private RectF rect(float x, float y, float w, float h) {
        float left = rtl ? width - x - w : x;
        return new RectF(left * u, y * u, (left + w) * u, (y + h) * u);
    }

    private void fill(float x, float y, float w, float h, float radius, int color) {
        paint.setStyle(Paint.Style.FILL);
        paint.setColor(color);
        canvas.drawRoundRect(rect(x, y, w, h), radius * u, radius * u, paint);
    }

    /** Kontur nach innen wie box-shadow: inset 0 0 0 {stroke}px */
    private void insetStroke(float x, float y, float w, float h, float radius, float offset, float stroke, int color) {
        paint.setStyle(Paint.Style.STROKE);
        paint.setStrokeWidth(stroke * u);
        paint.setColor(color);
        float in = offset + stroke / 2f;
        float r = Math.max(0f, radius - in) * u;
        canvas.drawRoundRect(rect(x + in, y + in, w - 2 * in, h - 2 * in), r, r, paint);
        paint.setStyle(Paint.Style.FILL);
    }

    private void icon(int resId, float x, float y, float size, int color) {
        Drawable drawable = context.getDrawable(resId);
        if (drawable == null) return;
        drawable = drawable.mutate();
        drawable.setTint(color);
        drawable.setLayoutDirection(rtl ? android.view.View.LAYOUT_DIRECTION_RTL : android.view.View.LAYOUT_DIRECTION_LTR);
        RectF r = rect(x, y, size, size);
        drawable.setBounds(Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom));
        drawable.draw(canvas);
    }

    private void tile(Item item, float x, float y, float size) {
        fill(x, y, size, size, size * 0.3f, item.tileBg);
        icon(item.icon, x + size / 4f, y + size / 4f, size / 2f, item.tileFg);
    }

    private void progressBar(int pct, float x, float y, float w, float h) {
        fill(x, y, w, h, h / 2f, palette.surfaceWarm);
        if (pct > 0) fill(x, y, Math.max(h, w * Math.min(100, pct) / 100f), h, h / 2f, palette.sageStrong);
    }

    /** Hauptknopf der App mit Abspielzeichen. Ohne Beschriftung wird er quadratisch. */
    private void button(String label, float x, float y, float w, float h, float scale) {
        fill(x, y, w, h, 12f * h / BUTTON, palette.btnPrimaryBg);
        TextBlock text = text(label, 13.8f * scale, 16.5f * scale, BOLD, palette.btnPrimaryFg, w - 22f - 13f * scale - 6f, 2);
        float textWidth = text != null ? text.w + 6f : 0f;
        float play = 13f * scale;
        float start = x + (w - play - textWidth) / 2f;
        icon(R.drawable.ic_widget_play, start, y + (h - play) / 2f, play, palette.btnPrimaryFg);
        if (text != null) text.draw(start + play + 6f, y + (h - text.h) / 2f);
    }

    private float buttonWidth(String label, float max, float scale) {
        float around = 28f + 13f * scale + 6f;
        TextBlock text = text(label, 13.8f * scale, 16.5f * scale, BOLD, palette.btnPrimaryFg, max - around, 2);
        return text != null ? Math.min(max, text.w + around) : BUTTON;
    }

    // ---------- KARTEN ----------

    /** Einzelnes Widget: je nach Größe Zeile oder gestapelte Kachel. */
    void drawItem(Item item) {
        if (height >= STACK_MIN_HEIGHT) {
            drawStacked(item);
        } else {
            drawRow(item, false);
        }
    }

    /**
     * Zeile wie in der Aktionskarte der Startseite. Ist sie höher als dort, wachsen Symbol, Knopf und Schrift mit,
     * damit oben und unten derselbe Abstand bleibt wie an den Seiten.
     */
    void drawRow(Item item, boolean divider) {
        if (divider) fill(0f, 0f, width, 1f, 0f, palette.borderSoft);
        boolean narrow = width < ROW_MIN_WIDTH;
        float scale = Math.max(1f, Math.min(ROW_MAX_SCALE, Math.min(height / 72f, width / 290f)));
        float pad = narrow ? 12f : PAD;
        float x = pad;
        float end = width - pad;

        if (item.icon != 0) {
            // Neben einem langen Titel bleibt das Symbol klein, damit der Titel ganz hineinpasst
            float widestTitle = width - pad - TILE * scale * 1.1f - GAP - 20f - GAP - pad;
            TextBlock probe = rowTitle(item.title, TITLE_MIN_SCALE, widestTitle, 1);
            float size = probe != null && probe.isCut() ? TILE : growWithRow(TILE, scale * 1.1f);
            tile(item, x, (height - size) / 2f, size);
            x += size + GAP;
        }
        if (!item.cta.isEmpty()) {
            float h = growWithRow(BUTTON, scale);
            float labelScale = Math.min(scale, 1.1f);
            float w = narrow ? h : buttonWidth(item.cta, width * 0.5f, labelScale);
            end -= w;
            button(narrow ? "" : item.cta, end, (height - h) / 2f, w, h, labelScale);
            end -= GAP;
        } else if (!item.action.isEmpty()) {
            TextBlock action = text(item.action, 12.5f * scale, 15f * scale, BOLD, palette.peachStrong, width * 0.4f, 2);
            end -= action.w;
            // Der Block ist breiter als sein Text, deshalb an der tatsächlichen Textbreite ausrichten
            action.draw(end, (height - action.h) / 2f);
            end -= GAP;
        } else if (!narrow) {
            end -= 20f;
            icon(R.drawable.ic_widget_chevron, end, (height - 20f) / 2f, 20f, palette.inkMuted);
            end -= GAP;
        }

        float textWidth = end - x;
        float room = height - 14f;
        float titleScale = scale;
        TextBlock title = rowTitle(item.title, titleScale, textWidth, 1);
        while (title != null && title.isCut() && titleScale > TITLE_MIN_SCALE) {
            titleScale = Math.max(TITLE_MIN_SCALE, titleScale - SCALE_STEP);
            title = rowTitle(item.title, titleScale, textWidth, 1);
        }
        if (title != null && title.isCut() && (narrow || item.sub.isEmpty()) && room >= 36f) {
            title = rowTitle(item.title, 1f, textWidth, 2);
        }
        room -= heightOf(title);
        TextBlock kicker = room >= 14f * scale ? kicker(item.kicker, textWidth, scale) : null;
        room -= heightOf(kicker);
        float barHeight = scale >= 1.15f ? 5f : 4f;
        float barGap = 5f * scale;
        float bar = item.progress >= 0 && room >= barGap + barHeight ? barGap + barHeight : 0f;
        room -= bar;
        // Die Unterzeile bleibt immer sichtbar kleiner als der Titel
        TextBlock sub = rowSub(item.sub, Math.min(scale, Math.max(1f, titleScale * 1.08f)), textWidth, room, narrow ? 1 : 2, kicker == null, scale >= 1.15f);

        float y = (height - heightOf(title) - heightOf(kicker) - heightOf(sub) - bar) / 2f;
        y = drawText(kicker, x, y);
        y = drawText(title, x, y);
        y = drawText(sub, x, y);
        if (bar > 0f) progressBar(item.progress, x, y + barGap, textWidth, barHeight);
    }

    private float growWithRow(float base, float scale) {
        return Math.max(base, Math.min(height - 2 * PAD, base * scale));
    }

    private TextBlock rowTitle(String value, float scale, float maxWidth, int maxLines) {
        return text(value, 14.8f * scale, 18f * scale, BOLD, palette.inkPrimary, maxWidth, maxLines);
    }

    private TextBlock rowSubText(String value, float scale, float maxWidth, int maxLines) {
        return text(value, 12f * scale, 15.4f * scale, REGULAR, palette.inkMuted, maxWidth, maxLines);
    }

    /**
     * Unterzeile so groß wie möglich: möglichst in einer Zeile, sonst an einem „ · “ in zwei Zeilen geteilt
     * („Etappe 1 von 4“ / „Weiter: …“), zuletzt frei umbrochen. In hohen Zeilen (roomy) lieber zwei große
     * Zeilen als eine verkleinerte.
     */
    private TextBlock rowSub(String value, float scale, float maxWidth, float room, int maxLines, boolean split, boolean roomy) {
        if (value.isEmpty() || room < 15f) return null;
        float oneLineMin = roomy && split ? scale * 0.96f : 1f;
        for (float k = scale; k >= oneLineMin - 0.001f; k -= SCALE_STEP) {
            TextBlock line = rowSubText(value, k, maxWidth, 1);
            if (line == null || (!line.isCut() && line.h <= room)) return line;
        }
        if (maxLines > 1 && split) {
            for (float k = scale; k >= (roomy ? scale * 0.88f : 1f) - 0.001f; k -= SCALE_STEP) {
                TextBlock lines = 2 * 15.4f * k <= room + 0.5f ? splitAtSeparator(value, k, maxWidth) : null;
                if (lines != null) return lines;
            }
        }
        for (float k = scale; k > 0.99f; k -= SCALE_STEP) {
            TextBlock lines = rowSubText(value, k, maxWidth, Math.min(maxLines, (int) ((room + 0.5f) / (15.4f * k))));
            if (lines != null && !lines.isCut() && !lines.startsWithSeparator()) return lines;
        }
        TextBlock smallSplit = maxLines > 1 && split && room >= 30f ? splitAtSeparator(value, 1f, maxWidth) : null;
        if (smallSplit != null) return smallSplit;
        return rowSubText(value, 1f, maxWidth, Math.min(maxLines, (int) (room / 15f)));
    }

    /** Teilt am Trennpunkt mit den ausgewogensten Zeilen, null wenn keine Teilung in die Breite passt. */
    private TextBlock splitAtSeparator(String value, float scale, float maxWidth) {
        TextBlock best = null;
        for (int at = value.indexOf(SEPARATOR); at > 0; at = value.indexOf(SEPARATOR, at + 1)) {
            String first = value.substring(0, at);
            String second = value.substring(at + SEPARATOR.length());
            if (rowSubText(first, scale, maxWidth, 1).isCut() || rowSubText(second, scale, maxWidth, 1).isCut()) continue;
            TextBlock candidate = rowSubText(first + "\n" + second, scale, maxWidth, 2);
            if (best == null || candidate.w < best.w) best = candidate;
        }
        return best;
    }

    /** Hohe oder schmale Kachel: Symbol oben, Text unten. Weiterüben trägt den Knopf über die volle Breite. */
    private void drawStacked(Item item) {
        float w = width - 2 * PAD;
        boolean hasButton = !item.cta.isEmpty();
        float bottom = height - PAD;
        float top = PAD;
        if (hasButton) {
            bottom -= BUTTON;
            button(item.cta, PAD, bottom, w, BUTTON, 1f);
            bottom -= 10f;
        } else {
            tile(item, PAD, top, TILE);
            if (width >= ROW_MIN_WIDTH) icon(R.drawable.ic_widget_chevron, width - PAD - 20f, top + 10f, 20f, palette.inkMuted);
            top += TILE + 8f;
        }
        float room = bottom - top;
        float bar = item.progress >= 0 ? 11f : 0f;
        TextBlock title = text(item.title, 15.5f, 19f, BOLD, palette.inkPrimary, w, room - bar >= 53f ? 2 : 1);
        room -= heightOf(title) + bar;
        TextBlock kicker = room >= 14f ? kicker(item.kicker, w, 1f) : null;
        room -= heightOf(kicker);
        TextBlock sub = text(item.sub, 12f, 15.4f, REGULAR, palette.inkMuted, w, Math.min(4, (int) (room / 15f)));
        room -= heightOf(sub);

        float y = hasButton ? top : top + Math.max(0f, room);
        y = drawText(kicker, PAD, y);
        y = drawText(title, PAD, y);
        y = drawText(sub, PAD, y);
        if (bar > 0f) progressBar(item.progress, PAD, y + 7f, w, 4f);
    }

    private float drawText(TextBlock block, float x, float y) {
        if (block == null) return y;
        block.draw(x, y);
        return y + block.h;
    }

    // ---------- ÜBE-ÜBERBLICK ----------

    /** Kalender und Wochenziel wie im Konto. Breit und flach nebeneinander, sonst untereinander. */
    void drawOverview(JSONObject overview, String todayKey) {
        Overview data = new Overview(overview, todayKey);
        if (width >= 280f && height < width * 0.68f) {
            drawOverviewWide(data);
        } else {
            drawOverviewTall(data);
        }
    }

    private final class Overview {
        final JSONObject days;
        final String today;
        final int firstWeekday;
        final String monthTitle;
        final String summary;
        final String summaryShort;
        final String[] weekdays = new String[7];
        final boolean hasGoal;
        final boolean goalReached;
        final String goalTitle;
        final String goalStatus;
        final String goalShort;
        final String goalBadge;
        final int todayIndex;

        Overview(JSONObject sec, String todayKey) {
            today = todayKey;
            JSONObject rawDays = sec.optJSONObject("days");
            days = rawDays != null ? rawDays : new JSONObject();
            int first = sec.optInt("firstWeekday", 1);
            firstWeekday = first >= 0 && first <= 6 ? first : 1;
            todayIndex = WidgetSnapshotStore.getTodayIndexInWeek(sec, todayKey);
            JSONObject months = sec.optJSONObject("months");
            JSONObject month = months != null ? months.optJSONObject(todayKey.substring(0, 7)) : null;
            monthTitle = month != null ? month.optString("title", "") : sec.optString("title", "");
            summary = month != null ? month.optString("summary", "") : "";
            summaryShort = month != null ? month.optString("short", summary) : "";
            JSONArray labels = sec.optJSONArray("weekWeekdayLabels");
            for (int i = 0; i < 7; i++) weekdays[i] = labels != null ? labels.optString(i, "") : "";
            boolean sameWeek = WidgetSnapshotStore.isWithinSnapshotWeek(sec, todayKey);
            hasGoal = sec.optBoolean("statsEnabled", false) && sec.optInt("weeklyGoal", 0) > 0;
            goalReached = hasGoal && sameWeek && sec.optBoolean("weekGoalReached", false);
            goalTitle = sec.optString("weekGoalTitle", "");
            goalStatus = sec.optString(sameWeek ? "weekGoalLabel" : "weekGoalEmptyLabel", "");
            goalShort = sec.optString(sameWeek ? "weekGoalShort" : "weekGoalEmptyShort", goalStatus);
            goalBadge = sec.optString("weekGoalReachedLabel", "").replace(" ✓", "\u00A0✓");
        }

        /** 0 = nicht geübt, 1–3 = Stufen wie im Kalender der App */
        int level(String key) {
            JSONArray day = days.optJSONArray(key);
            return day != null ? day.optInt(0, 0) : 0;
        }

        boolean exam(String key) {
            JSONArray day = days.optJSONArray(key);
            return day != null && day.optInt(1, 0) != 0;
        }

        /** Tag relativ zu heute, DST-sicher über den Mittag gerechnet */
        Calendar day(int offset) {
            Calendar cal = Calendar.getInstance();
            cal.set(
                Integer.parseInt(today.substring(0, 4)),
                Integer.parseInt(today.substring(5, 7)) - 1,
                Integer.parseInt(today.substring(8, 10)),
                12, 0, 0
            );
            cal.add(Calendar.DAY_OF_MONTH, offset);
            return cal;
        }

        String key(Calendar cal) {
            return String.format(Locale.US, "%04d-%02d-%02d", cal.get(Calendar.YEAR), cal.get(Calendar.MONTH) + 1, cal.get(Calendar.DAY_OF_MONTH));
        }

        /** Leere Felder vor dem Monatsersten */
        int leading() {
            int jsDay = day(1 - Integer.parseInt(today.substring(8, 10))).get(Calendar.DAY_OF_WEEK) - 1;
            return (jsDay - firstWeekday + 7) % 7;
        }

        int weeksInMonth() {
            return (leading() + day(0).getActualMaximum(Calendar.DAY_OF_MONTH) + 6) / 7;
        }
    }

    private void drawOverviewWide(Overview data) {
        float leftWidth = Math.max(112f, (width - 2 * PAD) * 0.39f);
        float calendarX = PAD + leftWidth + 14f;
        drawCalendar(data, calendarX, 13f, width - PAD - calendarX, height - 26f, true);

        float room = height - 2 * PAD;
        TextBlock month = text(data.monthTitle, 16f, 19.5f, BOLD, palette.inkPrimary, leftWidth, 1);
        for (float size = 15.4f; month != null && month.isCut() && size >= 13.6f; size -= 0.6f) {
            month = text(data.monthTitle, size, 19.5f, BOLD, palette.inkPrimary, leftWidth, 1);
        }
        if (month != null && month.isCut()) month = text(data.monthTitle, 15f, 18f, BOLD, palette.inkPrimary, leftWidth, 2);
        room -= heightOf(month);
        if (!data.hasGoal) {
            TextBlock summary = text(breakSummary(data.summary), 12f, 15.6f, MEDIUM, palette.inkSecondary, leftWidth, 3);
            float y = height - PAD - heightOf(month) - heightOf(summary) - 2f;
            if (room - heightOf(summary) >= TILE + 10f) {
                Item item = new Item();
                item.icon = R.drawable.ic_widget_overview;
                item.tileBg = palette.sageSoft;
                item.tileFg = palette.sageStrong;
                tile(item, PAD, PAD, TILE);
            } else {
                y = (height - heightOf(month) - heightOf(summary) - 2f) / 2f;
            }
            y = drawText(month, PAD, y) + 2f;
            drawText(summary, PAD, y);
            return;
        }

        drawWeekBars(data, PAD, height - PAD - 6f, leftWidth);
        room -= 6f + 8f;
        TextBlock status = text(data.goalStatus, 12f, 15.6f, MEDIUM, palette.inkSecondary, leftWidth, 1);
        if (status != null && status.isCut()) {
            // „Diese Woche:“ und der Stand auf eigenen Zeilen, bei wenig Höhe die Kurzform
            status = room >= 100f
                ? text(data.goalStatus.replaceFirst(": ", ":\n"), 12f, 15.6f, MEDIUM, palette.inkSecondary, leftWidth, 2)
                : text(data.goalShort, 12f, 15.6f, MEDIUM, palette.inkSecondary, leftWidth, 1);
        }
        room -= heightOf(status);
        float bottom = height - PAD - 6f - 8f - heightOf(status);
        drawText(status, PAD, bottom);
        TextBlock head = data.goalReached
            ? badgeText(data, leftWidth - 16f)
            : text(data.goalTitle, 14.4f, 18f, BOLD, palette.inkPrimary, leftWidth, 1);
        float headHeight = data.goalReached ? heightOf(head) + 8f + 5f : heightOf(head) + 1f;
        if (head != null && room - headHeight >= 8f) {
            room -= headHeight;
            if (data.goalReached) {
                drawBadge(head, PAD, bottom - headHeight);
            } else {
                head.draw(PAD, bottom - headHeight);
            }
        }
        float y = drawText(month, PAD, PAD - 2f) + 2f;
        int lines = Math.min(2, (int) ((room - 6f) / 15.6f));
        TextBlock summary = lines > 1 ? text(breakSummary(data.summary), 12f, 15.6f, MEDIUM, palette.inkSecondary, leftWidth, lines) : null;
        if (summary == null || summary.isCut()) summary = text(data.summaryShort, 12f, 15.6f, MEDIUM, palette.inkSecondary, leftWidth, lines);
        drawText(summary, PAD, y);
    }

    /** „Übungstage: 11 · Aufgaben: 169“ in der schmalen Spalte auf zwei Zeilen */
    private static String breakSummary(String summary) {
        return summary.replace(" · ", "\n");
    }

    /** Abzeichen möglichst einzeilig, dafür notfalls etwas kleiner */
    private TextBlock badgeText(Overview data, float maxWidth) {
        for (float size = 11.2f; size >= 10f; size -= 0.4f) {
            TextBlock block = text(data.goalBadge, size, 14f, BOLD, palette.statusOkText, maxWidth, 1);
            if (block == null || !block.isCut()) return block;
        }
        TextBlock twoLines = text(data.goalBadge, 10.6f, 14f, BOLD, palette.statusOkText, maxWidth, 2);
        // Sehr lange Sprachen (Griechisch): „Wochenziel ✓“ statt eines abgeschnittenen Satzes
        return twoLines.isCut() ? text(data.goalTitle + "\u00A0✓", 10.6f, 14f, BOLD, palette.statusOkText, maxWidth, 2) : twoLines;
    }

    private void drawBadge(TextBlock label, float x, float y) {
        float h = label.h + 8f;
        fill(x, y, label.w + 16f, h, Math.min(11f, h / 2f), palette.sageSoft);
        label.draw(x + 8f, y + 4f);
    }

    private void drawOverviewTall(Overview data) {
        boolean narrow = width < ROW_MIN_WIDTH;
        float pad = narrow ? 14f : PAD;
        float w = width - 2 * pad;
        float y = pad - 2f;
        float bottom = height - pad;

        TextBlock month = text(data.monthTitle, narrow ? 14.5f : 16f, narrow ? 18f : 19.5f, BOLD, palette.inkPrimary, w, 1);
        TextBlock summary = text(narrow ? data.summaryShort : data.summary, narrow ? 11.5f : 12.5f, 16f, MEDIUM, palette.inkSecondary, w, 1);
        float head = heightOf(month) + heightOf(summary) + 8f;
        float calendarMin = 16f + data.weeksInMonth() * (narrow ? 21f : 26f);
        float room = bottom - y - head;

        if (data.hasGoal && !narrow && room - 76f >= calendarMin) {
            // Wie im Konto: Trennlinie, Überschrift mit Abzeichen, Stand und Wochenbalken
            float goalTop = bottom - 60f;
            fill(0f, goalTop - 14f, width, 1f, 0f, palette.borderSoft);
            TextBlock badge = data.goalReached ? badgeText(data, w * 0.6f) : null;
            float badgeWidth = badge != null ? badge.w + 16f + 8f : 0f;
            if (badge != null) drawBadge(badge, width - pad - badge.w - 16f, goalTop - 1f);
            float textY = drawText(text(data.goalTitle, 15.2f, 19f, BOLD, palette.inkPrimary, w - badgeWidth, 1), pad, goalTop);
            drawText(text(data.goalStatus, 12.5f, 16f, MEDIUM, palette.inkSecondary, w, 1), pad, textY + 2f);
            drawWeekBars(data, pad, bottom - 6f, w);
            bottom = goalTop - 14f - 8f;
        } else if (data.hasGoal && room - 32f >= 16f + 2 * 21f) {
            TextBlock status = text(data.goalStatus, narrow ? 11.5f : 12.5f, 16f, MEDIUM, palette.inkSecondary, w, 1);
            if (status != null && status.isCut()) status = text(data.goalShort, narrow ? 11.5f : 12.5f, 16f, MEDIUM, palette.inkSecondary, w, 1);
            drawWeekBars(data, pad, bottom - 6f, w);
            bottom -= 6f + 5f + heightOf(status);
            drawText(status, pad, bottom);
            bottom -= 6f;
        }
        y = drawText(month, pad, y);
        y = drawText(summary, pad, y) + 8f;
        drawCalendar(data, pad, y, w, bottom - y, false);
    }

    /** Sieben Balken der laufenden Woche: geübt kräftig, heute hell, sonst neutral */
    private void drawWeekBars(Overview data, float x, float y, float w) {
        float gap = w < 150f ? 4f : 6f;
        float bar = (w - 6 * gap) / 7f;
        for (int i = 0; i < 7; i++) {
            boolean done = data.level(data.key(data.day(i - data.todayIndex))) > 0;
            int color = done ? palette.sageStrong : (i == data.todayIndex ? palette.sage : palette.surfaceWarm);
            fill(x + i * (bar + gap), y, bar, 6f, 3f, color);
        }
    }

    /** Monatskalender der App. Reicht die Höhe nicht für den ganzen Monat, erscheinen die letzten Wochen bis heute. */
    private void drawCalendar(Overview data, float x, float y, float w, float h, boolean centered) {
        float head = 15f;
        float col = w / 7f;
        float room = h - head;
        int weeks = data.weeksInMonth();
        boolean fullMonth = room / weeks >= 20.5f;
        if (!fullMonth) weeks = Math.max(1, Math.min(weeks, (int) (room / Math.min(27f, col))));
        float row = room / weeks;
        float cell = Math.min(36f, Math.min(col - 3f, row - 3f));
        row = Math.min(row, cell + 7f);
        if (centered) y += Math.max(0f, (room - row * weeks) / 2f);

        for (int i = 0; i < 7; i++) {
            drawCentered(data.weekdays[i], x + col * i, y, col, 13f, 10.5f, BOLD, palette.inkMuted, 255);
        }
        y += head;

        int firstOffset = fullMonth
            ? 1 - Integer.parseInt(data.today.substring(8, 10)) - data.leading()
            : -data.todayIndex - 7 * (weeks - 1);
        String month = data.today.substring(0, 7);
        for (int i = 0; i < weeks * 7; i++) {
            Calendar day = data.day(firstOffset + i);
            String key = data.key(day);
            if (fullMonth && !key.startsWith(month)) continue;
            float cx = x + col * (i % 7) + (col - cell) / 2f;
            float cy = y + row * (i / 7) + (row - cell) / 2f;
            drawDay(data, key, day.get(Calendar.DAY_OF_MONTH), cx, cy, cell);
        }
    }

    private void drawDay(Overview data, String key, int number, float x, float y, float cell) {
        int level = data.level(key);
        boolean today = key.equals(data.today);
        boolean future = key.compareTo(data.today) > 0;
        float radius = cell * 0.31f;
        float line = cell >= 28f ? 1f : 0.8f;
        int bg = level >= 3 ? palette.sageStrong : (level == 2 ? palette.sage : (level == 1 ? palette.sageSoft : palette.surfaceWarm));
        int ink = level >= 3 ? palette.onStrongAccent : (level > 0 ? palette.inkPrimary : palette.inkSecondary);

        int alpha = future ? 102 : 255;
        fill(x, y, cell, cell, radius, future ? WidgetRenderer.withAlpha(bg, alpha) : bg);
        if (today && level >= 3) {
            insetStroke(x, y, cell, cell, radius, 2f * line, 2f * line, palette.onStrongAccent);
        } else if (today) {
            insetStroke(x, y, cell, cell, radius, 0f, 3f * line, palette.inkPrimary);
        } else if (level > 0) {
            insetStroke(x, y, cell, cell, radius, 0f, 1.5f * line, palette.sageStrong);
        }
        drawCentered(String.valueOf(number), x, y, cell, cell, Math.max(9.5f, Math.min(12.5f, cell * 0.42f)), level > 0 ? BOLD : MEDIUM, ink, alpha);
        if (data.exam(key)) {
            float dot = cell >= 28f ? 4.5f : 3.4f;
            fill(x + (cell - dot) / 2f, y + cell - dot - (cell >= 28f ? 3.6f : 1.8f), dot, dot, dot / 2f, level >= 3 ? palette.onStrongAccent : palette.peachStrong);
        }
    }

    private void drawCentered(String value, float x, float y, float w, float h, float size, int weight, int color, int alpha) {
        TextPaint tp = new TextPaint(Paint.ANTI_ALIAS_FLAG | Paint.SUBPIXEL_TEXT_FLAG);
        tp.setTypeface(getTypeface(context, weight));
        tp.setTextSize(size * u);
        tp.setTextAlign(Paint.Align.CENTER);
        tp.setTextLocale(locale);
        tp.setColor(color);
        if (alpha < 255) tp.setAlpha(alpha);
        RectF box = rect(x, y, w, h);
        Paint.FontMetrics fm = tp.getFontMetrics();
        canvas.drawText(value, box.centerX(), box.centerY() - (fm.ascent + fm.descent) / 2f, tp);
    }
}
