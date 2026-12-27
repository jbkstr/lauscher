package de.jbkstr.lauscher;

import android.webkit.WebView;

/**
 * Lauscher • Zeichnet die WebView nach der Rückkehr in die App sicher neu.
 *
 * War die App länger im Hintergrund, verwirft Android die gezeichnete Fläche der WebView und friert ihre Prozesse
 * ein. Beim Zurückkehren fordert manchmal niemand ein neues Bild an: Zu sehen ist nur der Fensterhintergrund, bis eine
 * Berührung die WebView zum Zeichnen bringt. Diese Klasse holt das Neuzeichnen ohne Berührung nach.
 *
 * Alle Methoden laufen auf dem UI-Thread.
 */
final class WebViewWakeGuard {

    /** Mehrere Anläufe, weil die eingefrorenen WebView-Prozesse unterschiedlich lange zum Aufwachen brauchen. */
    private static final long[] REDRAW_DELAYS_MS = { 0L, 120L, 400L, 1000L };

    /**
     * Fast unsichtbarer Punkt für höchstens 300 ms: Die Seite ändert sich und muss ein frisches Bild liefern.
     * Er hängt an <html> statt <body>, damit er weder Layout noch Beobachter der App berührt.
     */
    private static final String REPAINT_PAGE_JS =
        "(function(){try{" +
        "var r=document.documentElement;if(!r)return;" +
        "var p=document.createElement('div');" +
        "p.setAttribute('aria-hidden','true');" +
        "p.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:0.01;background:#888;pointer-events:none';" +
        "r.appendChild(p);" +
        "setTimeout(function(){p.remove();},300);" +
        "}catch(e){}})();";

    private final WebView webView;
    /** Zählt jede Rückkehr und jedes Verlassen, damit verspätete Anläufe einer alten Rückkehr nichts mehr tun. */
    private int wakeId = 0;

    WebViewWakeGuard(WebView webView) {
        this.webView = webView;
    }

    void onResume() {
        final int id = ++wakeId;
        for (long delayMs : REDRAW_DELAYS_MS) {
            webView.postDelayed(() -> redraw(id), delayMs);
        }
        webView.evaluateJavascript(REPAINT_PAGE_JS, null);
        // Meldet sich, sobald der aktuelle Seiteninhalt zeichenbereit ist, auch wenn das länger als alle Anläufe dauert
        webView.postVisualStateCallback(
            id,
            new WebView.VisualStateCallback() {
                @Override
                public void onComplete(long requestId) {
                    redraw(id);
                }
            }
        );
    }

    void onPause() {
        wakeId++;
    }

    private void redraw(int id) {
        if (id != wakeId || !webView.isAttachedToWindow()) return;
        webView.postInvalidateOnAnimation();
    }
}
