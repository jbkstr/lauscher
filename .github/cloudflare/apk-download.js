// Lauscher • Liefert die Android-APK unter lauscher.app/android/<Dateiname>.apk und ihre Versionsinfos (apk.json) aus.
// Cloudflare nimmt je Datei höchstens 25 MiB an, die APK ist größer. Sie liegt deshalb
// in Teilen neben der Website (scripts/android-release.py) und wird hier beim Herunterladen wieder zusammengesetzt.
// Einstieg: worker.js. Speichert und protokolliert nichts.
const DOWNLOAD_PATH = /^\/android\/[^/]+\.apk$/;
const APK_INFO_PATH = "/android/apk.json";
// So heißen die Seiten in den Capacitor-Apps: Android, iOS
const APP_ORIGINS = ["https://localhost", "capacitor://localhost"];

async function pipeParts(parts, env, base, writable) {
  try {
    for (const part of parts) {
      const response = await env.ASSETS.fetch(new URL(part, base));
      if (!response.ok) throw new Error(`Teil fehlt: ${part}`);
      await response.body.pipeTo(writable, { preventClose: true });
    }
    await writable.close();
  } catch (error) {
    // Der Download bricht ab, statt eine unvollständige Datei als fertig zu melden
    await writable.abort(error).catch(() => {});
  }
}

/** Nur die eigenen Apps dürfen apk.json aus einer anderen Herkunft abrufen (Versionsprüfung) */
function allowAppOrigin(request, response) {
  const origin = request.headers.get("Origin");
  if (!APP_ORIGINS.includes(origin)) return response;
  const allowed = new Response(response.body, response);
  allowed.headers.set("Access-Control-Allow-Origin", origin);
  allowed.headers.set("Vary", "Origin");
  if (request.method === "OPTIONS") {
    allowed.headers.set("Access-Control-Allow-Methods", "GET, HEAD");
    allowed.headers.set("Access-Control-Max-Age", "86400");
  }
  return allowed;
}

async function handleApkInfo(request, env, url) {
  if (request.method === "OPTIONS" && APP_ORIGINS.includes(request.headers.get("Origin"))) {
    return allowAppOrigin(request, new Response(null, { status: 204 }));
  }
  if (!["GET", "HEAD"].includes(request.method)) {
    return allowAppOrigin(request, new Response("Method not allowed", { status: 405 }));
  }
  const base = new URL("/android/", url);
  const info = await env.ASSETS.fetch(new URL("apk.json", base));
  if (!info.ok) return allowAppOrigin(request, new Response("Not found", { status: 404 }));
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-cache",
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": "noindex"
  };
  return allowAppOrigin(request, new Response(request.method === "HEAD" ? null : await info.text(), { status: 200, headers }));
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === APK_INFO_PATH) return handleApkInfo(request, env, url);
    if (!DOWNLOAD_PATH.test(url.pathname) || !["GET", "HEAD"].includes(request.method)) return env.ASSETS.fetch(request);

    const base = new URL("/android/", url);
    const info = await env.ASSETS.fetch(new URL("apk.json", base));
    if (!info.ok) return new Response("Not found", { status: 404 });
    const apk = await info.json();
    // lauscher.apk ist immer die neueste Version, Links auf ältere Versionen führen zur Downloadseite
    if (![`/android/${apk.file}`, "/android/lauscher.apk"].includes(url.pathname)) return Response.redirect(new URL("/android", url).href, 302);

    const headers = {
      "Content-Type": "application/vnd.android.package-archive",
      "Content-Disposition": `attachment; filename="${apk.file}"`,
      "Content-Length": String(apk.bytes),
      "Cache-Control": "public, max-age=300, no-transform",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex"
    };
    if (request.method === "HEAD") return new Response(null, { headers });

    const { readable, writable } = new FixedLengthStream(apk.bytes);
    ctx.waitUntil(pipeParts(apk.parts, env, base, writable));
    return new Response(readable, { headers });
  }
};
