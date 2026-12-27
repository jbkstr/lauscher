package de.jbkstr.lauscher;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.res.Configuration;
import android.graphics.Color;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * Lauscher • Lokaler Speicher & Datums-/Theme-Helfer für Android-Homescreen-Widgets.
 *
 * Speichert den von js/android-widgets.js gelieferten JSON-Snapshot in privaten SharedPreferences
 * (durch lauscher_data_extraction_rules.xml von Cloud-Backup und Geräte-Übertragung ausgeschlossen)
 * und informiert alle installierten Widget-Provider über Aktualisierungen.
 */
public final class WidgetSnapshotStore {

    public static final String PREFS_NAME = "lauscher_widgets_v1";
    public static final String KEY_SNAPSHOT_JSON = "snapshot_json";
    public static final String EXTRA_WIDGET_TARGET = "lauscher_widget_target";

    private static final String[] PROVIDER_CLASS_NAMES = new String[] {
        "de.jbkstr.lauscher.LauscherHomeWidgetProvider",
        "de.jbkstr.lauscher.LauscherOverviewWidgetProvider",
        "de.jbkstr.lauscher.LauscherContinueWidgetProvider",
        "de.jbkstr.lauscher.LauscherDailyRoundWidgetProvider",
        "de.jbkstr.lauscher.LauscherPathWidgetProvider"
    };

    private WidgetSnapshotStore() {}

    /** Validiert und speichert den JSON-Snapshot lokal in SharedPreferences. */
    public static boolean saveSnapshot(Context context, String rawJson) {
        if (context == null || rawJson == null) return false;
        String trimmed = rawJson.trim();
        if (trimmed.isEmpty()) return false;
        try {
            // Struktur vor dem Schreiben prüfen, damit kein kaputtes JSON gespeichert wird
            new JSONObject(trimmed);
        } catch (JSONException err) {
            return false;
        }
        SharedPreferences prefs = context.getApplicationContext()
            .getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        prefs.edit().putString(KEY_SNAPSHOT_JSON, trimmed).apply();
        return true;
    }

    /** Löscht den gespeicherten Snapshot (z. B. beim vollständigen App-Reset). */
    public static void clearSnapshot(Context context) {
        if (context == null) return;
        SharedPreferences prefs = context.getApplicationContext()
            .getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        prefs.edit().remove(KEY_SNAPSHOT_JSON).apply();
    }

    /** Lädt den gespeicherten JSON-Snapshot oder liefert null, falls noch keiner existiert. */
    public static JSONObject loadSnapshot(Context context) {
        if (context == null) return null;
        SharedPreferences prefs = context.getApplicationContext()
            .getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String raw = prefs.getString(KEY_SNAPSHOT_JSON, null);
        if (raw == null || raw.isEmpty()) return null;
        try {
            return new JSONObject(raw);
        } catch (JSONException err) {
            return null;
        }
    }

    /** Lokaler Kalendertag-Schlüssel im Format YYYY-MM-DD (wie getLocalDateKey in JS). */
    public static String getTodayKey() {
        return getLocalDateKey(System.currentTimeMillis());
    }

    public static String getLocalDateKey(long epochMs) {
        SimpleDateFormat fmt = new SimpleDateFormat("yyyy-MM-dd", Locale.US);
        return fmt.format(new Date(epochMs));
    }

    /** Prüft, ob die Tagesrunde am aktuellen Kalendertag bereits abgeschlossen wurde. */
    public static boolean isDailyRoundDoneToday(JSONObject dailyRound, String todayKey) {
        if (dailyRound == null || todayKey == null || todayKey.isEmpty()) return false;
        String lastDone = dailyRound.optString("lastDoneDay", "");
        return todayKey.equals(lastDone);
    }

    /**
     * Liefert die aktuelle Unterzeile der Tagesrunde: am Erzeugungstag inkl. aktuellem Tages-/Wochenstand,
     * nach einem Datumswechsel ohne geöffnete App den neutralen Text für einen neuen Tag.
     */
    public static String getDailyRoundSubtitle(JSONObject snapshot, JSONObject dailyRound, String todayKey) {
        if (dailyRound == null) return "";
        String generatedDay = snapshot != null ? snapshot.optString("generatedDay", "") : "";
        if (todayKey != null && todayKey.equals(generatedDay)) {
            return dailyRound.optString("subToday", dailyRound.optString("subNextDay", ""));
        }
        return dailyRound.optString("subNextDay", dailyRound.optString("subToday", ""));
    }

    /** Prüft, ob todayKey noch in der Kalenderwoche des gespeicherten Snapshots liegt. */
    public static boolean isWithinSnapshotWeek(JSONObject overview, String todayKey) {
        if (overview == null || todayKey == null || todayKey.length() != 10) return false;
        String start = overview.optString("weekStartDay", "");
        String end = overview.optString("weekEndDay", "");
        if (start.length() != 10 || end.length() != 10) return false;
        return todayKey.compareTo(start) >= 0 && todayKey.compareTo(end) <= 0;
    }

