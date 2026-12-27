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
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.widget.RemoteViews;
import org.json.JSONObject;

/**
 * Lauscher • Gemeinsamer RemoteViews-Renderer für alle Android-Homescreen-Widgets.
 *
 * Übernimmt dynamisch die aufgelösten Farben des aktiven Lauscher-Themes (inkl. Hell/Dunkel),
 * erzeugt eindeutige PendingIntents für die App-Ziele und passt Layouts bei Größenänderungen an.
 */
public final class WidgetRenderer {

    private static final int COMPACT_WIDTH_THRESHOLD_DP = 200;
    private static final int PROGRESS_BITMAP_WIDTH = 240;
    private static final int PROGRESS_BITMAP_HEIGHT = 12;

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
}
