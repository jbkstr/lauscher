package de.jbkstr.lauscher;

import android.content.Intent;
import android.content.res.Configuration;
import android.os.Build;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.lang.ref.WeakReference;
import java.util.regex.Pattern;
import org.json.JSONObject;

/**
 * Lauscher • Capacitor-Brücke für Android-Homescreen-Widgets.
 *
 * - updateSnapshot({ payload }): speichert den lokalisierten JSON-Snapshot lokal und aktualisiert alle Widgets.
 * - clearSnapshot(): leert die lokalen Widget-Daten (z. B. beim App-Reset) und aktualisiert alle Widgets.
 * - consumePendingAction(): liefert ein beim Kaltstart über ein Widget ausgelöstes Ziel und schaltet
 *   Live-Events („widgetAction“) für Warmstarts frei.
 */
@CapacitorPlugin(name = "LauscherWidgets")
public class LauscherWidgetsPlugin extends Plugin {

    private static final Pattern SAFE_TARGET_PATTERN = Pattern.compile("^[a-z][a-z0-9_-]{0,24}(?::[a-z0-9_-]{1,64})?$");
    private static final Object STATE_LOCK = new Object();

    private static WeakReference<LauscherWidgetsPlugin> activeInstance = new WeakReference<>(null);
    private static String pendingTarget = null;
    private static boolean jsReady = false;

    @Override
    public void load() {
        super.load();
        synchronized (STATE_LOCK) {
            activeInstance = new WeakReference<>(this);
        }
    }

    @Override
    protected void handleOnDestroy() {
        synchronized (STATE_LOCK) {
            if (activeInstance.get() == this) {
                activeInstance = new WeakReference<>(null);
                jsReady = false;
            }
        }
        super.handleOnDestroy();
    }

    /** Hell/Dunkel des Geräts gewechselt: Vor Android 12 kann der Launcher nicht selbst umschalten, also neu zeichnen. */
    @Override
    protected void handleOnConfigurationChanged(Configuration newConfig) {
        super.handleOnConfigurationChanged(newConfig);
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) {
            WidgetSnapshotStore.notifyAllWidgetsUpdated(getContext());
        }
    }

    /** Validiert ein Widget-Ziel aus einem Intent, bevor es an die WebView weitergereicht wird. */
    public static String sanitizeWidgetTarget(String rawTarget) {
        if (rawTarget == null) return null;
        String trimmed = rawTarget.trim();
        if (trimmed.isEmpty() || !SAFE_TARGET_PATTERN.matcher(trimmed).matches()) {
            return null;
        }
        return trimmed;
    }

    /** Liest ein eventuelles Widget-Ziel aus dem Activity-Intent und leitet es an das Plugin weiter. */
    public static boolean dispatchFromIntent(Intent intent) {
        if (intent == null) return false;
        String target = sanitizeWidgetTarget(intent.getStringExtra(WidgetSnapshotStore.EXTRA_WIDGET_TARGET));
        if (target == null) return false;
        // Extra entfernen, damit ein Activity-Neustart (z. B. Drehung) das Ziel nicht wiederholt auslöst
        intent.removeExtra(WidgetSnapshotStore.EXTRA_WIDGET_TARGET);
        dispatchWidgetTarget(target);
        return true;
    }

    /**
     * Reicht ein Widget-Ziel an die WebView weiter: sofort per Event, wenn JS bereit ist,
     * sonst gepuffert bis zum Aufruf von consumePendingAction() beim App-Start.
     */
    public static void dispatchWidgetTarget(String rawTarget) {
        String target = sanitizeWidgetTarget(rawTarget);
        if (target == null) return;

        LauscherWidgetsPlugin pluginToNotify = null;
        synchronized (STATE_LOCK) {
            LauscherWidgetsPlugin current = activeInstance.get();
            if (current != null && jsReady) {
                pluginToNotify = current;
                pendingTarget = null;
            } else {
                pendingTarget = target;
            }
        }
        if (pluginToNotify != null) {
            JSObject data = new JSObject();
            data.put("target", target);
            pluginToNotify.notifyListeners("widgetAction", data);
        }
    }

    @PluginMethod
    public void updateSnapshot(PluginCall call) {
        String payload = call.getString("payload", "");
        boolean saved = WidgetSnapshotStore.saveSnapshot(getContext(), payload);
        if (!saved) {
            call.reject("Invalid widget snapshot payload");
            return;
        }
        WidgetSnapshotStore.notifyAllWidgetsUpdated(getContext());
        JSObject ret = new JSObject();
        ret.put("ok", true);
        call.resolve(ret);
    }

    @PluginMethod
    public void clearSnapshot(PluginCall call) {
        WidgetSnapshotStore.clearSnapshot(getContext());
        WidgetSnapshotStore.notifyAllWidgetsUpdated(getContext());
        JSObject ret = new JSObject();
        ret.put("ok", true);
        call.resolve(ret);
    }

    @PluginMethod
    public void consumePendingAction(PluginCall call) {
        String target;
        synchronized (STATE_LOCK) {
            activeInstance = new WeakReference<>(this);
            jsReady = true;
            target = pendingTarget;
            pendingTarget = null;
        }
        JSObject ret = new JSObject();
        if (target != null) {
            ret.put("target", target);
        } else {
            ret.put("target", JSONObject.NULL);
        }
        call.resolve(ret);
    }
}