    /** Wandelt YYYY-MM-DD DST-sicher in eine fortlaufende UTC-Tageszahl um (-1 bei ungültigem Schlüssel). */
    public static long parseDayKeyToUtcDay(String dayKey) {
        if (dayKey == null || dayKey.length() != 10 || dayKey.charAt(4) != '-' || dayKey.charAt(7) != '-') {
            return -1L;
        }
        try {
            int year = Integer.parseInt(dayKey.substring(0, 4));
            int month = Integer.parseInt(dayKey.substring(5, 7));
            int day = Integer.parseInt(dayKey.substring(8, 10));
            if (month < 1 || month > 12 || day < 1 || day > 31) return -1L;
            Calendar cal = Calendar.getInstance(TimeZone.getTimeZone("UTC"));
            cal.clear();
            cal.set(year, month - 1, day, 0, 0, 0);
            return cal.getTimeInMillis() / 86_400_000L;
        } catch (NumberFormatException err) {
            return -1L;
        }
    }

    /** Tagesabstand toDayKey - fromDayKey (Integer.MIN_VALUE bei ungültigen Schlüsseln). */
    public static int getDayOffset(String fromDayKey, String toDayKey) {
        long from = parseDayKeyToUtcDay(fromDayKey);
        long to = parseDayKeyToUtcDay(toDayKey);
        if (from < 0L || to < 0L) return Integer.MIN_VALUE;
        return (int) (to - from);
    }

    /**
     * Liefert den 0-basierten Index (0..6) des heutigen Wochentags relativ zum Wochenstart (firstWeekday).
     * Funktioniert sowohl innerhalb der Snapshot-Woche als auch nach einem Wochenwechsel ohne App-Start.
     */
    public static int getTodayIndexInWeek(JSONObject overview, String todayKey) {
        if (overview != null && isWithinSnapshotWeek(overview, todayKey)) {
            int offset = getDayOffset(overview.optString("weekStartDay", ""), todayKey);
            if (offset >= 0 && offset <= 6) return offset;
        }
        int firstWeekday = overview != null ? overview.optInt("firstWeekday", 1) : 1;
        if (firstWeekday < 0 || firstWeekday > 6) firstWeekday = 1;
        Calendar now = Calendar.getInstance();
        int jsDay = (now.get(Calendar.DAY_OF_WEEK) - Calendar.SUNDAY + 7) % 7; // 0 = Sonntag … 6 = Samstag
        return (jsDay - firstWeekday + 7) % 7;
    }

    /** Ermittelt, ob das Widget dunkel dargestellt werden soll (Theme-Vorgabe oder System-Nachtmodus). */
    public static boolean shouldUseDarkPalette(Context context, JSONObject snapshot) {
        String pref = snapshot != null ? snapshot.optString("appearancePref", "system") : "system";
        if ("dark".equals(pref)) return true;
        if ("light".equals(pref)) return false;
        if (context == null) return false;
        int nightMode = context.getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK;
        return nightMode == Configuration.UI_MODE_NIGHT_YES;
    }

    /** Liefert die passende Farbpalette (hell oder dunkel) aus dem Snapshot oder null als Fallback. */
    public static JSONObject getActivePalette(Context context, JSONObject snapshot) {
        if (snapshot == null) return null;
        boolean dark = shouldUseDarkPalette(context, snapshot);
        JSONObject palette = snapshot.optJSONObject(dark ? "paletteDark" : "paletteLight");
        if (palette != null) return palette;
        return snapshot.optJSONObject(dark ? "paletteLight" : "paletteDark");
    }

    /** Parst eine Hex-Farbe sicher mit Rückfallwert. */
    public static int parseColorSafe(JSONObject palette, String key, int fallbackColor) {
        if (palette == null || key == null) return fallbackColor;
        String hex = palette.optString(key, "");
        if (hex == null || hex.isEmpty()) return fallbackColor;
        try {
            return Color.parseColor(hex);
        } catch (IllegalArgumentException err) {
            return fallbackColor;
        }
    }

    /** Stößt ein Update für alle aktuell auf dem Homescreen platzierten Lauscher-Widgets an. */
    public static void notifyAllWidgetsUpdated(Context context) {
        if (context == null) return;
        Context appCtx = context.getApplicationContext();
        AppWidgetManager manager = AppWidgetManager.getInstance(appCtx);
        if (manager == null) return;

        for (String className : PROVIDER_CLASS_NAMES) {
            Class<?> providerClass;
            try {
                providerClass = Class.forName(className);
            } catch (ClassNotFoundException ignored) {
                // Provider-Klasse in dieser Ausbaustufe noch nicht vorhanden
                continue;
            }
            ComponentName component = new ComponentName(appCtx, providerClass);
            int[] ids = manager.getAppWidgetIds(component);
            if (ids == null || ids.length == 0) continue;

            Intent updateIntent = new Intent(appCtx, providerClass);
            updateIntent.setAction(AppWidgetManager.ACTION_APPWIDGET_UPDATE);
            updateIntent.putExtra(AppWidgetManager.EXTRA_APPWIDGET_IDS, ids);
            appCtx.sendBroadcast(updateIntent);
        }
    }
}
