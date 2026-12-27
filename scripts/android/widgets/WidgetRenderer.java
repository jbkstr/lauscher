package de.jbkstr.lauscher;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.res.ColorStateList;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Typeface;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.widget.RemoteViews;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Lauscher • Gemeinsamer RemoteViews-Renderer für alle Android-Homescreen-Widgets.
 *
 * Übernimmt dynamisch die aufgelösten Farben des aktiven Lauscher-Themes (inkl. Hell/Dunkel),
 * erzeugt eindeutige PendingIntents für die App-Ziele und passt Layouts bei Größenänderungen an.
 */
public final class WidgetRenderer {

    private static final int COMPACT_WIDTH_THRESHOLD_DP = 200;
    private static final int HOME_TWO_ROW_MAX_HEIGHT_DP = 170;
    private static final int HOME_THREE_ROW_MAX_HEIGHT_DP = 240;
    private static final int PROGRESS_BITMAP_WIDTH = 240;
    private static final int PROGRESS_BITMAP_HEIGHT = 12;
    private static final int WEEK_STRIP_WIDTH = 560;
    private static final int WEEK_STRIP_HEIGHT = 68;
    private static final int CAL_GRID_WIDTH = 560;
    private static final int CAL_GRID_HEIGHT = 132;

    private WidgetRenderer() {}

    static final class ResolvedPalette {
        final int surfaceCard;
        final int surfaceWarm;
        final int borderSoft;
        final int inkPrimary;
        final int inkSecondary;
        final int inkMuted;
        final int btnPrimaryBg;
        final int btnPrimaryFg;
        final int sageSoft;
        final int sageStrong;
        final int lilacSoft;
        final int lilacStrong;
        final int peachSoft;
        final int peachStrong;
        final int calLvl1;
        final int calLvl2;
        final int calLvl3;
        final int examDot;

        ResolvedPalette(Context context, JSONObject snapshot) {
            JSONObject pal = WidgetSnapshotStore.getActivePalette(context, snapshot);
            this.surfaceCard = WidgetSnapshotStore.parseColorSafe(pal, "surfaceCard", getResColor(context, R.color.lauscher_widget_surface_card));
            this.surfaceWarm = WidgetSnapshotStore.parseColorSafe(pal, "surfaceWarm", getResColor(context, R.color.lauscher_widget_surface_warm));
            this.borderSoft = WidgetSnapshotStore.parseColorSafe(pal, "borderSoft", getResColor(context, R.color.lauscher_widget_border_soft));
            this.inkPrimary = WidgetSnapshotStore.parseColorSafe(pal, "inkPrimary", getResColor(context, R.color.lauscher_widget_ink_primary));
            this.inkSecondary = WidgetSnapshotStore.parseColorSafe(pal, "inkSecondary", getResColor(context, R.color.lauscher_widget_ink_secondary));
            this.inkMuted = WidgetSnapshotStore.parseColorSafe(pal, "inkMuted", getResColor(context, R.color.lauscher_widget_ink_muted));
            this.btnPrimaryBg = WidgetSnapshotStore.parseColorSafe(pal, "btnPrimaryBg", getResColor(context, R.color.lauscher_widget_btn_primary_bg));
            this.btnPrimaryFg = WidgetSnapshotStore.parseColorSafe(pal, "btnPrimaryFg", getResColor(context, R.color.lauscher_widget_btn_primary_fg));
            this.sageSoft = WidgetSnapshotStore.parseColorSafe(pal, "sageSoft", getResColor(context, R.color.lauscher_widget_sage_soft));
            this.sageStrong = WidgetSnapshotStore.parseColorSafe(pal, "sageStrong", getResColor(context, R.color.lauscher_widget_sage_strong));
            this.lilacSoft = WidgetSnapshotStore.parseColorSafe(pal, "lilacSoft", getResColor(context, R.color.lauscher_widget_lilac_soft));
            this.lilacStrong = WidgetSnapshotStore.parseColorSafe(pal, "lilacStrong", getResColor(context, R.color.lauscher_widget_lilac_strong));
            this.peachSoft = WidgetSnapshotStore.parseColorSafe(pal, "peachSoft", getResColor(context, R.color.lauscher_widget_peach_soft));
            this.peachStrong = WidgetSnapshotStore.parseColorSafe(pal, "peachStrong", getResColor(context, R.color.lauscher_widget_peach_strong));
            this.calLvl1 = WidgetSnapshotStore.parseColorSafe(pal, "calLvl1", getResColor(context, R.color.lauscher_widget_cal_lvl1));
            this.calLvl2 = WidgetSnapshotStore.parseColorSafe(pal, "calLvl2", getResColor(context, R.color.lauscher_widget_cal_lvl2));
            this.calLvl3 = WidgetSnapshotStore.parseColorSafe(pal, "calLvl3", getResColor(context, R.color.lauscher_widget_cal_lvl3));
            this.examDot = WidgetSnapshotStore.parseColorSafe(pal, "examDot", getResColor(context, R.color.lauscher_widget_exam_dot));
        }
    }

