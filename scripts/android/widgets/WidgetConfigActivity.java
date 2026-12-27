package de.jbkstr.lauscher;

import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProviderInfo;
import android.content.Context;
import android.content.Intent;
import android.content.res.ColorStateList;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.Insets;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.StateListDrawable;
import android.os.Build;
import android.os.Bundle;
import android.util.SizeF;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.RadioGroup;
import android.widget.SeekBar;
import android.widget.TextView;
import java.text.NumberFormat;
import java.util.Locale;
import org.json.JSONObject;

/**
 * Lauscher • Einstellungen eines einzelnen Widgets: Hell/Dunkel und Deckkraft des Hintergrunds.
 *
 * Öffnet sich ab Android 12 über langes Drücken auf das Widget, davor einmal beim Ablegen. Oben liegt das echte
 * Widget vor dem Hintergrundbild des Homescreens, erst „Speichern“ übernimmt die Wahl. Farben, Schrift und Sprache
 * kommen wie bei den Widgets aus dem letzten Stand der App.
 */
public class WidgetConfigActivity extends Activity {

    private static final String STATE_MODE = "mode";
    private static final String STATE_OPACITY = "opacity";
    private static final int OPACITY_STEP = 5;
    private static final float MAX_PREVIEW_HEIGHT_DP = 420f;

    private int appWidgetId = AppWidgetManager.INVALID_APPWIDGET_ID;
    private Class<?> providerClass;
    private WidgetLook look = WidgetLook.DEFAULT;
    private WidgetRenderer.ResolvedPalette palette;
    private boolean deviceDark;

    @Override
    protected void attachBaseContext(Context base) {
        super.attachBaseContext(base);
        // Sprache der App statt der des Geräts, damit Einstellungen und Widget zusammenpassen
        JSONObject snapshot = WidgetSnapshotStore.loadSnapshot(base);
        String lang = snapshot != null ? snapshot.optString("lang", "") : "";
        if (lang.isEmpty()) return;
        Configuration override = new Configuration();
        override.setLocale(Locale.forLanguageTag(lang));
        applyOverrideConfiguration(override);
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        appWidgetId = getIntent().getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, AppWidgetManager.INVALID_APPWIDGET_ID);
        // Wer mit „Zurück“ abbricht, ändert nichts. Beim ersten Ablegen (vor Android 12) entfällt das Widget dann.
        setResult(RESULT_CANCELED, resultIntent());
        providerClass = findProviderClass();
        if (providerClass == null) {
            finish();
            return;
        }

        look = savedInstanceState != null
            ? new WidgetLook(savedInstanceState.getString(STATE_MODE), savedInstanceState.getInt(STATE_OPACITY, 100))
            : WidgetLook.load(this, appWidgetId);
        deviceDark = WidgetRenderer.isDeviceDark(this);
        palette = new WidgetRenderer.ResolvedPalette(this, WidgetSnapshotStore.loadSnapshot(this), deviceDark, 0);

