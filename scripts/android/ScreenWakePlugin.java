package de.jbkstr.lauscher;

import android.app.Activity;
import android.view.WindowManager;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Lauscher • Bildschirm anlassen (js/screen-wake.js), solange Metronom, Bordun, Stimmgerät oder „Nur hören“ laufen.
 *
 * setKeepAwake({ enabled }): setzt oder löscht FLAG_KEEP_SCREEN_ON am Fenster. Das braucht keine Berechtigung und gilt nur,
 * solange die App zu sehen ist.
 */
@CapacitorPlugin(name = "LauscherScreen")
public class ScreenWakePlugin extends Plugin {

    @PluginMethod
    public void setKeepAwake(PluginCall call) {
        boolean enabled = Boolean.TRUE.equals(call.getBoolean("enabled", false));
        Activity activity = getActivity();
        activity.runOnUiThread(() -> {
            if (enabled) activity.getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            else activity.getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            call.resolve();
        });
    }
}
