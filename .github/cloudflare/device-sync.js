// Lauscher • Ablage für den freiwilligen Abgleich zwischen Geräten: lauscher.app/sync/<Kanal> (App-Seite: js/device-sync.js).
// Kennt nur verschlüsselte Blöcke. Schlüssel und Code bleiben auf den Geräten, aus dem Kanal lassen sie sich nicht errechnen.
// Ein Kanal = ein Durable Object in der EU mit genau einem Block. Es gibt keine Liste der Kanäle, kein Konto und kein Protokoll.
// - Sync-Revision: Anfrage nennt den Stand, den das Gerät kennt (0 = neu anlegen), Antwort den aktuellen (0 = es gibt keinen).
//   Nur an dieser Angabe erkennt die App, dass ein Abgleich wirklich beendet ist und nicht bloß der Server fehlt.
// - Nach RETENTION_DAYS ohne Abruf löscht sich der Kanal selbst.
const SYNC_PATH = /^\/sync\/([A-Za-z0-9_-]{22})$/;
const MAX_BYTES = 1024 * 1024;
const RETENTION_DAYS = 365;
const DAY_MS = 24 * 60 * 60 * 1000;

function reply(status, body = null, revision = null) {
  const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
  if (revision !== null) headers["Sync-Revision"] = String(revision);
  if (body) headers["Content-Type"] = "application/octet-stream";
  return new Response(body, { status, headers });
}

/** Die angefragte Fassung oder NaN, wenn die Angabe fehlt oder keine Zahl ist */
function readRevision(request) {
  const raw = request.headers.get("Sync-Revision") || "";
  return /^\d{1,12}$/.test(raw) ? Number(raw) : NaN;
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
    const body = request.method === "PUT" ? await request.arrayBuffer() : null;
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

export async function handleSync(request, env) {
  const channel = new URL(request.url).pathname.match(SYNC_PATH)?.[1];
  if (!channel) return reply(404);
  if (!["GET", "PUT", "DELETE"].includes(request.method)) return reply(405);
  if (request.method === "PUT") {
    const length = Number(request.headers.get("Content-Length"));
    if (Number.isNaN(readRevision(request)) || !length) return reply(400);
    if (length > MAX_BYTES) return reply(413);
  }
  const channels = env.SYNC_CHANNELS.jurisdiction("eu");
  return channels.get(channels.idFromName(channel)).fetch(request);
}
