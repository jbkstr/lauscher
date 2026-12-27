package de.jbkstr.lauscher;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.appwidget.AppWidgetProviderInfo;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.res.ColorStateList;
import android.content.res.Configuration;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.graphics.drawable.Icon;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.DisplayMetrics;
import android.util.SizeF;
import android.view.View;
import android.widget.RemoteViews;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.json.JSONObject;

/**
 * Lauscher • Baut die RemoteViews aller Android-Homescreen-Widgets.
 *
 * - Hell oder Dunkel richtet sich nach dem Gerät, nicht nach der App. Ab Android 12 reisen beide Fassungen mit,
 *   der Launcher schaltet dann sofort um, auch wenn Lauscher nicht läuft. Wer in WidgetConfigActivity Hell oder
 *   Dunkel fest einstellt, bekommt nur diese Fassung (WidgetLook).
 * - Größe: Jede vom Launcher gemeldete Größe (Hoch- und Querformat) bekommt ein eigenes, passend gezeichnetes Bild.
 * - Form: Die Karte füllt das Widget randlos. Die Ecken folgen ab Android 12 dem Radius des Launchers.
 * - Inhalte malt WidgetPainter in der App-Schrift, vorgelesen wird die contentDescription der Zeile.
 */
public final class WidgetRenderer {

    static final String ACTION_NEW_DAY = "de.jbkstr.lauscher.action.WIDGET_NEW_DAY";

    private static final float HOME_ROW_MIN_HEIGHT_DP = 58f;
    private static final int MAX_SIZES = 4;
    private static final long NEW_DAY_WINDOW_MS = 10 * 60 * 1000L;

    private static final int[] HOME_ROW_IDS = { R.id.widgetRow1, R.id.widgetRow2, R.id.widgetRow3, R.id.widgetRow4 };
    private static final int[] HOME_IMAGE_IDS = { R.id.widgetRowImage1, R.id.widgetRowImage2, R.id.widgetRowImage3, R.id.widgetRowImage4 };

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
        final int sage;
        final int sageSoft;
        final int sageStrong;
        final int onStrongAccent;
        final int statusOkText;
        final int lilacSoft;
        final int lilacStrong;
        final int peachStrong;

