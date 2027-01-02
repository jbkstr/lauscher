import UIKit
import Capacitor

/// Lauscher • Kleine Bausteine der iOS-App, aufgerufen aus AppDelegate, SceneDelegate (beide von scripts/sync-ios.sh ergänzt)
/// und LauscherBridgeViewController (MidiInputPlugin.swift).

/// Profil und Einstellungen bleiben auf dem Gerät, wie in der Android-App (allowBackup="false"): Weder iCloud noch eine
/// Sicherung am Computer nimmt sie auf. Für ein neues Gerät gibt es „Geräte abgleichen“ und „Profil sichern“.
enum LauscherBackupExclusion {
    private static var observer: NSObjectProtocol?

    /// Beim Start und jedes Mal, wenn die App in den Hintergrund geht: Neu geschriebene Dateien verlieren die Markierung.
    static func install() {
        apply()
        guard observer == nil else { return }
        observer = NotificationCenter.default.addObserver(
            forName: UIApplication.didEnterBackgroundNotification, object: nil, queue: nil
        ) { _ in apply() }
    }

    static func apply() {
        let fileManager = FileManager.default
        if let documents = fileManager.urls(for: .documentDirectory, in: .userDomainMask).first {
            // Spiegel des Profils (js/themes-mascot.js)
            exclude(documents)
            let files = (try? fileManager.contentsOfDirectory(at: documents, includingPropertiesForKeys: nil)) ?? []
            files.forEach(exclude)
        }
        if let library = fileManager.urls(for: .libraryDirectory, in: .userDomainMask).first {
            // localStorage der WebView. Beim ersten Start gibt es den Ordner noch nicht
            let webKit = library.appendingPathComponent("WebKit", isDirectory: true)
            try? fileManager.createDirectory(at: webKit, withIntermediateDirectories: true)
            exclude(webKit)
        }
    }

    private static func exclude(_ url: URL) {
        var target = url
        var values = URLResourceValues()
        values.isExcludedFromBackup = true
        do {
            try target.setResourceValues(values)
        } catch {
            print("Lauscher: Backup-Ausschluss fehlgeschlagen für \(url.lastPathComponent): \(error)")
        }
    }
}

/// Schnellzugriffe beim langen Drücken auf das App-Symbol (UIApplicationShortcutItems in Info.plist). Sie gehen als
/// lauscher://-Link denselben Weg wie geteilte Links (appUrlOpen, js/shared-links.js).
enum LauscherShortcuts {
    private static var isBridgeReady = false
    private static var pendingURL: URL?

    @discardableResult
    static func open(_ item: UIApplicationShortcutItem) -> Bool {
        guard let target = item.userInfo?["go"] as? String,
              let url = URL(string: "lauscher://open#go=\(target)") else { return false }
        if isBridgeReady {
            post(url)
        } else {
            pendingURL = url // Kaltstart: Das App-Plugin hört noch nicht zu
        }
        return true
    }

    /// Ab jetzt merkt sich das App-Plugin den Link, bis das JavaScript ihn abholt.
    static func bridgeDidLoad() {
        isBridgeReady = true
        guard let url = pendingURL else { return }
        pendingURL = nil
        post(url)
    }

    private static func post(_ url: URL) {
        NotificationCenter.default.post(name: .capacitorOpenURL, object: ["url": url, "options": [String: Any]()] as [String: Any?])
    }
}
