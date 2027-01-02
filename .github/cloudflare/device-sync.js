// Lauscher • Ablage für den freiwilligen Abgleich zwischen Geräten: lauscher.app/sync/<Kanal> (App-Seite: js/device-sync.js).
// Kennt nur verschlüsselte Blöcke. Schlüssel und Code bleiben auf den Geräten, aus dem Kanal lassen sie sich nicht errechnen.
// Ein Kanal = ein Durable Object in der EU mit genau einem Block. Es gibt keine Liste der Kanäle, kein Konto und kein Protokoll.
// - Sync-Revision: Anfrage nennt den Stand, den das Gerät kennt (0 = neu anlegen), Antwort den aktuellen (0 = es gibt keinen).
//   Nur an dieser Angabe erkennt die App, dass ein Abgleich wirklich beendet ist und nicht bloß der Server fehlt.
// - Die installierten Apps rufen von einer eigenen Herkunft aus an (APP_ORIGINS), der Browser verlangt dafür CORS-Angaben.
// - Nach RETENTION_DAYS ohne Abruf löscht sich der Kanal selbst.
const SYNC_PATH = /^\/sync\/([A-Za-z0-9_-]{22})$/;
const MAX_BYTES = 1024 * 1024;
const RETENTION_DAYS = 365;
const DAY_MS = 24 * 60 * 60 * 1000;
// So heißen die Seiten in den Capacitor-Apps: Android, iOS
const APP_ORIGINS = ["https://localhost", "capacitor://localhost"];

function reply(status, body = null, revision = null) {
  const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "X-Robots-Tag": "noindex" };
  if (revision !== null) headers["Sync-Revision"] = String(revision);
  if (body) headers["Content-Type"] = "application/octet-stream";
  return new Response(body, { status, headers });
}

/** Die angefragte Fassung oder NaN, wenn die Angabe fehlt oder keine Zahl ist */
function readRevision(request) {
  const raw = request.headers.get("Sync-Revision") || "";
  return /^\d{1,12}$/.test(raw) ? Number(raw) : NaN;
}

/** Inhalt lesen, aber nie mehr als erlaubt: null = zu groß. Auf Content-Length ist kein Verlass, manche Wege lassen sie weg. */
async function readBlock(request) {
  const chunks = [];
  let size = 0;
  const reader = request.body?.getReader();
  while (reader) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const block = new Uint8Array(size);
  let at = 0;
  for (const chunk of chunks) {
    block.set(chunk, at);
    at += chunk.byteLength;
  }
  return block.buffer;
}

export class SyncChannel {
  constructor(ctx) {
    this.storage = ctx.storage;
  }

  /** Frist ab heute neu setzen, höchstens einmal am Tag */
  async renew() {
    const due = Date.now() + RETENTION_DAYS * DAY_MS;
    const alarm = await this.storage.getAlarm();
    if (!alarm || due - alarm > DAY_MS) await this.storage.setAlarm(due);
  }

  async clear() {
    await this.storage.deleteAlarm();
    await this.storage.deleteAll();
  }

  async alarm() {
    await this.clear();
  }

  async fetch(request) {
    const known = readRevision(request);
    // Den Inhalt zuerst ganz lesen: Zwischen Prüfen und Schreiben darf keine andere Anfrage dazwischenkommen
    const body = request.method === "PUT" ? await readBlock(request) : null;
    if (request.method === "PUT" && !body?.byteLength) return reply(body ? 400 : 413);
    const revision = (await this.storage.get("revision")) || 0;

    if (request.method === "PUT") {
      if (known !== revision) return reply(revision ? 409 : 404, null, revision);
      await this.storage.put({ revision: revision + 1, block: body });
      await this.renew();
      return reply(revision ? 200 : 201, null, revision + 1);
    }
    if (!revision) return reply(404, null, 0);
    if (request.method === "DELETE") {
      await this.clear();
      return reply(204, null, 0);
    }
    await this.renew();
    return known === revision ? reply(204, null, revision) : reply(200, await this.storage.get("block"), revision);
  }
}

/** Nur die eigenen Apps dürfen aus einer anderen Herkunft lesen und schreiben */
function allowApp(request, response) {
  const origin = request.headers.get("Origin");
  if (!APP_ORIGINS.includes(origin)) return response;
  const allowed = new Response(response.body, response);
  allowed.headers.set("Access-Control-Allow-Origin", origin);
  allowed.headers.set("Access-Control-Expose-Headers", "Sync-Revision");
  allowed.headers.set("Vary", "Origin");
  if (request.method === "OPTIONS") {
    allowed.headers.set("Access-Control-Allow-Methods", "GET, PUT, DELETE");
    allowed.headers.set("Access-Control-Allow-Headers", "Sync-Revision, Content-Type");
    allowed.headers.set("Access-Control-Max-Age", "86400");
  }
  return allowed;
}

export async function handleSync(request, env) {
  return allowApp(request, await answer(request, env));
}

async function answer(request, env) {
  const channel = new URL(request.url).pathname.match(SYNC_PATH)?.[1];
  if (!channel) return reply(404);
  // Vorab-Anfrage des Browsers, nur für die Apps
  if (request.method === "OPTIONS" && APP_ORIGINS.includes(request.headers.get("Origin"))) return reply(204);
  if (!["GET", "PUT", "DELETE"].includes(request.method)) return reply(405);
  if (request.method === "PUT") {
    if (Number.isNaN(readRevision(request))) return reply(400);
    if (Number(request.headers.get("Content-Length")) > MAX_BYTES) return reply(413);
  }
  const channels = env.SYNC_CHANNELS.jurisdiction("eu");
  return channels.get(channels.idFromName(channel)).fetch(request);
}