    private static int getResColor(Context context, int resId) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            return context.getColor(resId);
        }
        return context.getResources().getColor(resId);
    }

    /** Färbt ein weißes Shape- oder Vektor-ImageView zuverlässig auf API 24–35+ inkl. Alpha-Kanal. */
    static void tintImageView(RemoteViews views, int viewId, int argbColor) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            views.setColorStateList(viewId, "setImageTintList", ColorStateList.valueOf(argbColor));
        } else {
            views.setInt(viewId, "setColorFilter", argbColor | 0xFF000000);
            views.setInt(viewId, "setImageAlpha", Color.alpha(argbColor));
        }
    }

    /** Färbt die gemeinsame Kartenbasis (Fläche + 1dp-Rahmen). */
    static void applyCardChrome(RemoteViews views, ResolvedPalette palette) {
        tintImageView(views, R.id.widgetCardBg, palette.surfaceCard);
        tintImageView(views, R.id.widgetCardBorder, palette.borderSoft);
    }

    /** Prüft anhand der aktuellen Launcher-Optionen, ob das schmale 2-Spalten-Layout passt. */
    static boolean isCompactWidth(AppWidgetManager manager, int appWidgetId) {
        if (manager == null) return false;
        Bundle options = manager.getAppWidgetOptions(appWidgetId);
        if (options == null) return false;
        int minWidth = options.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 0);
        return minWidth > 0 && minWidth < COMPACT_WIDTH_THRESHOLD_DP;
    }

    static int getMinHeightDp(AppWidgetManager manager, int appWidgetId) {
        if (manager == null) return 0;
        Bundle options = manager.getAppWidgetOptions(appWidgetId);
        if (options == null) return 0;
        return options.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 0);
    }

    static boolean isRtlSnapshot(JSONObject snapshot) {
        return snapshot != null && "rtl".equalsIgnoreCase(snapshot.optString("dir", "ltr"));
    }

    /** Erzeugt ein eindeutiges PendingIntent, das MainActivity mit dem gewünschten Widget-Ziel öffnet. */
    static PendingIntent createTargetPendingIntent(Context context, int appWidgetId, String rawTarget) {
        String safeTarget = LauscherWidgetsPlugin.sanitizeWidgetTarget(rawTarget);
        if (safeTarget == null) safeTarget = "home";

        Intent intent = new Intent(context, MainActivity.class);
        intent.setAction(Intent.ACTION_VIEW);
        intent.setData(Uri.parse("lauscher-widget://action/" + appWidgetId + "/" + Uri.encode(safeTarget)));
        intent.putExtra(WidgetSnapshotStore.EXTRA_WIDGET_TARGET, safeTarget);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);

        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            flags |= PendingIntent.FLAG_IMMUTABLE;
        }
        int requestCode = (appWidgetId * 31) ^ safeTarget.hashCode();
        return PendingIntent.getActivity(context, requestCode, intent, flags);
    }

    /** Erzeugt ein leichtgewichtiges abgerundetes Fortschrittsbalken-Bitmap in den aktiven Theme-Farben. */
    static Bitmap createProgressBarBitmap(int pct, int trackColor, int fillColor, boolean isRtl) {
        int clamped = Math.max(0, Math.min(100, pct));
        Bitmap bmp = Bitmap.createBitmap(PROGRESS_BITMAP_WIDTH, PROGRESS_BITMAP_HEIGHT, Bitmap.Config.ARGB_8888);
        Canvas canvas = new Canvas(bmp);
        Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        float radius = PROGRESS_BITMAP_HEIGHT * 0.5f;

        paint.setColor(trackColor);
        canvas.drawRoundRect(new RectF(0f, 0f, PROGRESS_BITMAP_WIDTH, PROGRESS_BITMAP_HEIGHT), radius, radius, paint);

        if (clamped > 0) {
            float fillWidth = Math.max(PROGRESS_BITMAP_HEIGHT, (PROGRESS_BITMAP_WIDTH * clamped) / 100f);
            paint.setColor(fillColor);
            if (isRtl) {
                canvas.drawRoundRect(
                    new RectF(PROGRESS_BITMAP_WIDTH - fillWidth, 0f, PROGRESS_BITMAP_WIDTH, PROGRESS_BITMAP_HEIGHT),
                    radius,
                    radius,
                    paint
                );
            } else {
                canvas.drawRoundRect(new RectF(0f, 0f, fillWidth, PROGRESS_BITMAP_HEIGHT), radius, radius, paint);
            }
        }
        return bmp;
    }

    /** Gemeinsame Reaktion auf Datums- oder Zeitzonenwechsel ohne geöffnete App. */
    public static boolean handleDateChangeBroadcast(Context context, Intent intent, Class<? extends AppWidgetProvider> providerClass) {
        if (context == null || intent == null || providerClass == null) return false;
        String action = intent.getAction();
        if (!Intent.ACTION_DATE_CHANGED.equals(action)
            && !Intent.ACTION_TIME_CHANGED.equals(action)
            && !Intent.ACTION_TIMEZONE_CHANGED.equals(action)) {
            return false;
        }
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        if (manager == null) return true;
        int[] ids = manager.getAppWidgetIds(new ComponentName(context, providerClass));
        if (ids == null || ids.length == 0) return true;
        if (providerClass == LauscherContinueWidgetProvider.class) {
            for (int id : ids) renderContinueWidget(context, manager, id);
        } else if (providerClass == LauscherDailyRoundWidgetProvider.class) {
            for (int id : ids) renderDailyRoundWidget(context, manager, id);
        } else if (providerClass == LauscherPathWidgetProvider.class) {
            for (int id : ids) renderPathWidget(context, manager, id);
        } else if (providerClass == LauscherHomeWidgetProvider.class) {
            for (int id : ids) renderHomeWidget(context, manager, id);
        } else if (providerClass == LauscherOverviewWidgetProvider.class) {
            for (int id : ids) renderOverviewWidget(context, manager, id);
        }
        return true;
    }

    private static String joinA11yParts(String... parts) {
        StringBuilder sb = new StringBuilder();
        for (String p : parts) {
            if (p == null) continue;
            String trimmed = p.trim();
            if (trimmed.isEmpty()) continue;
            if (sb.length() > 0) sb.append(" – ");
            sb.append(trimmed);
        }
        return sb.toString();
    }

    // ---------- 1. EINZEL-WIDGET: WEITERÜBEN ----------

    public static void renderContinueWidget(Context context, AppWidgetManager manager, int appWidgetId) {
        JSONObject snapshot = WidgetSnapshotStore.loadSnapshot(context);
        ResolvedPalette palette = new ResolvedPalette(context, snapshot);
        boolean compact = isCompactWidth(manager, appWidgetId);

        RemoteViews views = new RemoteViews(
            context.getPackageName(),
            compact ? R.layout.widget_continue_compact : R.layout.widget_continue
        );
        applyCardChrome(views, palette);

        JSONObject sec = snapshot != null ? snapshot.optJSONObject("continueCard") : null;
        String kicker = sec != null && !sec.optString("kicker", "").isEmpty()
            ? sec.optString("kicker")
            : context.getString(R.string.lauscher_widget_continue_kicker_default);
        String title = sec != null && !sec.optString("title", "").isEmpty()
            ? sec.optString("title")
            : context.getString(R.string.lauscher_widget_continue_title_default);
        String sub = sec != null ? sec.optString("sub", "") : "";
        String cta = sec != null && !sec.optString("cta", "").isEmpty()
            ? sec.optString("cta")
            : context.getString(R.string.lauscher_widget_continue_cta_default);
        String target = sec != null ? sec.optString("target", "continue") : "continue";

        views.setTextViewText(R.id.widgetContinueKicker, kicker);
        views.setTextColor(R.id.widgetContinueKicker, palette.inkMuted);

        views.setTextViewText(R.id.widgetContinueTitle, title);
        views.setTextColor(R.id.widgetContinueTitle, palette.inkPrimary);

        if (sub.isEmpty()) {
            views.setViewVisibility(R.id.widgetContinueSub, View.GONE);
        } else {
            views.setViewVisibility(R.id.widgetContinueSub, View.VISIBLE);
            views.setTextViewText(R.id.widgetContinueSub, sub);
            views.setTextColor(R.id.widgetContinueSub, palette.inkMuted);
        }

        tintImageView(views, R.id.widgetContinuePillBg, palette.btnPrimaryBg);
        tintImageView(views, R.id.widgetContinuePlayIcon, palette.btnPrimaryFg);
        views.setTextViewText(R.id.widgetContinueCta, cta);
        views.setTextColor(R.id.widgetContinueCta, palette.btnPrimaryFg);

        views.setContentDescription(R.id.widgetRoot, joinA11yParts(kicker, title, sub, cta));
        views.setOnClickPendingIntent(R.id.widgetRoot, createTargetPendingIntent(context, appWidgetId, target));
        manager.updateAppWidget(appWidgetId, views);
    }

    // ---------- 2. EINZEL-WIDGET: TAGESRUNDE ----------

    public static void renderDailyRoundWidget(Context context, AppWidgetManager manager, int appWidgetId) {
        JSONObject snapshot = WidgetSnapshotStore.loadSnapshot(context);
        ResolvedPalette palette = new ResolvedPalette(context, snapshot);
        boolean compact = isCompactWidth(manager, appWidgetId);

        RemoteViews views = new RemoteViews(
            context.getPackageName(),
            compact ? R.layout.widget_daily_round_compact : R.layout.widget_daily_round
        );
        applyCardChrome(views, palette);

        JSONObject sec = snapshot != null ? snapshot.optJSONObject("dailyRound") : null;
        String todayKey = WidgetSnapshotStore.getTodayKey();
        boolean doneToday = WidgetSnapshotStore.isDailyRoundDoneToday(sec, todayKey);
        String title = sec != null && !sec.optString("title", "").isEmpty()
            ? sec.optString("title")
            : context.getString(R.string.lauscher_widget_daily_round_label);
        String sub = sec != null
            ? WidgetSnapshotStore.getDailyRoundSubtitle(snapshot, sec, todayKey)
            : context.getString(R.string.lauscher_widget_daily_round_sub_default);
        if (sub.isEmpty()) {
            sub = context.getString(R.string.lauscher_widget_daily_round_sub_default);
        }
        String target = sec != null ? sec.optString("target", "round") : "round";

        tintImageView(views, R.id.widgetDailyTileBg, doneToday ? palette.sageSoft : palette.lilacSoft);
        tintImageView(views, R.id.widgetDailyIcon, doneToday ? palette.sageStrong : palette.lilacStrong);

        views.setTextViewText(R.id.widgetDailyTitle, title);
        views.setTextColor(R.id.widgetDailyTitle, palette.inkPrimary);

        views.setTextViewText(R.id.widgetDailySub, sub);
        views.setTextColor(R.id.widgetDailySub, palette.inkMuted);

        if (!compact) {
            tintImageView(views, R.id.widgetDailyChevron, palette.inkMuted);
        }

        views.setContentDescription(R.id.widgetRoot, joinA11yParts(title, sub));
        views.setOnClickPendingIntent(R.id.widgetRoot, createTargetPendingIntent(context, appWidgetId, target));
        manager.updateAppWidget(appWidgetId, views);
    }

    // ---------- 3. EINZEL-WIDGET: WEITER IM LERNPFAD ----------

    public static void renderPathWidget(Context context, AppWidgetManager manager, int appWidgetId) {
        JSONObject snapshot = WidgetSnapshotStore.loadSnapshot(context);
        ResolvedPalette palette = new ResolvedPalette(context, snapshot);
        boolean compact = isCompactWidth(manager, appWidgetId);

        RemoteViews views = new RemoteViews(
            context.getPackageName(),
            compact ? R.layout.widget_path_compact : R.layout.widget_path
        );
        applyCardChrome(views, palette);

        JSONObject sec = snapshot != null ? snapshot.optJSONObject("learningPath") : null;
        boolean hasActive = sec != null && sec.optBoolean("hasActive", false);
        String title = sec != null && !sec.optString("title", "").isEmpty()
            ? sec.optString("title")
            : context.getString(R.string.lauscher_widget_path_title_default);
        String sub = sec != null && !sec.optString("sub", "").isEmpty()
            ? sec.optString("sub")
            : context.getString(R.string.lauscher_widget_path_sub_default);
        int pct = sec != null ? Math.max(0, Math.min(100, sec.optInt("pct", 0))) : 0;
        String target = sec != null ? sec.optString("target", "paths") : "paths";

        tintImageView(views, R.id.widgetPathTileBg, palette.sageSoft);
        tintImageView(views, R.id.widgetPathIcon, palette.sageStrong);

        views.setTextViewText(R.id.widgetPathTitle, title);
        views.setTextColor(R.id.widgetPathTitle, palette.inkPrimary);

        views.setTextViewText(R.id.widgetPathSub, sub);
        views.setTextColor(R.id.widgetPathSub, palette.inkMuted);

        if (hasActive) {
            views.setViewVisibility(R.id.widgetPathBar, View.VISIBLE);
            views.setImageViewBitmap(
                R.id.widgetPathBar,
                createProgressBarBitmap(pct, palette.surfaceWarm, palette.sageStrong, isRtlSnapshot(snapshot))
            );
        } else {
            views.setViewVisibility(R.id.widgetPathBar, View.GONE);
        }

        if (!compact) {
            tintImageView(views, R.id.widgetPathChevron, palette.inkMuted);
        }

        String pctText = hasActive ? (pct + " %") : "";
        views.setContentDescription(R.id.widgetRoot, joinA11yParts(title, sub, pctText));
        views.setOnClickPendingIntent(R.id.widgetRoot, createTargetPendingIntent(context, appWidgetId, target));
        manager.updateAppWidget(appWidgetId, views);
    }

    // ---------- 4. KOMBI-WIDGET: STARTSEITEN-BLOCK (.home-action-group) ----------

    public static void renderHomeWidget(Context context, AppWidgetManager manager, int appWidgetId) {
        JSONObject snapshot = WidgetSnapshotStore.loadSnapshot(context);
        ResolvedPalette palette = new ResolvedPalette(context, snapshot);
        boolean isRtl = isRtlSnapshot(snapshot);
        String todayKey = WidgetSnapshotStore.getTodayKey();

        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_home);
        applyCardChrome(views, palette);

        int minHeight = getMinHeightDp(manager, appWidgetId);
        int maxRows = 4;
        if (minHeight > 0 && minHeight < HOME_TWO_ROW_MAX_HEIGHT_DP) {
            maxRows = 2;
        } else if (minHeight >= HOME_TWO_ROW_MAX_HEIGHT_DP && minHeight < HOME_THREE_ROW_MAX_HEIGHT_DP) {
            maxRows = 3;
        }

        // Zeile 1: Weiterüben (immer sichtbar)
        JSONObject cont = snapshot != null ? snapshot.optJSONObject("continueCard") : null;
        String contKicker = cont != null && !cont.optString("kicker", "").isEmpty()
            ? cont.optString("kicker")
            : context.getString(R.string.lauscher_widget_continue_kicker_default);
        String contTitle = cont != null && !cont.optString("title", "").isEmpty()
            ? cont.optString("title")
            : context.getString(R.string.lauscher_widget_continue_title_default);
        String contSub = cont != null ? cont.optString("sub", "") : "";
        String contCta = cont != null && !cont.optString("cta", "").isEmpty()
            ? cont.optString("cta")
            : context.getString(R.string.lauscher_widget_continue_cta_default);
        String contTarget = cont != null ? cont.optString("target", "continue") : "continue";

        views.setTextViewText(R.id.widgetHomeContinueKicker, contKicker);
        views.setTextColor(R.id.widgetHomeContinueKicker, palette.inkMuted);
        views.setTextViewText(R.id.widgetHomeContinueTitle, contTitle);
        views.setTextColor(R.id.widgetHomeContinueTitle, palette.inkPrimary);
        if (contSub.isEmpty()) {
            views.setViewVisibility(R.id.widgetHomeContinueSub, View.GONE);
        } else {
            views.setViewVisibility(R.id.widgetHomeContinueSub, View.VISIBLE);
            views.setTextViewText(R.id.widgetHomeContinueSub, contSub);
            views.setTextColor(R.id.widgetHomeContinueSub, palette.inkMuted);
        }
        tintImageView(views, R.id.widgetHomeContinuePillBg, palette.btnPrimaryBg);
        tintImageView(views, R.id.widgetHomeContinuePlayIcon, palette.btnPrimaryFg);
        views.setTextViewText(R.id.widgetHomeContinueCta, contCta);
        views.setTextColor(R.id.widgetHomeContinueCta, palette.btnPrimaryFg);
        views.setContentDescription(R.id.widgetHomeContinueRow, joinA11yParts(contKicker, contTitle, contSub, contCta));
        views.setOnClickPendingIntent(R.id.widgetHomeContinueRow, createTargetPendingIntent(context, appWidgetId, contTarget));
        int shownRows = 1;

        // Zeile 2: Lernpfad
        JSONObject pathSec = snapshot != null ? snapshot.optJSONObject("learningPath") : null;
        boolean showPath = pathSec != null && pathSec.optBoolean("visibleInHome", false) && shownRows < maxRows;
        if (showPath) {
            shownRows += 1;
            String pathTitle = pathSec.optString("title", context.getString(R.string.lauscher_widget_path_title_default));
            String pathSub = pathSec.optString("sub", "");
            int pct = Math.max(0, Math.min(100, pathSec.optInt("pct", 0)));
            String pathTarget = pathSec.optString("target", "paths");

            views.setViewVisibility(R.id.widgetHomeDivider1, View.VISIBLE);
            tintImageView(views, R.id.widgetHomeDivider1, palette.borderSoft);
            views.setViewVisibility(R.id.widgetHomePathRow, View.VISIBLE);
            tintImageView(views, R.id.widgetHomePathTileBg, palette.sageSoft);
            tintImageView(views, R.id.widgetHomePathIcon, palette.sageStrong);
            views.setTextViewText(R.id.widgetHomePathTitle, pathTitle);
            views.setTextColor(R.id.widgetHomePathTitle, palette.inkPrimary);
            views.setTextViewText(R.id.widgetHomePathSub, pathSub);
            views.setTextColor(R.id.widgetHomePathSub, palette.inkMuted);
            views.setImageViewBitmap(R.id.widgetHomePathBar, createProgressBarBitmap(pct, palette.surfaceWarm, palette.sageStrong, isRtl));
            tintImageView(views, R.id.widgetHomePathChevron, palette.inkMuted);
            views.setContentDescription(R.id.widgetHomePathRow, joinA11yParts(pathTitle, pathSub, pct + " %"));
            views.setOnClickPendingIntent(R.id.widgetHomePathRow, createTargetPendingIntent(context, appWidgetId, pathTarget));
        } else {
            views.setViewVisibility(R.id.widgetHomeDivider1, View.GONE);
            views.setViewVisibility(R.id.widgetHomePathRow, View.GONE);
        }

        // Zeile 3: Tagesrunde (ohne Snapshot als einladende Vorschau sichtbar)
        JSONObject dailySec = snapshot != null ? snapshot.optJSONObject("dailyRound") : null;
        boolean dailyAllowed = snapshot == null || (dailySec != null && dailySec.optBoolean("visibleInHome", false));
        boolean showDaily = dailyAllowed && shownRows < maxRows;
        if (showDaily) {
            shownRows += 1;
            boolean doneToday = WidgetSnapshotStore.isDailyRoundDoneToday(dailySec, todayKey);
            String dailyTitle = dailySec != null && !dailySec.optString("title", "").isEmpty()
                ? dailySec.optString("title")
                : context.getString(R.string.lauscher_widget_daily_round_label);
            String dailySub = dailySec != null
                ? WidgetSnapshotStore.getDailyRoundSubtitle(snapshot, dailySec, todayKey)
                : context.getString(R.string.lauscher_widget_daily_round_sub_default);
            if (dailySub.isEmpty()) dailySub = context.getString(R.string.lauscher_widget_daily_round_sub_default);
            String dailyTarget = dailySec != null ? dailySec.optString("target", "round") : "round";

            views.setViewVisibility(R.id.widgetHomeDivider2, View.VISIBLE);
            tintImageView(views, R.id.widgetHomeDivider2, palette.borderSoft);
            views.setViewVisibility(R.id.widgetHomeDailyRow, View.VISIBLE);
            tintImageView(views, R.id.widgetHomeDailyTileBg, doneToday ? palette.sageSoft : palette.lilacSoft);
            tintImageView(views, R.id.widgetHomeDailyIcon, doneToday ? palette.sageStrong : palette.lilacStrong);
            views.setTextViewText(R.id.widgetHomeDailyTitle, dailyTitle);
            views.setTextColor(R.id.widgetHomeDailyTitle, palette.inkPrimary);
            views.setTextViewText(R.id.widgetHomeDailySub, dailySub);
            views.setTextColor(R.id.widgetHomeDailySub, palette.inkMuted);
            tintImageView(views, R.id.widgetHomeDailyChevron, palette.inkMuted);
            views.setContentDescription(R.id.widgetHomeDailyRow, joinA11yParts(dailyTitle, dailySub));
            views.setOnClickPendingIntent(R.id.widgetHomeDailyRow, createTargetPendingIntent(context, appWidgetId, dailyTarget));
        } else {
            views.setViewVisibility(R.id.widgetHomeDivider2, View.GONE);
            views.setViewVisibility(R.id.widgetHomeDailyRow, View.GONE);
        }

        // Zeile 4: Gerade knifflig
        JSONObject trickySec = snapshot != null ? snapshot.optJSONObject("tricky") : null;
        boolean showTricky = trickySec != null && trickySec.optBoolean("visibleInHome", false) && shownRows < maxRows;
        if (showTricky) {
            String trickyCtx = trickySec.optString("context", context.getString(R.string.lauscher_widget_tricky_context_default));
            String trickyPair = trickySec.optString("pair", "");
            String trickyAction = trickySec.optString("action", context.getString(R.string.lauscher_widget_tricky_action_default));
            String trickyTarget = trickySec.optString("target", "tricky");

            views.setViewVisibility(R.id.widgetHomeDivider3, View.VISIBLE);
            tintImageView(views, R.id.widgetHomeDivider3, palette.borderSoft);
            views.setViewVisibility(R.id.widgetHomeTrickyRow, View.VISIBLE);
            views.setTextViewText(R.id.widgetHomeTrickyContext, trickyCtx);
            views.setTextColor(R.id.widgetHomeTrickyContext, palette.inkMuted);
            views.setTextViewText(R.id.widgetHomeTrickyPair, trickyPair);
            views.setTextColor(R.id.widgetHomeTrickyPair, palette.inkPrimary);
            views.setTextViewText(R.id.widgetHomeTrickyAction, trickyAction);
            views.setTextColor(R.id.widgetHomeTrickyAction, palette.peachStrong);
            views.setContentDescription(R.id.widgetHomeTrickyRow, joinA11yParts(trickyAction, trickyPair, trickyCtx));
            views.setOnClickPendingIntent(R.id.widgetHomeTrickyRow, createTargetPendingIntent(context, appWidgetId, trickyTarget));
        } else {
            views.setViewVisibility(R.id.widgetHomeDivider3, View.GONE);
            views.setViewVisibility(R.id.widgetHomeTrickyRow, View.GONE);
        }

        manager.updateAppWidget(appWidgetId, views);
    }

    // ---------- 5. WIDGET: ÜBE-ÜBERSICHT (#spaceOverviewCard) ----------

    /** Zeichnet den 7-Tage-Wochenstreifen inkl. lokalisierter Wochentags-Kürzel und Heute-Markierung. */
    static Bitmap createWeeklyStripBitmap(
        boolean[] practiced,
        String[] labels,
        int todayIdx,
        ResolvedPalette palette,
        boolean isRtl
    ) {
        Bitmap bmp = Bitmap.createBitmap(WEEK_STRIP_WIDTH, WEEK_STRIP_HEIGHT, Bitmap.Config.ARGB_8888);
        Canvas canvas = new Canvas(bmp);
        Paint barPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        Paint strokePaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        strokePaint.setStyle(Paint.Style.STROKE);
        strokePaint.setStrokeWidth(3f);
        strokePaint.setColor(palette.inkPrimary);

        Paint textPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        textPaint.setTextAlign(Paint.Align.CENTER);
        textPaint.setTextSize(22f);

        float gap = 12f;
        float barW = (WEEK_STRIP_WIDTH - gap * 6f) / 7f;
        float barTop = 4f;
        float barH = 26f;
        float radius = 10f;

        for (int i = 0; i < 7; i++) {
            int col = isRtl ? (6 - i) : i;
            float left = col * (barW + gap);
            RectF rect = new RectF(left, barTop, left + barW, barTop + barH);
            boolean done = practiced != null && i < practiced.length && practiced[i];
            boolean isToday = i == todayIdx;

            barPaint.setColor(done ? palette.sageStrong : palette.surfaceWarm);
            canvas.drawRoundRect(rect, radius, radius, barPaint);
            if (isToday) {
                RectF inset = new RectF(left + 1.5f, barTop + 1.5f, left + barW - 1.5f, barTop + barH - 1.5f);
                canvas.drawRoundRect(inset, radius - 1f, radius - 1f, strokePaint);
            }

            String lbl = (labels != null && i < labels.length && labels[i] != null) ? labels[i] : "";
            textPaint.setColor(isToday ? palette.inkPrimary : palette.inkMuted);
            textPaint.setTypeface(isToday ? Typeface.DEFAULT_BOLD : Typeface.DEFAULT);
            canvas.drawText(lbl, left + barW * 0.5f, barTop + barH + 28f, textPaint);
        }
        return bmp;
    }

    /** Zeichnet das kompakte 4-Wochen-Aktivitätsraster (4×7 Tage) mit 3 Salbei-Stufen, Heute-Rahmen & Prüfungs-Punkt. */
    static Bitmap createCalendarGridBitmap(
        JSONArray recentDays,
        String todayKey,
        ResolvedPalette palette,
        boolean isRtl
    ) {
        Bitmap bmp = Bitmap.createBitmap(CAL_GRID_WIDTH, CAL_GRID_HEIGHT, Bitmap.Config.ARGB_8888);
        Canvas canvas = new Canvas(bmp);
        Paint cellPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        Paint todayPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        todayPaint.setStyle(Paint.Style.STROKE);
        todayPaint.setStrokeWidth(3f);
        todayPaint.setColor(palette.inkPrimary);
        Paint examPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        examPaint.setColor(palette.examDot);

        int cols = 7;
        int rows = 4;
        float gapX = 10f;
        float gapY = 8f;
        float cellW = (CAL_GRID_WIDTH - gapX * (cols - 1)) / cols;
        float cellH = (CAL_GRID_HEIGHT - gapY * (rows - 1)) / rows;
        float radius = 8f;

        int total = recentDays != null ? Math.min(cols * rows, recentDays.length()) : 0;
        for (int idx = 0; idx < cols * rows; idx++) {
            int r = idx / cols;
            int logicalCol = idx % cols;
            int col = isRtl ? (cols - 1 - logicalCol) : logicalCol;
            float left = col * (cellW + gapX);
            float top = r * (cellH + gapY);
            RectF rect = new RectF(left, top, left + cellW, top + cellH);

            JSONObject cell = idx < total ? recentDays.optJSONObject(idx) : null;
            String day = cell != null ? cell.optString("day", "") : "";
            int lvl = cell != null ? cell.optInt("lvl", 0) : 0;
            boolean exam = cell != null && cell.optBoolean("exam", false);
            boolean isToday = !day.isEmpty() && day.equals(todayKey);
            boolean isFuture = !day.isEmpty() && todayKey != null && day.compareTo(todayKey) > 0;

            int fill;
            if (lvl >= 3) fill = palette.calLvl3;
            else if (lvl == 2) fill = palette.calLvl2;
            else if (lvl == 1) fill = palette.calLvl1;
            else fill = palette.surfaceWarm;

            cellPaint.setColor(fill);
            cellPaint.setAlpha(isFuture && lvl == 0 ? 115 : Color.alpha(fill));
            canvas.drawRoundRect(rect, radius, radius, cellPaint);

            if (isToday) {
                RectF inset = new RectF(left + 1.5f, top + 1.5f, left + cellW - 1.5f, top + cellH - 1.5f);
                canvas.drawRoundRect(inset, radius - 1f, radius - 1f, todayPaint);
            }
            if (exam) {
                float cx = isRtl ? (left + 10f) : (left + cellW - 10f);
                float cy = top + 10f;
                canvas.drawCircle(cx, cy, 4.5f, examPaint);
            }
        }
        return bmp;
    }

    public static void renderOverviewWidget(Context context, AppWidgetManager manager, int appWidgetId) {
        JSONObject snapshot = WidgetSnapshotStore.loadSnapshot(context);
        ResolvedPalette palette = new ResolvedPalette(context, snapshot);
        boolean compact = isCompactWidth(manager, appWidgetId);
        boolean isRtl = isRtlSnapshot(snapshot);
        String todayKey = WidgetSnapshotStore.getTodayKey();

        RemoteViews views = new RemoteViews(
            context.getPackageName(),
            compact ? R.layout.widget_overview_compact : R.layout.widget_overview
        );
        applyCardChrome(views, palette);

        JSONObject sec = snapshot != null ? snapshot.optJSONObject("overview") : null;
        String title = sec != null && !sec.optString("title", "").isEmpty()
            ? sec.optString("title")
            : context.getString(R.string.lauscher_widget_overview_title_default);
        String target = sec != null ? sec.optString("target", "space:overview") : "space:overview";

        tintImageView(views, R.id.widgetOverviewTileBg, palette.sageSoft);
        tintImageView(views, R.id.widgetOverviewIcon, palette.sageStrong);
        views.setTextViewText(R.id.widgetOverviewTitle, title);
        views.setTextColor(R.id.widgetOverviewTitle, palette.inkPrimary);
        if (!compact) {
            tintImageView(views, R.id.widgetOverviewChevron, palette.inkMuted);
        }

        boolean statsEnabled = sec != null && sec.optBoolean("statsEnabled", false);
        boolean showCalendar = sec != null && sec.optBoolean("showCalendar", false);

        String a11ySummary;
        if (sec == null) {
            // Noch kein Snapshot (z. B. vor erstem App-Start)
            views.setViewVisibility(R.id.widgetOverviewStatsBox, View.GONE);
            views.setViewVisibility(R.id.widgetOverviewNoStatsBox, View.VISIBLE);
            String fallbackSub = context.getString(R.string.lauscher_widget_overview_sub_default);
            views.setTextViewText(R.id.widgetOverviewNoStatsTitle, title);
            views.setTextColor(R.id.widgetOverviewNoStatsTitle, palette.inkPrimary);
            views.setTextViewText(R.id.widgetOverviewNoStatsSub, fallbackSub);
            views.setTextColor(R.id.widgetOverviewNoStatsSub, palette.inkMuted);
            if (!compact) views.setViewVisibility(R.id.widgetOverviewMonthSummary, View.GONE);
            a11ySummary = joinA11yParts(title, fallbackSub);
        } else if (!statsEnabled && !showCalendar) {
            // Freiwillige Übungsstatistik ausgeschaltet und keine Altdaten → respektvoller Lernstand statt leerem Kalender
            views.setViewVisibility(R.id.widgetOverviewStatsBox, View.GONE);
            views.setViewVisibility(R.id.widgetOverviewNoStatsBox, View.VISIBLE);
            String noStatsTitle = sec.optString("noStatsTitle", title);
            String noStatsSub = sec.optString("noStatsSub", context.getString(R.string.lauscher_widget_overview_sub_default));
            views.setTextViewText(R.id.widgetOverviewNoStatsTitle, noStatsTitle);
            views.setTextColor(R.id.widgetOverviewNoStatsTitle, palette.inkPrimary);
            views.setTextViewText(R.id.widgetOverviewNoStatsSub, noStatsSub);
            views.setTextColor(R.id.widgetOverviewNoStatsSub, palette.inkMuted);
            if (!compact) views.setViewVisibility(R.id.widgetOverviewMonthSummary, View.GONE);
            a11ySummary = joinA11yParts(title, noStatsTitle, noStatsSub);
        } else {
            views.setViewVisibility(R.id.widgetOverviewNoStatsBox, View.GONE);
            views.setViewVisibility(R.id.widgetOverviewStatsBox, View.VISIBLE);

            boolean inSnapshotWeek = WidgetSnapshotStore.isWithinSnapshotWeek(sec, todayKey);
            int weeklyGoal = statsEnabled ? sec.optInt("weeklyGoal", 0) : 0;
            String monthSummary = sec.optString("monthSummary", "");

            if (!compact) {
                if (monthSummary.isEmpty()) {
                    views.setViewVisibility(R.id.widgetOverviewMonthSummary, View.GONE);
                } else {
                    views.setViewVisibility(R.id.widgetOverviewMonthSummary, View.VISIBLE);
                    views.setTextViewText(R.id.widgetOverviewMonthSummary, monthSummary);
                    views.setTextColor(R.id.widgetOverviewMonthSummary, palette.inkMuted);
                }
            }

            // Wochenziel-Kopfzeile & Badge
            String goalLabel = "";
            String badgeText = "";
            if (statsEnabled && weeklyGoal > 0) {
                goalLabel = inSnapshotWeek
                    ? sec.optString("weekGoalLabel", "")
                    : sec.optString("weekGoalEmptyLabel", sec.optString("weekGoalLabel", ""));
                boolean reached = inSnapshotWeek && sec.optBoolean("weekGoalReached", false);
                badgeText = reached ? sec.optString("weekGoalReachedLabel", "") : "";
            } else if (compact && !monthSummary.isEmpty()) {
                goalLabel = monthSummary;
            }

            if (goalLabel.isEmpty()) {
                views.setViewVisibility(R.id.widgetOverviewGoalRow, View.GONE);
            } else {
                views.setViewVisibility(R.id.widgetOverviewGoalRow, View.VISIBLE);
                views.setTextViewText(R.id.widgetOverviewGoalText, goalLabel);
                views.setTextColor(R.id.widgetOverviewGoalText, palette.inkSecondary);
                if (!compact) {
                    if (badgeText.isEmpty()) {
                        views.setViewVisibility(R.id.widgetOverviewGoalBadgeWrap, View.GONE);
                    } else {
                        views.setViewVisibility(R.id.widgetOverviewGoalBadgeWrap, View.VISIBLE);
                        tintImageView(views, R.id.widgetOverviewGoalBadgeBg, palette.sageSoft);
                        views.setTextViewText(R.id.widgetOverviewGoalBadge, badgeText);
                        views.setTextColor(R.id.widgetOverviewGoalBadge, palette.sageStrong);
                    }
                }
            }

            // 7-Tage-Wochenbalken
            boolean[] weekPracticed = new boolean[7];
            JSONArray rawWeek = sec.optJSONArray("weekDayPracticed");
            if (inSnapshotWeek && rawWeek != null) {
                for (int i = 0; i < 7 && i < rawWeek.length(); i++) {
                    weekPracticed[i] = rawWeek.optInt(i, 0) != 0;
                }
            }
            String[] weekLabels = new String[7];
            JSONArray rawLabels = sec.optJSONArray("weekWeekdayLabels");
            if (rawLabels != null) {
                for (int i = 0; i < 7 && i < rawLabels.length(); i++) {
                    weekLabels[i] = rawLabels.optString(i, "");
                }
            }
            int todayIdx = WidgetSnapshotStore.getTodayIndexInWeek(sec, todayKey);
            if (statsEnabled && (weeklyGoal > 0 || compact)) {
                views.setViewVisibility(R.id.widgetOverviewWeekStrip, View.VISIBLE);
                views.setImageViewBitmap(
                    R.id.widgetOverviewWeekStrip,
                    createWeeklyStripBitmap(weekPracticed, weekLabels, todayIdx, palette, isRtl)
                );
            } else {
                views.setViewVisibility(R.id.widgetOverviewWeekStrip, View.GONE);
            }

            // 4-Wochen-Aktivitätsraster im breiten Layout
            if (!compact) {
                JSONArray recentDays = sec.optJSONArray("recentDays");
                if (showCalendar && recentDays != null && recentDays.length() > 0) {
                    views.setViewVisibility(R.id.widgetOverviewCalendarGrid, View.VISIBLE);
                    views.setImageViewBitmap(
                        R.id.widgetOverviewCalendarGrid,
                        createCalendarGridBitmap(recentDays, todayKey, palette, isRtl)
                    );
                } else {
                    views.setViewVisibility(R.id.widgetOverviewCalendarGrid, View.GONE);
                }
            }

            a11ySummary = joinA11yParts(title, goalLabel, badgeText, monthSummary);
        }

        views.setContentDescription(R.id.widgetRoot, a11ySummary);
        views.setOnClickPendingIntent(R.id.widgetRoot, createTargetPendingIntent(context, appWidgetId, target));
        manager.updateAppWidget(appWidgetId, views);
    }
}