        ResolvedPalette(Context context, JSONObject snapshot, boolean dark, int inkBoost) {
            JSONObject pal = snapshot != null ? snapshot.optJSONObject(dark ? "paletteDark" : "paletteLight") : null;
            // Rückfallfarben aus values/ bzw. values-night/ passend zum gewünschten Modus, nicht zum momentanen
            Configuration config = new Configuration(context.getResources().getConfiguration());
            config.uiMode = (config.uiMode & ~Configuration.UI_MODE_NIGHT_MASK)
                | (dark ? Configuration.UI_MODE_NIGHT_YES : Configuration.UI_MODE_NIGHT_NO);
            Context themed = context.createConfigurationContext(config);
            this.surfaceCard = WidgetSnapshotStore.parseColorSafe(pal, "surfaceCard", themed.getColor(R.color.lauscher_widget_surface_card));
            this.surfaceWarm = WidgetSnapshotStore.parseColorSafe(pal, "surfaceWarm", themed.getColor(R.color.lauscher_widget_surface_warm));
            this.borderSoft = WidgetSnapshotStore.parseColorSafe(pal, "borderSoft", themed.getColor(R.color.lauscher_widget_border_soft));
            this.inkPrimary = WidgetSnapshotStore.parseColorSafe(pal, "inkPrimary", themed.getColor(R.color.lauscher_widget_ink_primary));
            int secondary = WidgetSnapshotStore.parseColorSafe(pal, "inkSecondary", themed.getColor(R.color.lauscher_widget_ink_secondary));
            int muted = WidgetSnapshotStore.parseColorSafe(pal, "inkMuted", themed.getColor(R.color.lauscher_widget_ink_muted));
            this.inkSecondary = inkBoost >= 2 ? inkPrimary : secondary;
            this.inkMuted = inkBoost >= 2 ? inkPrimary : (inkBoost == 1 ? secondary : muted);
            this.btnPrimaryBg = WidgetSnapshotStore.parseColorSafe(pal, "btnPrimaryBg", themed.getColor(R.color.lauscher_widget_btn_primary_bg));
            this.btnPrimaryFg = WidgetSnapshotStore.parseColorSafe(pal, "btnPrimaryFg", themed.getColor(R.color.lauscher_widget_btn_primary_fg));
            this.sage = WidgetSnapshotStore.parseColorSafe(pal, "sage", themed.getColor(R.color.lauscher_widget_sage));
            this.sageSoft = WidgetSnapshotStore.parseColorSafe(pal, "sageSoft", themed.getColor(R.color.lauscher_widget_sage_soft));
            this.sageStrong = WidgetSnapshotStore.parseColorSafe(pal, "sageStrong", themed.getColor(R.color.lauscher_widget_sage_strong));
            this.onStrongAccent = WidgetSnapshotStore.parseColorSafe(pal, "onStrongAccent", themed.getColor(R.color.lauscher_widget_on_strong_accent));
            this.statusOkText = WidgetSnapshotStore.parseColorSafe(pal, "statusOkText", themed.getColor(R.color.lauscher_widget_status_ok_text));
            this.lilacSoft = WidgetSnapshotStore.parseColorSafe(pal, "lilacSoft", themed.getColor(R.color.lauscher_widget_lilac_soft));
            this.lilacStrong = WidgetSnapshotStore.parseColorSafe(pal, "lilacStrong", themed.getColor(R.color.lauscher_widget_lilac_strong));
            this.peachStrong = WidgetSnapshotStore.parseColorSafe(pal, "peachStrong", themed.getColor(R.color.lauscher_widget_peach_strong));
        }
    }

    static int withAlpha(int color, int alpha) {
        return Color.argb(Color.alpha(color) * alpha / 255, Color.red(color), Color.green(color), Color.blue(color));
    }

    static boolean isRtlSnapshot(JSONObject snapshot) {
        return snapshot != null && "rtl".equalsIgnoreCase(snapshot.optString("dir", "ltr"));
    }

    static boolean isDeviceDark(Context context) {
        int nightMode = context.getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK;
        return nightMode == Configuration.UI_MODE_NIGHT_YES;
    }

    // ---------- ZEICHENAUFTRAG: GRÖSSEN, HELL/DUNKEL, BILDER ----------

    private interface Drawer {
        void draw(WidgetPainter painter, ResolvedPalette palette);
    }

    private interface SizeBuilder {
        RemoteViews build(Stage stage, SizeF size);
    }

    /** Alles, was für einen Durchlauf feststeht: Daten, beide Paletten und die Bildauflösung. */
    private static final class Stage {
        final Context context;
        final JSONObject snapshot;
        final int appWidgetId;
        final WidgetLook look;
        final boolean bothModes;
        final ResolvedPalette light;
        final ResolvedPalette dark;
        final float density;
        private int sizeCount = 1;

        Stage(Context context, JSONObject snapshot, int appWidgetId, WidgetLook look) {
            this.context = context;
            this.snapshot = snapshot;
            this.appWidgetId = appWidgetId;
            this.look = look;
            this.bothModes = Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && look.followsDevice();
            this.light = new ResolvedPalette(context, snapshot, false, look.inkBoost());
            this.dark = new ResolvedPalette(context, snapshot, true, look.inkBoost());
            this.density = context.getResources().getDisplayMetrics().density;
        }

        /** Android erlaubt je Widget Bilder bis zum 1,5-Fachen des Bildschirms. Sehr große Widgets rechnen etwas gröber. */
        float pixelsPerDp(SizeF size) {
            DisplayMetrics dm = context.getResources().getDisplayMetrics();
            float budget = dm.widthPixels * (float) dm.heightPixels * 1.2f / (sizeCount * (bothModes ? 2 : 1));
            return Math.min(density, (float) Math.sqrt(budget / (size.getWidth() * size.getHeight())));
        }

        /** Die eine Palette, wenn nicht beide mitreisen: fest eingestellt oder nach dem momentanen Gerätemodus. */
        ResolvedPalette single() {
            boolean useDark = look.followsDevice() ? isDeviceDark(context) : WidgetLook.MODE_DARK.equals(look.mode);
            return useDark ? dark : light;
        }

        /** Färbt die randlose Kartenfläche und setzt ihre Deckkraft. */
        void applyCard(RemoteViews views) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                // Auch bei festem Modus per Tönung: Ein Farbfilter bliebe beim Zurückstellen auf „System“ am Launcher hängen
                views.setColorStateList(
                    R.id.widgetCardBg,
                    "setImageTintList",
                    ColorStateList.valueOf((bothModes ? light : single()).surfaceCard),
                    ColorStateList.valueOf((bothModes ? dark : single()).surfaceCard)
                );
            } else {
                views.setInt(R.id.widgetCardBg, "setColorFilter", single().surfaceCard);
            }
            views.setInt(R.id.widgetCardBg, "setImageAlpha", look.backgroundAlpha());
        }

        void setImage(RemoteViews views, int viewId, SizeF size, float pxPerDp, Drawer drawer) {
            if (bothModes) {
                views.setIcon(
                    viewId,
                    "setImageIcon",
                    Icon.createWithBitmap(paint(light, size, pxPerDp, drawer)),
                    Icon.createWithBitmap(paint(dark, size, pxPerDp, drawer))
                );
            } else {
                views.setImageViewBitmap(viewId, paint(single(), size, pxPerDp, drawer));
            }
        }

        private Bitmap paint(ResolvedPalette palette, SizeF size, float pxPerDp, Drawer drawer) {
            WidgetPainter painter = new WidgetPainter(context, palette, snapshot, size.getWidth(), size.getHeight(), pxPerDp);
            drawer.draw(painter, palette);
            return painter.getBitmap();
        }

        PendingIntent open(String target) {
            return createTargetPendingIntent(context, appWidgetId, target);
        }
    }

    /**
     * Größen in dp. Ab Android 12 meldet der Launcher sie genau. Davor gilt laut Android:
     * Hochformat = kleinste Breite × größte Höhe, Querformat = größte Breite × kleinste Höhe.
     */
    private static List<SizeF> getSizes(AppWidgetManager manager, int appWidgetId, SizeF fallback) {
        List<SizeF> sizes = new ArrayList<>();
        Bundle options = manager.getAppWidgetOptions(appWidgetId);
        if (options != null) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                ArrayList<SizeF> reported = options.getParcelableArrayList(AppWidgetManager.OPTION_APPWIDGET_SIZES);
                if (reported != null) {
                    for (SizeF size : reported) addSize(sizes, size.getWidth(), size.getHeight());
                }
            }
            if (sizes.isEmpty()) {
                addSize(sizes, options.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 0), options.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 0));
                addSize(sizes, options.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH, 0), options.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 0));
            }
        }
        if (sizes.isEmpty()) sizes.add(fallback);
        return sizes;
    }

    private static void addSize(List<SizeF> sizes, float width, float height) {
        if (width < 40f || height < 40f || sizes.size() >= MAX_SIZES) return;
        SizeF size = new SizeF(width, height);
        if (!sizes.contains(size)) sizes.add(size);
    }

    private static RemoteViews buildForSizes(Stage stage, List<SizeF> sizes, SizeBuilder builder) {
        stage.sizeCount = sizes.size();
        if (sizes.size() == 1) return builder.build(stage, sizes.get(0));
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            Map<SizeF, RemoteViews> views = new LinkedHashMap<>();
            for (SizeF size : sizes) views.put(size, builder.build(stage, size));
            return new RemoteViews(views);
        }
        return new RemoteViews(builder.build(stage, sizes.get(1)), builder.build(stage, sizes.get(0)));
    }

    /** Karte mit einem einzigen Antipp-Ziel. */
    private static RemoteViews buildCard(Stage stage, SizeF size, String description, String target, Drawer drawer) {
        RemoteViews views = new RemoteViews(stage.context.getPackageName(), R.layout.widget_card);
        stage.applyCard(views);
        stage.setImage(views, R.id.widgetImage, size, stage.pixelsPerDp(size), drawer);
        views.setContentDescription(android.R.id.background, description);
        views.setOnClickPendingIntent(android.R.id.background, stage.open(target));
        return views;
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

        int requestCode = (appWidgetId * 31) ^ safeTarget.hashCode();
        return PendingIntent.getActivity(context, requestCode, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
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

    // ---------- DATUMSWECHSEL ----------

    /**
     * Stellt die Widgets kurz nach Mitternacht um („Heute geschafft“, Kalender, Wochenziel). Android liefert
     * DATE_CHANGED seit Version 8 nicht mehr an Apps im Hintergrund, deshalb ein ungenauer Wecker ohne Aufwecken:
     * Schläft das Gerät, kommt er beim nächsten Einschalten.
     */
    private static void scheduleNewDayUpdate(Context context) {
        AlarmManager alarms = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (alarms == null) return;
        Calendar next = Calendar.getInstance();
        next.add(Calendar.DAY_OF_MONTH, 1);
        next.set(Calendar.HOUR_OF_DAY, 0);
        next.set(Calendar.MINUTE, 0);
        next.set(Calendar.SECOND, 5);
        next.set(Calendar.MILLISECOND, 0);
        Intent intent = new Intent(context, LauscherHomeWidgetProvider.class).setAction(ACTION_NEW_DAY);
        PendingIntent pending = PendingIntent.getBroadcast(context, 0, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        alarms.setWindow(AlarmManager.RTC, next.getTimeInMillis(), NEW_DAY_WINDOW_MS, pending);
    }

    /** Gemeinsame Reaktion auf Tages-, Uhrzeit- oder Zeitzonenwechsel ohne geöffnete App. */
    public static boolean handleDateChangeBroadcast(Context context, Intent intent, Class<? extends AppWidgetProvider> providerClass) {
        if (context == null || intent == null || providerClass == null) return false;
        String action = intent.getAction();
        if (ACTION_NEW_DAY.equals(action)) {
            WidgetSnapshotStore.notifyAllWidgetsUpdated(context);
            return true;
        }
        if (!Intent.ACTION_DATE_CHANGED.equals(action)
            && !Intent.ACTION_TIME_CHANGED.equals(action)
            && !Intent.ACTION_TIMEZONE_CHANGED.equals(action)) {
            return false;
        }
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        if (manager == null) return true;
        int[] ids = manager.getAppWidgetIds(new ComponentName(context, providerClass));
        if (ids == null) return true;
        for (int id : ids) renderWidget(context, manager, id, providerClass);
        return true;
    }

    // ---------- INHALTE AUS DEM SNAPSHOT ----------

    private static JSONObject section(JSONObject snapshot, String key) {
        return snapshot != null ? snapshot.optJSONObject(key) : null;
    }

    private static String pick(JSONObject sec, String key, Context context, int fallbackRes) {
        String value = sec != null ? sec.optString(key, "") : "";
        return value.isEmpty() ? context.getString(fallbackRes) : value;
    }

    private static WidgetPainter.Item continueItem(Context context, JSONObject sec) {
        WidgetPainter.Item item = new WidgetPainter.Item();
        item.kicker = pick(sec, "kicker", context, R.string.lauscher_widget_continue_kicker_default);
        item.title = pick(sec, "title", context, R.string.lauscher_widget_continue_title_default);
        item.sub = sec != null ? sec.optString("sub", "") : "";
        item.cta = pick(sec, "cta", context, R.string.lauscher_widget_continue_cta_default);
        return item;
    }

    private static WidgetPainter.Item pathItem(Context context, JSONObject sec) {
        WidgetPainter.Item item = new WidgetPainter.Item();
        item.icon = R.drawable.ic_widget_path;
        item.title = pick(sec, "title", context, R.string.lauscher_widget_path_title_default);
        item.sub = pick(sec, "sub", context, R.string.lauscher_widget_path_sub_default);
        if (sec != null && sec.optBoolean("hasActive", false)) {
            item.progress = Math.max(0, Math.min(100, sec.optInt("pct", 0)));
        }
        return item;
    }

    private static WidgetPainter.Item dailyItem(Context context, JSONObject snapshot, JSONObject sec) {
        WidgetPainter.Item item = new WidgetPainter.Item();
        item.icon = R.drawable.ic_widget_daily_round;
        item.title = pick(sec, "title", context, R.string.lauscher_widget_daily_round_label);
        item.sub = WidgetSnapshotStore.getDailyRoundSubtitle(snapshot, sec, WidgetSnapshotStore.getTodayKey());
        if (item.sub.isEmpty()) item.sub = context.getString(R.string.lauscher_widget_daily_round_sub_default);
        return item;
    }

    private static WidgetPainter.Item trickyItem(Context context, JSONObject sec) {
        WidgetPainter.Item item = new WidgetPainter.Item();
        item.kicker = pick(sec, "context", context, R.string.lauscher_widget_tricky_context_default);
        item.title = sec.optString("pair", "");
        item.action = pick(sec, "action", context, R.string.lauscher_widget_tricky_action_default);
        return item;
    }

    private static String describe(WidgetPainter.Item item) {
        String pct = item.progress >= 0 ? item.progress + " %" : "";
        return joinA11yParts(item.kicker, item.title, item.sub, pct, item.cta, item.action);
    }

    private static Drawer dailyDrawer(WidgetPainter.Item item, boolean doneToday, boolean asRow, boolean divider) {
        return (painter, palette) -> {
            item.tileBg = doneToday ? palette.sageSoft : palette.lilacSoft;
            item.tileFg = doneToday ? palette.sageStrong : palette.lilacStrong;
            drawItem(painter, item, asRow, divider);
        };
    }

    private static Drawer sageDrawer(WidgetPainter.Item item, boolean asRow, boolean divider) {
        return (painter, palette) -> {
            item.tileBg = palette.sageSoft;
            item.tileFg = palette.sageStrong;
            drawItem(painter, item, asRow, divider);
        };
    }

    private static void drawItem(WidgetPainter painter, WidgetPainter.Item item, boolean asRow, boolean divider) {
        if (asRow) {
            painter.drawRow(item, divider);
        } else {
            painter.drawItem(item);
        }
    }

    // ---------- DIE FÜNF WIDGETS ----------

    static void renderWidget(Context context, AppWidgetManager manager, int appWidgetId, Class<?> providerClass) {
        scheduleNewDayUpdate(context);
        JSONObject snapshot = WidgetSnapshotStore.loadSnapshot(context);
        List<SizeF> sizes = getSizes(manager, appWidgetId, defaultSize(providerClass));
        manager.updateAppWidget(appWidgetId, build(context, snapshot, appWidgetId, sizes, providerClass, WidgetLook.load(context, appWidgetId)));
    }

    /** Größe im Hochformat, so wie das Widget gerade auf dem Homescreen liegt (für die Vorschau in den Einstellungen). */
    static SizeF currentSize(Context context, int appWidgetId, Class<?> providerClass) {
        return getSizes(AppWidgetManager.getInstance(context), appWidgetId, defaultSize(providerClass)).get(0);
    }

    /** Ein Widget mit noch nicht gespeichertem Aussehen, für die Vorschau in den Einstellungen. */
    static RemoteViews buildLookPreview(Context context, int appWidgetId, Class<?> providerClass, SizeF size, WidgetLook look) {
        List<SizeF> sizes = new ArrayList<>();
        sizes.add(size);
        return build(context, WidgetSnapshotStore.loadSnapshot(context), appWidgetId, sizes, providerClass, look);
    }

    /** Übliche Größe beim Ablegen, falls der Launcher (noch) keine meldet. */
    private static SizeF defaultSize(Class<?> providerClass) {
        if (providerClass == LauscherHomeWidgetProvider.class) return new SizeF(340f, 270f);
        if (providerClass == LauscherOverviewWidgetProvider.class) return new SizeF(340f, 180f);
        return new SizeF(340f, 84f);
    }

    private static RemoteViews build(Context context, JSONObject snapshot, int appWidgetId, List<SizeF> sizes, Class<?> providerClass, WidgetLook look) {
        Stage stage = new Stage(context, snapshot, appWidgetId, look);
        if (providerClass == LauscherHomeWidgetProvider.class) return buildForSizes(stage, sizes, WidgetRenderer::buildHome);
        if (providerClass == LauscherOverviewWidgetProvider.class) return buildForSizes(stage, sizes, WidgetRenderer::buildOverview);
        if (providerClass == LauscherDailyRoundWidgetProvider.class) return buildForSizes(stage, sizes, WidgetRenderer::buildDailyRound);
        if (providerClass == LauscherPathWidgetProvider.class) return buildForSizes(stage, sizes, WidgetRenderer::buildPath);
        return buildForSizes(stage, sizes, WidgetRenderer::buildContinue);
    }

    private static RemoteViews buildContinue(Stage stage, SizeF size) {
        JSONObject sec = section(stage.snapshot, "continueCard");
        WidgetPainter.Item item = continueItem(stage.context, sec);
        return buildCard(stage, size, describe(item), sec != null ? sec.optString("target", "continue") : "continue", sageDrawer(item, false, false));
    }

    private static RemoteViews buildDailyRound(Stage stage, SizeF size) {
        JSONObject sec = section(stage.snapshot, "dailyRound");
        WidgetPainter.Item item = dailyItem(stage.context, stage.snapshot, sec);
        boolean done = WidgetSnapshotStore.isDailyRoundDoneToday(sec, WidgetSnapshotStore.getTodayKey());
        return buildCard(stage, size, describe(item), sec != null ? sec.optString("target", "round") : "round", dailyDrawer(item, done, false, false));
    }

    private static RemoteViews buildPath(Stage stage, SizeF size) {
        JSONObject sec = section(stage.snapshot, "learningPath");
        WidgetPainter.Item item = pathItem(stage.context, sec);
        return buildCard(stage, size, describe(item), sec != null ? sec.optString("target", "paths") : "paths", sageDrawer(item, false, false));
    }

    /** Aktionskarte der Startseite: Weiterüben, Lernpfad, Tagesrunde und „Gerade knifflig“, je nach Platz. */
    private static RemoteViews buildHome(Stage stage, SizeF size) {
        Context context = stage.context;
        JSONObject snapshot = stage.snapshot;
        List<WidgetPainter.Item> items = new ArrayList<>();
        List<String> targets = new ArrayList<>();

        JSONObject cont = section(snapshot, "continueCard");
        items.add(continueItem(context, cont));
        targets.add(cont != null ? cont.optString("target", "continue") : "continue");

        JSONObject path = section(snapshot, "learningPath");
        if (path != null && path.optBoolean("visibleInHome", false)) {
            items.add(pathItem(context, path));
            targets.add(path.optString("target", "paths"));
        }

        // Ohne Snapshot (App noch nie geöffnet) als einladende Vorschau sichtbar
        JSONObject daily = section(snapshot, "dailyRound");
        int dailyIndex = -1;
        if (snapshot == null || (daily != null && daily.optBoolean("visibleInHome", false))) {
            dailyIndex = items.size();
            items.add(dailyItem(context, snapshot, daily));
            targets.add(daily != null ? daily.optString("target", "round") : "round");
        }
        boolean doneToday = WidgetSnapshotStore.isDailyRoundDoneToday(daily, WidgetSnapshotStore.getTodayKey());

        JSONObject tricky = section(snapshot, "tricky");
        if (tricky != null && tricky.optBoolean("visibleInHome", false)) {
            items.add(trickyItem(context, tricky));
            targets.add(tricky.optString("target", "tricky"));
        }

        int rows = Math.max(1, Math.min(items.size(), (int) (size.getHeight() / HOME_ROW_MIN_HEIGHT_DP)));
        SizeF rowSize = new SizeF(size.getWidth(), size.getHeight() / rows);
        float pxPerDp = stage.pixelsPerDp(size);

        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_home);
        stage.applyCard(views);
        for (int i = 0; i < HOME_ROW_IDS.length; i++) {
            if (i >= rows) {
                views.setViewVisibility(HOME_ROW_IDS[i], View.GONE);
                continue;
            }
            WidgetPainter.Item item = items.get(i);
            views.setViewVisibility(HOME_ROW_IDS[i], View.VISIBLE);
            Drawer drawer = i == dailyIndex ? dailyDrawer(item, doneToday, true, i > 0) : sageDrawer(item, true, i > 0);
            stage.setImage(views, HOME_IMAGE_IDS[i], rowSize, pxPerDp, drawer);
            views.setContentDescription(HOME_ROW_IDS[i], describe(item));
            views.setOnClickPendingIntent(HOME_ROW_IDS[i], stage.open(targets.get(i)));
        }
        return views;
    }

    private static RemoteViews buildOverview(Stage stage, SizeF size) {
        JSONObject sec = section(stage.snapshot, "overview");
        String title = pick(sec, "title", stage.context, R.string.lauscher_widget_overview_title_default);
        String target = sec != null ? sec.optString("target", "space:overview") : "space:overview";

        if (sec == null || !sec.optBoolean("showCalendar", false)) {
            // Vor dem ersten App-Start oder bei ausgeschalteter Übungsstatistik: Hinweis statt leerem Kalender
            WidgetPainter.Item item = new WidgetPainter.Item();
            item.icon = R.drawable.ic_widget_overview;
            item.title = sec != null ? sec.optString("noStatsTitle", title) : title;
            item.sub = pick(sec, "noStatsSub", stage.context, R.string.lauscher_widget_overview_sub_default);
            return buildCard(stage, size, describe(item), target, sageDrawer(item, false, false));
        }

        String todayKey = WidgetSnapshotStore.getTodayKey();
        JSONObject months = sec.optJSONObject("months");
        JSONObject month = months != null ? months.optJSONObject(todayKey.substring(0, 7)) : null;
        boolean sameWeek = WidgetSnapshotStore.isWithinSnapshotWeek(sec, todayKey);
        String description = joinA11yParts(
            title,
            month != null ? month.optString("title", "") : "",
            month != null ? month.optString("summary", "") : "",
            sec.optString(sameWeek ? "weekGoalLabel" : "weekGoalEmptyLabel", ""),
            sameWeek && sec.optBoolean("weekGoalReached", false) ? sec.optString("weekGoalReachedLabel", "") : ""
        );
        return buildCard(stage, size, description, target, (painter, palette) -> painter.drawOverview(sec, todayKey));
    }

    // ---------- VORSCHAU IN DER WIDGET-AUSWAHL ----------

    /** Ab Android 15 zeigt die Widget-Auswahl das echte Widget mit eigenem Stand statt der festen Vorschau. */
    static void publishPreview(Context context, AppWidgetManager manager, Class<?> providerClass) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.VANILLA_ICE_CREAM) return;
        try {
            List<SizeF> sizes = new ArrayList<>();
            sizes.add(defaultSize(providerClass));
            RemoteViews preview = build(context, WidgetSnapshotStore.loadSnapshot(context), AppWidgetManager.INVALID_APPWIDGET_ID, sizes, providerClass, WidgetLook.DEFAULT);
            manager.setWidgetPreview(new ComponentName(context, providerClass), AppWidgetProviderInfo.WIDGET_CATEGORY_HOME_SCREEN, preview);
        } catch (RuntimeException ignored) {
            // Nur Zierde: Dann bleibt die feste Vorschau aus res/layout/widget_preview_*.xml
        }
    }
}
