package de.jbkstr.lauscher;

import android.content.ActivityNotFoundException;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.verify.domain.DomainVerificationManager;
import android.content.pm.verify.domain.DomainVerificationUserState;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Lauscher • Geteilte Links (https://lauscher.app/#…) in der App oder im Browser öffnen (js/shared-links.js).
 *
 * Der Link-Filter steckt in einem eigenen Alias im Manifest. Ist der Alias aus, kennt Android keinen Link-Empfänger mehr und
 * nimmt den Browser. lauscher://-Links aus dem Knopf „In der App öffnen“ gehen immer, sie haben einen zweiten Alias.
 *
 * - getState(): { enabled }, ob Links gerade wirklich in der App landen
 * - setEnabled({ enabled }): schaltet um und liefert den neuen Stand
 * - openSystemSettings(): Android-Seite „Standardmäßig öffnen“, falls Android das Öffnen von Links sperrt
 */
@CapacitorPlugin(name = "LauscherSharedLinks")
public class SharedLinksPlugin extends Plugin {

    private static final String WEB_LINK_ALIAS = "de.jbkstr.lauscher.WebLinkActivity";
    private static final String WEB_HOST = "lauscher.app";

    /**
     * Vor super.onCreate() aufrufen: Nach einer Neuerstellung oder beim Öffnen aus der Übersicht liefert Android den alten
     * Link erneut aus. Ohne das käme die Karte ein zweites Mal.
     */
    public static void dropStaleLink(Intent intent, Bundle savedInstanceState) {
        if (intent == null || intent.getData() == null) return;
        boolean fromHistory = (intent.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0;
        if (savedInstanceState != null || fromHistory) intent.setData(null);
    }

    @PluginMethod
    public void getState(PluginCall call) {
        call.resolve(readState());
    }

    @PluginMethod
    public void setEnabled(PluginCall call) {
        boolean enabled = Boolean.TRUE.equals(call.getBoolean("enabled", false));
        try {
            getContext().getPackageManager().setComponentEnabledSetting(
                alias(),
                enabled ? PackageManager.COMPONENT_ENABLED_STATE_ENABLED : PackageManager.COMPONENT_ENABLED_STATE_DISABLED,
                PackageManager.DONT_KILL_APP
            );
            call.resolve(readState());
        } catch (RuntimeException e) {
            call.reject("Link-Empfang lässt sich nicht umschalten", e);
        }
    }

    @PluginMethod
    public void openSystemSettings(PluginCall call) {
        Uri app = Uri.parse("package:" + getContext().getPackageName());
        String action = Build.VERSION.SDK_INT >= Build.VERSION_CODES.S
            ? Settings.ACTION_APP_OPEN_BY_DEFAULT_SETTINGS
            : Settings.ACTION_APPLICATION_DETAILS_SETTINGS;
        try {
            getActivity().startActivity(new Intent(action, app));
        } catch (ActivityNotFoundException e) {
            getActivity().startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, app));
        }
        call.resolve();
    }

    private ComponentName alias() {
        return new ComponentName(getContext().getPackageName(), WEB_LINK_ALIAS);
    }

    private JSObject readState() {
        int setting = getContext().getPackageManager().getComponentEnabledSetting(alias());
        // DEFAULT heißt: wie im Manifest, also an
        boolean aliasOn = setting != PackageManager.COMPONENT_ENABLED_STATE_DISABLED;
        JSObject state = new JSObject();
        state.put("enabled", aliasOn && isAllowedBySystem());
        return state;
    }

    /** Ab Android 12 öffnet die App Web-Links nur, wenn Android die Adresse bestätigt oder jemand sie von Hand erlaubt hat. */
    private boolean isAllowedBySystem() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) return true;
        try {
            Context context = getContext();
            DomainVerificationManager manager = context.getSystemService(DomainVerificationManager.class);
            DomainVerificationUserState user = manager == null ? null : manager.getDomainVerificationUserState(context.getPackageName());
            if (user == null || !user.isLinkHandlingAllowed()) return false;
            Integer host = user.getHostToStateMap().get(WEB_HOST);
            return host != null && host != DomainVerificationUserState.DOMAIN_STATE_NONE;
        } catch (PackageManager.NameNotFoundException | RuntimeException e) {
            return false;
        }
    }
}
