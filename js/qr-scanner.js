/**
 * Lauscher • QR-Code mit der Kamera lesen (zurzeit für „Geräte abgleichen“, js/device-sync.js)
 * - Lädt erst beim Scannen, zusammen mit js/jsqr.js (LAZY_MODULE_SPECS „qr-scanner“).
 * - Die Kamerabilder bleiben im Arbeitsspeicher dieses Geräts. Nichts wird gespeichert oder verschickt.
 * - Die Kamera läuft nur, solange das Bild zu sehen ist: Sie endet beim Treffer, beim Abbrechen und im Hintergrund.
 */
"use strict";

const QR_SCAN_INTERVAL_MS = 120;
const QR_SCAN_SIZE = 600; // Kantenlänge des ausgewerteten Ausschnitts in Pixeln

let _qrScan = null; // laufender Scan: { video, stream, timer, onStop }

/** Ergebnis: "ok", "denied", "no-camera", "failed" oder "stopped". onText(text) gibt true zurück, wenn der Code passt. */
async function startQrScan(video, { onText, onStop }) {
  stopQrScan();
  const scan = { video, stream: null, timer: null, onStop };
  _qrScan = scan;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } }
    });
    if (_qrScan !== scan) {
      stream.getTracks().forEach(track => track.stop());
      return "stopped";
    }
    scan.stream = stream;
    video.srcObject = stream;
    await video.play();
  } catch (err) {
    if (_qrScan !== scan) return "stopped";
    stopQrScan();
    if (["NotAllowedError", "SecurityError"].includes(err?.name)) return "denied";
    return ["NotFoundError", "OverconstrainedError"].includes(err?.name) ? "no-camera" : "failed";
  }
  if (_qrScan !== scan) return "stopped";
  // z. B. wenn das System die Kamera einer anderen App gibt
  scan.stream.getVideoTracks()[0]?.addEventListener("ended", () => endQrScan(scan));
  const canvas = document.createElement("canvas");
  const look = () => {
    if (_qrScan !== scan) return;
    const text = readQrFrame(video, canvas);
    if (text && onText(text)) stopQrScan();
    else scan.timer = setTimeout(look, QR_SCAN_INTERVAL_MS);
  };
  look();
  return "ok";
}

/** Wertet die Mitte des Kamerabilds aus, denselben quadratischen Ausschnitt, den man sieht. */
function readQrFrame(video, canvas) {
  const side = Math.min(video.videoWidth, video.videoHeight);
  if (!side) return "";
  const size = Math.min(side, QR_SCAN_SIZE);
  if (canvas.width !== size) canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(video, (video.videoWidth - side) / 2, (video.videoHeight - side) / 2, side, side, 0, 0, size, size);
  return jsQR(ctx.getImageData(0, 0, size, size).data, size, size, { inversionAttempts: "dontInvert" })?.data || "";
}

function stopQrScan() {
  const scan = _qrScan;
  _qrScan = null;
  if (!scan) return;
  clearTimeout(scan.timer);
  scan.stream?.getTracks().forEach(track => track.stop());
  scan.video.srcObject = null;
}

/** Ende von außen (Hintergrund, Kamera weg): Die Ansicht muss davon erfahren. */
function endQrScan(scan = _qrScan) {
  if (!scan || _qrScan !== scan) return;
  stopQrScan();
  scan.onStop?.();
}

document.addEventListener("visibilitychange", () => {
  // Die Nachfrage nach der Kamera kann die App kurz verdecken, das beendet den Scan nicht
  if (document.hidden && _qrScan?.stream) endQrScan();
});