        setContentView(R.layout.widget_config);
        if (isWide()) placeSideBySide();
        styleSheet();
        fitSystemBars();
        bindModes();
        bindOpacity();
        findViewById(R.id.widgetConfigCancel).setOnClickListener(v -> finish());
        findViewById(R.id.widgetConfigSave).setOnClickListener(v -> save());
        showPreview();
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        outState.putString(STATE_MODE, look.mode);
        outState.putInt(STATE_OPACITY, look.opacity);
    }

    private Intent resultIntent() {
        return new Intent().putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, appWidgetId);
    }

    /** Nur eigene, wirklich vorhandene Widgets: Die Activity ist für den Launcher von außen erreichbar. */
    private Class<?> findProviderClass() {
        if (appWidgetId == AppWidgetManager.INVALID_APPWIDGET_ID) return null;
        AppWidgetProviderInfo info = AppWidgetManager.getInstance(this).getAppWidgetInfo(appWidgetId);
        if (info == null || info.provider == null || !getPackageName().equals(info.provider.getPackageName())) return null;
        try {
            return Class.forName(info.provider.getClassName());
        } catch (ClassNotFoundException err) {
            return null;
        }
    }

    private int titleRes() {
        if (providerClass == LauscherHomeWidgetProvider.class) return R.string.lauscher_widget_home_label;
        if (providerClass == LauscherOverviewWidgetProvider.class) return R.string.lauscher_widget_overview_label;
        if (providerClass == LauscherDailyRoundWidgetProvider.class) return R.string.lauscher_widget_daily_round_label;
        if (providerClass == LauscherPathWidgetProvider.class) return R.string.lauscher_widget_path_label;
        return R.string.lauscher_widget_continue_label;
    }

    private void save() {
        look.save(this, appWidgetId);
        WidgetRenderer.renderWidget(this, AppWidgetManager.getInstance(this), appWidgetId, providerClass);
        setResult(RESULT_OK, resultIntent());
        finish();
    }

    // ---------- REGLER ----------

    private void bindModes() {
        RadioGroup modes = findViewById(R.id.widgetConfigModes);
        modes.check(WidgetLook.MODE_LIGHT.equals(look.mode)
            ? R.id.widgetConfigModeLight
            : (WidgetLook.MODE_DARK.equals(look.mode) ? R.id.widgetConfigModeDark : R.id.widgetConfigModeSystem));
        modes.setOnCheckedChangeListener((group, checkedId) -> {
            String mode = checkedId == R.id.widgetConfigModeLight
                ? WidgetLook.MODE_LIGHT
                : (checkedId == R.id.widgetConfigModeDark ? WidgetLook.MODE_DARK : WidgetLook.MODE_SYSTEM);
            look = new WidgetLook(mode, look.opacity);
            showPreview();
        });
    }

    private void bindOpacity() {
        SeekBar bar = findViewById(R.id.widgetConfigOpacity);
        bar.setProgress(look.opacity / OPACITY_STEP);
        showOpacityValue();
        bar.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
            @Override
            public void onProgressChanged(SeekBar seekBar, int progress, boolean fromUser) {
                int before = look.inkBoost();
                look = new WidgetLook(look.mode, progress * OPACITY_STEP);
                showOpacityValue();
                if (look.inkBoost() != before) {
                    showPreview();
                    return;
                }
                // Sonst beim Ziehen nur die Fläche anpassen, der Inhalt des Bildes bleibt gleich
                ImageView card = findViewById(R.id.widgetCardBg);
                if (card != null) card.setImageAlpha(look.backgroundAlpha());
            }

            @Override
            public void onStartTrackingTouch(SeekBar seekBar) {}

            @Override
            public void onStopTrackingTouch(SeekBar seekBar) {}
        });
    }

    private void showOpacityValue() {
        // Ziffern wie in der App, auch auf Arabisch und Urdu
        Locale locale = new Locale.Builder()
            .setLocale(getResources().getConfiguration().getLocales().get(0))
            .setUnicodeLocaleKeyword("nu", "latn")
            .build();
        TextView value = findViewById(R.id.widgetConfigOpacityValue);
        value.setText(NumberFormat.getPercentInstance(locale).format(look.opacity / 100.0));
    }

    private void showPreview() {
        float density = getResources().getDisplayMetrics().density;
        SizeF real = WidgetRenderer.currentSize(this, appWidgetId, providerClass);
        SizeF size = new SizeF(
            Math.min(real.getWidth(), getResources().getConfiguration().screenWidthDp * (isWide() ? 0.5f : 1f) - 32f),
            Math.min(real.getHeight(), MAX_PREVIEW_HEIGHT_DP)
        );
        FrameLayout preview = findViewById(R.id.widgetConfigPreview);
        View widget = WidgetRenderer.buildLookPreview(this, appWidgetId, providerClass, size, look).apply(this, preview);
        preview.removeAllViews();
        preview.addView(widget, new FrameLayout.LayoutParams(Math.round(size.getWidth() * density), Math.round(size.getHeight() * density)));
    }

    // ---------- AUSSEHEN ----------

    private boolean isWide() {
        Configuration config = getResources().getConfiguration();
        return config.screenWidthDp >= 600 && config.screenWidthDp > config.screenHeightDp;
    }

    /** Querformat: Vorschau und Regler nebeneinander, sonst lägen die Regler unter dem Bildschirmrand. */
    private void placeSideBySide() {
        ((LinearLayout) findViewById(R.id.widgetConfigContent)).setOrientation(LinearLayout.HORIZONTAL);
        findViewById(R.id.widgetConfigStage).setLayoutParams(new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.MATCH_PARENT, 1f));
        findViewById(R.id.widgetConfigSheet).setLayoutParams(new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.MATCH_PARENT, 1f));
    }

    private void styleSheet() {
        View sheet = findViewById(R.id.widgetConfigSheet);
        GradientDrawable ground = rounded(palette.surfaceCard, 0f);
        float corner = dp(28f);
        ground.setCornerRadii(new float[] { corner, corner, corner, corner, 0f, 0f, 0f, 0f });
        sheet.setBackground(ground);

        TextView title = findViewById(R.id.widgetConfigTitle);
        title.setText(titleRes());
        styleText(title, 700, palette.inkPrimary);
        styleText(findViewById(R.id.widgetConfigModeLabel), 700, palette.inkPrimary);
        styleText(findViewById(R.id.widgetConfigModeHint), 400, palette.inkMuted);
        styleText(findViewById(R.id.widgetConfigOpacityLabel), 700, palette.inkPrimary);
        styleText(findViewById(R.id.widgetConfigOpacityValue), 500, palette.inkSecondary);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) title.setAccessibilityHeading(true);

        ViewGroup modes = findViewById(R.id.widgetConfigModes);
        modes.setBackground(rounded(palette.surfaceWarm, 14f));
        int[][] states = { { android.R.attr.state_checked }, {} };
        for (int i = 0; i < modes.getChildCount(); i++) {
            TextView segment = (TextView) modes.getChildAt(i);
            styleText(segment, 700, palette.inkPrimary);
            segment.setTextColor(new ColorStateList(states, new int[] { palette.btnPrimaryFg, palette.inkSecondary }));
            StateListDrawable background = new StateListDrawable();
            background.addState(states[0], rounded(palette.btnPrimaryBg, 11f));
            // Auch ohne Auswahl eine (unsichtbare) Form: Sonst schneidet clip() das ganze Feld samt Text weg
            background.addState(states[1], rounded(Color.TRANSPARENT, 11f));
            segment.setBackground(background);
            clip(segment);
        }

        SeekBar bar = findViewById(R.id.widgetConfigOpacity);
        bar.setProgressTintList(ColorStateList.valueOf(palette.sageStrong));
        bar.setThumbTintList(ColorStateList.valueOf(palette.sageStrong));
        bar.setProgressBackgroundTintList(ColorStateList.valueOf(palette.inkMuted));

        styleButton(findViewById(R.id.widgetConfigCancel), palette.surfaceWarm, palette.inkPrimary);
        styleButton(findViewById(R.id.widgetConfigSave), palette.btnPrimaryBg, palette.btnPrimaryFg);
    }

    private void styleText(TextView view, int weight, int color) {
        view.setTypeface(WidgetPainter.getTypeface(this, weight));
        view.setTextColor(color);
    }

    private void styleButton(TextView button, int background, int color) {
        styleText(button, 700, color);
        button.setBackground(rounded(background, 14f));
        clip(button);
    }

    /** Hält die Tipp-Welle in den runden Ecken. */
    private static void clip(View view) {
        view.setClipToOutline(true);
    }

    private GradientDrawable rounded(int color, float radiusDp) {
        GradientDrawable shape = new GradientDrawable();
        shape.setColor(color);
        shape.setCornerRadius(dp(radiusDp));
        return shape;
    }

    private float dp(float value) {
        return value * getResources().getDisplayMetrics().density;
    }

    /** Hintergrundbild bis unter Status- und Navigationsleiste, Inhalte bleiben davon frei. */
    @SuppressWarnings("deprecation")
    private void fitSystemBars() {
        Window window = getWindow();
        View decor = window.getDecorView();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            window.setDecorFitsSystemWindows(false);
            WindowInsetsController controller = decor.getWindowInsetsController();
            int lightBars = WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
            if (controller != null) controller.setSystemBarsAppearance(deviceDark ? 0 : lightBars, lightBars);
        } else {
            int flags = View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION;
            if (!deviceDark && Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            decor.setSystemUiVisibility(flags);
        }
        View content = findViewById(R.id.widgetConfigContent);
        View sheet = findViewById(R.id.widgetConfigSheet);
        int side = sheet.getPaddingStart();
        int bottom = sheet.getPaddingBottom();
        findViewById(R.id.widgetConfigScroll).setOnApplyWindowInsetsListener((view, insets) -> {
            int[] bars = barInsets(insets);
            content.setPadding(isWide() ? bars[0] : 0, bars[1], 0, 0);
            sheet.setPadding(side + (isWide() ? 0 : bars[0]), sheet.getPaddingTop(), side + bars[2], bottom + bars[3]);
            return insets;
        });
    }

    @SuppressWarnings("deprecation")
    private static int[] barInsets(WindowInsets insets) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            Insets bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
            return new int[] { bars.left, bars.top, bars.right, bars.bottom };
        }
        return new int[] {
            insets.getSystemWindowInsetLeft(),
            insets.getSystemWindowInsetTop(),
            insets.getSystemWindowInsetRight(),
            insets.getSystemWindowInsetBottom()
        };
    }
}
