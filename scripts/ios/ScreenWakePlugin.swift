import UIKit
import Capacitor

/// Lauscher • Bildschirm anlassen (js/screen-wake.js), solange Metronom, Bordun, Stimmgerät oder „Nur hören“ laufen.
///
/// setKeepAwake({ enabled }): schaltet die automatische Sperre aus oder wieder ein. Gilt nur, solange die App vorn ist.
@objc(ScreenWakePlugin)
public class ScreenWakePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "ScreenWakePlugin"
    public let jsName = "LauscherScreen"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "setKeepAwake", returnType: CAPPluginReturnPromise)
    ]

    @objc func setKeepAwake(_ call: CAPPluginCall) {
        let enabled = call.getBool("enabled", false)
        DispatchQueue.main.async {
            UIApplication.shared.isIdleTimerDisabled = enabled
            call.resolve()
        }
    }
}
