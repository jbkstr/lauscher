package de.jbkstr.lauscher;

import android.content.Context;
import android.content.SharedPreferences;

/**
 * Lauscher • Aussehen eines einzelnen Widgets: Hell/Dunkel und Deckkraft des Hintergrunds.
 *
 * Jedes Widget merkt sich seine eigene Wahl aus WidgetConfigActivity. Ohne Wahl folgt es dem Gerät und ist deckend.
 */
final class WidgetLook {

    static final String MODE_SYSTEM = "system";
    static final String MODE_LIGHT = "light";
    static final String MODE_DARK = "dark";

    static final WidgetLook DEFAULT = new WidgetLook(MODE_SYSTEM, 100);

    private static final String KEY_MODE = "look_mode_";
    private static final String KEY_OPACITY = "look_opacity_";

    final String mode;
    /** Deckkraft der Kartenfläche in Prozent, Schrift und Symbole bleiben immer deckend */
    final int opacity;

    WidgetLook(String mode, int opacity) {
        this.mode = MODE_LIGHT.equals(mode) || MODE_DARK.equals(mode) ? mode : MODE_SYSTEM;
        this.opacity = Math.max(0, Math.min(100, opacity));
    }

    boolean followsDevice() {
        return MODE_SYSTEM.equals(mode);
    }

    int backgroundAlpha() {
        return Math.round(opacity * 255 / 100f);
    }

    /**
     * Je durchsichtiger die Karte, desto kräftiger die gedämpften Texte, damit sie auf dem Hintergrundbild lesbar
     * bleiben (bis 75 % Deckkraft 4,5:1 im dunklen Modus, selbst vor Weiß): 0 = wie im Theme, 1 = eine Stufe kräftiger, 2 = alle in
     * der Hauptfarbe.
     */
    int inkBoost() {
        return opacity >= 95 ? 0 : (opacity > 75 ? 1 : 2);
    }

    private static SharedPreferences prefs(Context context) {
        return context.getSharedPreferences(WidgetSnapshotStore.PREFS_NAME, Context.MODE_PRIVATE);
    }

    static WidgetLook load(Context context, int appWidgetId) {
        SharedPreferences prefs = prefs(context);
        return new WidgetLook(prefs.getString(KEY_MODE + appWidgetId, MODE_SYSTEM), prefs.getInt(KEY_OPACITY + appWidgetId, 100));
    }

    void save(Context context, int appWidgetId) {
        prefs(context).edit().putString(KEY_MODE + appWidgetId, mode).putInt(KEY_OPACITY + appWidgetId, opacity).apply();
    }

    /** Räumt auf, wenn Widgets vom Homescreen entfernt wurden. */
    static void delete(Context context, int[] appWidgetIds) {
        if (appWidgetIds == null) return;
        SharedPreferences.Editor editor = prefs(context).edit();
        for (int id : appWidgetIds) editor.remove(KEY_MODE + id).remove(KEY_OPACITY + id);
        editor.apply();
    }
}
