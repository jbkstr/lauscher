// Lauscher • Liefert die Android-APK unter lauscher.app/android/<Dateiname>.apk aus.
// Der einzige Server-Code von Lauscher: Cloudflare nimmt je Datei höchstens 25 MiB an, die APK ist größer. Sie liegt deshalb
// in Teilen neben der Website (scripts/android-release.py) und wird hier beim Herunterladen wieder zusammengesetzt.
// Läuft nur für /android/*.apk und für Adressen, die es nicht gibt (wrangler.jsonc). Speichert und protokolliert nichts.
const DOWNLOAD_PATH = /^\/android\/[^/]+\.apk$/;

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

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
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
      "X-Content-Type-Options": "nosniff"
    };
    if (request.method === "HEAD") return new Response(null, { headers });

    const { readable, writable } = new FixedLengthStream(apk.bytes);
    ctx.waitUntil(pipeParts(apk.parts, env, base, writable));
    return new Response(readable, { headers });
  }
};
