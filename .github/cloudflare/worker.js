// Lauscher • Einstieg für den Server-Code auf lauscher.app. Läuft nur für die Adressen aus run_worker_first (wrangler.jsonc)
// und für Adressen, die es nicht gibt. Alles andere liefert Cloudflare direkt als Datei aus.
import apkDownload from "./apk-download.js";
import { handleSync, SyncChannel } from "./device-sync.js";

export { SyncChannel };

export default {
  fetch(request, env, ctx) {
    return new URL(request.url).pathname.startsWith("/sync/") ? handleSync(request, env) : apkDownload.fetch(request, env, ctx);
  }
};
