package de.jbkstr.lauscher;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.os.Bundle;

/** Lauscher • Einzel-Widget „Weiterüben“ (spiegelt #quickStartBtn auf der Startseite wider). */
public class LauscherContinueWidgetProvider extends AppWidgetProvider {

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        if (appWidgetIds == null) return;
        for (int appWidgetId : appWidgetIds) {
            WidgetRenderer.renderWidget(context, appWidgetManager, appWidgetId, LauscherContinueWidgetProvider.class);
        }
    }

    @Override
    public void onAppWidgetOptionsChanged(Context context, AppWidgetManager appWidgetManager, int appWidgetId, Bundle newOptions) {
        WidgetRenderer.renderWidget(context, appWidgetManager, appWidgetId, LauscherContinueWidgetProvider.class);
    }

    @Override
    public void onDeleted(Context context, int[] appWidgetIds) {
        WidgetLook.delete(context, appWidgetIds);
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        super.onReceive(context, intent);
        WidgetRenderer.handleDateChangeBroadcast(context, intent, LauscherContinueWidgetProvider.class);
    }
}
