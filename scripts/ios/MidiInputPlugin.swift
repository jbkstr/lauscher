import Foundation
import CoreMIDI
import CoreBluetooth
#if canImport(UIKit)
import UIKit
#endif
#if canImport(CoreAudioKit)
import CoreAudioKit
#endif
import Capacitor

/// Reine, plattformunabhängige MIDI-1.0-/UMP-Konvertierung für CoreMIDI (testbar ohne Hardware).
public enum LauscherMidiCodec {

    public struct ShortMessage: Equatable {
        public let status: UInt8
        public let data1: UInt8
        public let data2: UInt8

        public init(status: UInt8, data1: UInt8, data2: UInt8) {
            self.status = status
            self.data1 = data1
            self.data2 = data2
        }
    }

    /// Wortlänge (Anzahl 32-Bit-Wörter) eines Universal MIDI Packets nach MIDI-2.0-UMP-Spezifikation (M2-104-UM).
    public static func umpWordCount(forMessageType mt: UInt8) -> Int {
        switch mt & 0x0F {
        case 0x0, 0x1, 0x2, 0x6, 0x7:
            return 1
        case 0x3, 0x4, 0x8, 0x9, 0xA:
            return 2
        case 0xB, 0xC:
            return 3
        case 0x5, 0xD, 0xE, 0xF:
            return 4
        default:
            return 1
        }
    }

    /// Dekodiert UMP-Wörter (aus einem CoreMIDI-MIDIEventPacket) in Kurznachrichten,
    /// die Lauscher nutzt (Note-Off 0x80, Note-On 0x90, Control Change 0xB0).
    /// Unterstützt primär MIDI 1.0 Channel Voice (mt = 0x2) sowie defensiv MIDI 2.0 Channel Voice (mt = 0x4).
    public static func decodeUMPWords(_ words: [UInt32]) -> [ShortMessage] {
        var result: [ShortMessage] = []
        result.reserveCapacity(words.count)

        var idx = 0
        let count = words.count
        while idx < count {
            let w0 = words[idx]
            let mt = UInt8((w0 >> 28) & 0x0F)
            let len = umpWordCount(forMessageType: mt)
            if idx + len > count {
                break
            }

            if mt == 0x2 {
                // MIDI 1.0 Channel Voice Message (32 Bit):
                // [mt:4][group:4][status:8][data1:8][data2:8]
                let status = UInt8((w0 >> 16) & 0xFF)
                let high = status & 0xF0
                if high == 0x80 || high == 0x90 || high == 0xB0 {
                    let d1 = UInt8((w0 >> 8) & 0x7F)
                    let d2 = UInt8(w0 & 0x7F)
                    result.append(ShortMessage(status: status, data1: d1, data2: d2))
                }
            } else if mt == 0x4 {
                // MIDI 2.0 Channel Voice Message (64 Bit) als defensiver Fallback
                let w1 = words[idx + 1]
                let status = UInt8((w0 >> 16) & 0xFF)
                let high = status & 0xF0
                if high == 0x90 {
                    let d1 = UInt8((w0 >> 8) & 0x7F)
                    let vel16 = (w1 >> 16) & 0xFFFF
                    // MIDI-2.0-Spec: Note-On mit Velocity 0 bleibt Note-On mit minimaler Velocity 1
                    let d2: UInt8 = vel16 == 0 ? 1 : max(1, UInt8(vel16 >> 9))
                    result.append(ShortMessage(status: status, data1: d1, data2: d2))
                } else if high == 0x80 {
                    let d1 = UInt8((w0 >> 8) & 0x7F)
                    let vel16 = (w1 >> 16) & 0xFFFF
                    let d2 = UInt8((vel16 >> 9) & 0x7F)
                    result.append(ShortMessage(status: status, data1: d1, data2: d2))
                } else if high == 0xB0 {
                    let d1 = UInt8((w0 >> 8) & 0x7F)
                    let d2 = UInt8((w1 >> 25) & 0x7F)
                    result.append(ShortMessage(status: status, data1: d1, data2: d2))
                }
            }

            idx += len
        }

        return result
    }

    /// Zerlegt einen MIDI-1.0-Bytestrom (inkl. Running Status, eingeschobener Echtzeit-Bytes
    /// 0xF8–0xFF nach MIDI-1.0-Spec, SysEx-Überspringen & Statusbyte-Resync) in
    /// MIDI-1.0-UMP-Wörter (Message Type 0x2) für MIDISendEventList().
    public static func encodeMidi1BytesToUMPWords(_ bytes: [UInt8], group: UInt8 = 0) -> [UInt32] {
        var words: [UInt32] = []
        if bytes.isEmpty { return words }

        var runningStatus: UInt8 = 0
        var i = 0
        let count = bytes.count
        let grp = UInt32(group & 0x0F)

        while i < count {
            let b = bytes[i]

            // Echtzeit-Bytes (0xF8..0xFF) überspringen, ohne Running Status zu löschen
            if b >= 0xF8 {
                i += 1
                continue
            }

            // SysEx (0xF0 ... 0xF7) überspringen; Realtime-Bytes ignorieren, bei unerwartetem Statusbyte resync
            if b == 0xF0 {
                runningStatus = 0
                i += 1
                while i < count {
                    let sb = bytes[i]
                    if sb >= 0xF8 {
                        i += 1
                        continue
                    }
                    if sb == 0xF7 {
                        i += 1
                        break
                    }
                    if (sb & 0x80) != 0 {
                        break
                    }
                    i += 1
                }
                continue
            }

            // System-Common-Nachrichten (0xF1..0xF7) überspringen
            if b >= 0xF1 {
                runningStatus = 0
                let commonDataLen = (b == 0xF1 || b == 0xF3) ? 1 : (b == 0xF2 ? 2 : 0)
                i += 1
                var skipped = 0
                while skipped < commonDataLen && i < count {
                    let db = bytes[i]
                    if db >= 0xF8 {
                        i += 1
                        continue
                    }
                    if (db & 0x80) != 0 {
                        break
                    }
                    skipped += 1
                    i += 1
                }
                continue
            }

            let status: UInt8
            if (b & 0x80) != 0 {
                status = b
                runningStatus = status
                i += 1
            } else {
                guard runningStatus != 0 else {
                    i += 1
                    continue
                }
                status = runningStatus
            }

            let high = status & 0xF0
            let dataLen = (high == 0xC0 || high == 0xD0) ? 1 : 2
            var d1: UInt8 = 0
            var d2: UInt8 = 0
            var collected = 0
            var resync = false

            while collected < dataLen && i < count {
                let db = bytes[i]
                if db >= 0xF8 {
                    i += 1
                    continue
                }
                if (db & 0x80) != 0 {
                    resync = true
                    break
                }
                if collected == 0 {
                    d1 = db & 0x7F
                } else {
                    d2 = db & 0x7F
                }
                collected += 1
                i += 1
            }

            if resync { continue }
            if collected < dataLen { break }

            // MIDI 1.0 Channel Voice UMP: [0x2:4][group:4][status:8][d1:8][d2:8]
            let word: UInt32 = ((0x20 | grp) << 24)
                | (UInt32(status) << 16)
                | (UInt32(d1) << 8)
                | UInt32(d2)
            words.append(word)
        }

        return words
    }

    /// Erzeugt Local Control On (CC 122 = 127) auf allen 16 MIDI-Kanälen als UMP-Wörter.
    public static func localControlRestoreUMPWords(group: UInt8 = 0) -> [UInt32] {
        let grp = UInt32(group & 0x0F)
        return (0..<16).map { ch in
            let status = UInt32(0xB0 | (ch & 0x0F))
            return ((0x20 | grp) << 24) | (status << 16) | (UInt32(122) << 8) | UInt32(127)
        }
    }
}

/**
 * Lauscher • Natives Apple-CoreMIDI-Plugin für iOS, iPadOS & macOS (Designed for iPad / Mac Catalyst).
 *
 * Nutzt Apples CoreMIDI (ab iOS 15, moderne UMP-APIs MIDIInputPortCreateWithProtocol &
 * MIDISendEventList) sowie CoreAudioKit.CABTMIDICentralViewController für Bluetooth-LE-MIDI:
 * - Erkennt USB-MIDI, Bluetooth-MIDI und virtuelle/Netzwerk-MIDI-Quellen automatisch (Hot-Plug).
 * - Empfängt Note-On/Off und Sustain (CC 64) auf einer eigenen seriellen Queue, ohne den
 *   CoreMIDI-Echtzeit-Thread zu blockieren.
 * - Sendet Local Control Off (CC 122 = 0) bzw. stellt Local Control On (CC 122 = 127) beim
 *   Beenden zuverlässig wieder her.
 * - Implementiert dieselbe JS-Schnittstelle „MidiInput“ wie das Android-Plugin (MidiInputPlugin.java).
 */
@objc(MidiInputPlugin)
public class MidiInputPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "MidiInputPlugin"
    public let jsName = "MidiInput"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "isSupported", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "start", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "getDevices", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "sendMessage", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "openBluetoothPicker", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "scanBluetoothDevices", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stopBluetoothScan", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "connectBluetoothDevice", returnType: CAPPluginReturnPromise)
    ]

    // Wartezeiten nach Local Control On (CC 122 = 127), bevor Ports/Client freigegeben werden:
    // BLE-MIDI verschickt Pakete asynchron über Verbindungsintervalle.
    private static let localControlRestoreWaitUsbNs: UInt64 = 40_000_000
    private static let localControlRestoreWaitBleNs: UInt64 = 300_000_000
    private static let backgroundRestoreFlushUsbMs = 60
    private static let backgroundRestoreFlushBleMs = 350

    private static var isRunningOnMac: Bool {
        #if targetEnvironment(macCatalyst)
        return true
        #else
        if #available(iOS 14.0, *) {
            return ProcessInfo.processInfo.isiOSAppOnMac
        }
        return false
        #endif
    }

    private struct DeviceEntry: Equatable {
        let id: String
        let name: String
        let manufacturer: String
        let type: String // "usb" | "bluetooth" | "virtual"
        var sources: [MIDIEndpointRef]
        var destinations: [MIDIEndpointRef]

        var hasInput: Bool { !sources.isEmpty }
        var hasOutput: Bool { !destinations.isEmpty }

        func toJSObject() -> [String: Any] {
            return [
                "id": id,
                "name": name,
                "manufacturer": manufacturer,
                "type": type,
                "hasInput": hasInput,
                "hasOutput": hasOutput
            ]
        }

        var signature: String {
            return "\(id)|\(name)|\(type)|\(hasInput ? 1 : 0)|\(hasOutput ? 1 : 0)"
        }
    }

    private struct SourceMeta {
        let deviceId: String
        let deviceName: String
    }

    // Serielle Queue für CoreMIDI-Zustand, Geräte-Scans & eingehende Events
    private static let midiQueueKey = DispatchSpecificKey<UInt8>()
    private let midiQueue: DispatchQueue = {
        let q = DispatchQueue(label: "de.jbkstr.lauscher.coremidi", qos: .userInteractive)
        q.setSpecific(key: MidiInputPlugin.midiQueueKey, value: 1)
        return q
    }()

    // Zustand – ausschließlich auf midiQueue lesen/schreiben
    private var started = false
    private var midiClient: MIDIClientRef = 0
    private var inputPort: MIDIPortRef = 0
    private var outputPort: MIDIPortRef = 0
    private var connectedSources: Set<MIDIEndpointRef> = []
    private var devices: [DeviceEntry] = []
    private var sourceMetaByRef: [MIDIEndpointRef: SourceMeta] = [:]
    private var lastEmittedSignature: String = ""
    private var pendingRefreshWorkItem: DispatchWorkItem?
    private var didSendLocalControlOff = false

    // Main-Thread-Zustand für den nativen Bluetooth-MIDI-Dialog
    #if canImport(UIKit) && canImport(CoreAudioKit)
    private weak var activeBluetoothNav: UINavigationController?
    private var activeBluetoothDismissDelegate: BluetoothPickerDismissProxy?
    private var activeBluetoothCall: CAPPluginCall?
    #endif

    private var lifecycleObservers: [NSObjectProtocol] = []

    override public func load() {
        #if canImport(UIKit)
        let bgObs = NotificationCenter.default.addObserver(
            forName: UIApplication.didEnterBackgroundNotification,
            object: nil,
            queue: nil
        ) { [weak self] _ in
            self?.handleAppDidEnterBackground()
        }
        lifecycleObservers.append(bgObs)

        let obs = NotificationCenter.default.addObserver(
            forName: UIApplication.willTerminateNotification,
            object: nil,
            queue: nil
        ) { [weak self] _ in
            self?.handleAppWillTerminate()
        }
        lifecycleObservers.append(obs)
        #endif
    }

    deinit {
        for obs in lifecycleObservers {
            NotificationCenter.default.removeObserver(obs)
        }
        lifecycleObservers.removeAll()
        teardownCoreMidiSync(restoreLocalControl: true, waitAfterRestore: false)
    }

    // ---------- Capacitor-Plugin-Methoden ----------

    @objc public func isSupported(_ call: CAPPluginCall) {
        let btSupported = hasBluetoothPickerSupport()
        call.resolve([
            "supported": true,
            "bluetoothSupported": btSupported,
            "bluetoothMode": btSupported ? "picker" : "none",
            "platform": Self.isRunningOnMac ? "macos" : "ios"
        ])
    }

    @objc public func start(_ call: CAPPluginCall) {
        midiQueue.async { [weak self] in
            guard let self = self else {
                call.reject("Plugin unavailable", "UNAVAILABLE")
                return
            }

            if !self.started {
                let setupStatus = self.setupCoreMidiLocked()
                guard setupStatus == noErr else {
                    call.reject("CoreMIDI initialization failed (OSStatus \(setupStatus))", "UNSUPPORTED")
                    return
                }
                self.started = true
            }

            let currentDevices = self.refreshDevicesLocked(emitIfChanged: false)
            let btSupported = self.hasBluetoothPickerSupport()
            call.resolve([
                "started": true,
                "devices": currentDevices.map { $0.toJSObject() },
                "bluetoothSupported": btSupported,
                "bluetoothMode": btSupported ? "picker" : "none",
                "platform": Self.isRunningOnMac ? "macos" : "ios"
            ])
        }
    }

    @objc public func stop(_ call: CAPPluginCall) {
        dismissBluetoothPickerIfOpen()
        midiQueue.async { [weak self] in
            guard let self = self else {
                call.resolve(["stopped": true])
                return
            }
            self.stopCoreMidiLocked(restoreLocalControl: true) {
                call.resolve(["stopped": true])
            }
        }
    }

    @objc public func getDevices(_ call: CAPPluginCall) {
        midiQueue.async { [weak self] in
            guard let self = self else {
                call.resolve(["devices": []])
                return
            }
            let currentDevices: [DeviceEntry]
            if self.started {
                currentDevices = self.refreshDevicesLocked(emitIfChanged: false)
            } else {
                currentDevices = self.discoverDevices()
            }
            call.resolve([
                "devices": currentDevices.map { $0.toJSObject() }
            ])
        }
    }

    @objc public func sendMessage(_ call: CAPPluginCall) {
        guard let rawArray = call.getArray("data"), !rawArray.isEmpty else {
            call.reject("Missing MIDI data bytes", "INVALID_ARGS")
            return
        }
        let targetDeviceId = call.getString("deviceId") ?? "all"

        var bytes: [UInt8] = []
        bytes.reserveCapacity(rawArray.count)
        for item in rawArray {
            if let num = item as? NSNumber {
                bytes.append(UInt8(num.intValue & 0xFF))
            } else if let intVal = item as? Int {
                bytes.append(UInt8(intVal & 0xFF))
            } else {
                call.reject("Invalid MIDI byte array", "INVALID_ARGS")
                return
            }
        }

        let umpWords = LauscherMidiCodec.encodeMidi1BytesToUMPWords(bytes)
        if umpWords.isEmpty {
            call.resolve(["sent": 0])
            return
        }

        midiQueue.async { [weak self] in
            guard let self = self else {
                call.resolve(["sent": 0])
                return
            }
            guard self.started, self.outputPort != 0 else {
                call.resolve(["sent": 0])
                return
            }

            let sentCount = self.sendUMPWordsLocked(umpWords, targetDeviceId: targetDeviceId)
            if sentCount > 0 {
                // Local-Control-Zustand (CC 122) für sauberes Wiederherstellen im Hintergrund/beim Beenden merken
                for word in umpWords {
                    let status = UInt8((word >> 16) & 0xFF)
                    if (status & 0xF0) == 0xB0 {
                        let cc = UInt8((word >> 8) & 0x7F)
                        let val = UInt8(word & 0x7F)
                        if cc == 122 {
                            if val == 0 {
                                self.didSendLocalControlOff = true
                            } else if val == 127 {
                                self.didSendLocalControlOff = false
                            }
                        }
                    }
                }
            }
            call.resolve(["sent": sentCount])
        }
    }

    @objc public func openBluetoothPicker(_ call: CAPPluginCall) {
        presentBluetoothPicker(call)
    }

    /// Kompatibilitäts-Alias zur Android-Methode: öffnet auf iOS/iPadOS/macOS den nativen Bluetooth-MIDI-Dialog.
    @objc public func scanBluetoothDevices(_ call: CAPPluginCall) {
        presentBluetoothPicker(call)
    }

    @objc public func stopBluetoothScan(_ call: CAPPluginCall) {
        dismissBluetoothPickerIfOpen()
        notifyListeners("bleScanState", data: ["scanning": false])
        call.resolve(["scanning": false])
    }

    @objc public func connectBluetoothDevice(_ call: CAPPluginCall) {
        call.reject("Use the native Bluetooth MIDI dialog on Apple platforms", "UNSUPPORTED")
    }

    // ---------- CoreMIDI-Lebenszyklus & Nachrichtenempfang ----------

    private func setupCoreMidiLocked() -> OSStatus {
        var client: MIDIClientRef = 0
        let clientStatus = MIDIClientCreateWithBlock("LauscherMIDI" as CFString, &client) { [weak self] notificationPtr in
            let msgId = notificationPtr.pointee.messageID
            switch msgId {
            case .msgSetupChanged, .msgObjectAdded, .msgObjectRemoved, .msgPropertyChanged:
                self?.scheduleDeviceRefresh()
            default:
                break
            }
        }
        guard clientStatus == noErr, client != 0 else {
            return clientStatus != noErr ? clientStatus : -1
        }

        var inPort: MIDIPortRef = 0
        let inStatus = MIDIInputPortCreateWithProtocol(
            client,
            "LauscherInput" as CFString,
            ._1_0,
            &inPort
        ) { [weak self] eventListPtr, srcConnRefCon in
            // Läuft auf CoreMIDIs Echtzeit-Thread: keine Locks, kein Capacitor-Aufruf, kein Dangling Pointer!
            // srcConnRefCon trägt direkt den Wert des MIDIEndpointRef (UInt32 als Bit-Muster).
            let sourceRef = MIDIEndpointRef(UInt(bitPattern: srcConnRefCon))
            let extracted = Self.extractEventsFromEventList(eventListPtr)
            guard !extracted.isEmpty else { return }
            self?.midiQueue.async { [weak self] in
                self?.dispatchIncomingEventsLocked(extracted, sourceRef: sourceRef)
            }
        }
        guard inStatus == noErr, inPort != 0 else {
            MIDIClientDispose(client)
            return inStatus != noErr ? inStatus : -1
        }

        var outPort: MIDIPortRef = 0
        let outStatus = MIDIOutputPortCreate(client, "LauscherOutput" as CFString, &outPort)
        guard outStatus == noErr, outPort != 0 else {
            MIDIPortDispose(inPort)
            MIDIClientDispose(client)
            return outStatus != noErr ? outStatus : -1
        }

        self.midiClient = client
        self.inputPort = inPort
        self.outputPort = outPort
        self.connectedSources.removeAll()
        self.sourceMetaByRef.removeAll()
        self.devices.removeAll()
        self.lastEmittedSignature = ""
        return noErr
    }

    private func scheduleDeviceRefresh() {
        midiQueue.async { [weak self] in
            guard let self = self, self.started else { return }
            self.pendingRefreshWorkItem?.cancel()
            let item = DispatchWorkItem { [weak self] in
                guard let self = self, self.started else { return }
                _ = self.refreshDevicesLocked(emitIfChanged: true)
            }
            self.pendingRefreshWorkItem = item
            // CoreMIDI feuert beim Anstecken oft mehrere Notifications in wenigen ms – kurz bündeln
            self.midiQueue.asyncAfter(deadline: .now() + .milliseconds(40), execute: item)
        }
    }

    @discardableResult
    private func refreshDevicesLocked(emitIfChanged: Bool) -> [DeviceEntry] {
        let discovered = discoverDevices()
        let desiredSources = Set(discovered.flatMap { $0.sources })

        // Getrennte Quellen vom Input-Port abmelden
        for staleSource in connectedSources.subtracting(desiredSources) {
            if inputPort != 0 {
                MIDIPortDisconnectSource(inputPort, staleSource)
            }
            connectedSources.remove(staleSource)
        }

        // Neue Quellen am Input-Port anmelden (srcConnRefCon = Bit-Muster von sourceRef, null Heap-Zugriff)
        if inputPort != 0 {
            for source in desiredSources.subtracting(connectedSources) {
                let refCon = UnsafeMutableRawPointer(bitPattern: UInt(source))
                let status = MIDIPortConnectSource(inputPort, source, refCon)
                if status == noErr {
                    connectedSources.insert(source)
                }
            }
        }

        var metaMap: [MIDIEndpointRef: SourceMeta] = [:]
        for dev in discovered {
            let meta = SourceMeta(deviceId: dev.id, deviceName: dev.name)
            for src in dev.sources {
                metaMap[src] = meta
            }
        }

        self.devices = discovered
        self.sourceMetaByRef = metaMap

        let nextSig = discovered.map { $0.signature }.sorted().joined(separator: "\n")
        let changed = nextSig != lastEmittedSignature
        lastEmittedSignature = nextSig

        if discovered.isEmpty {
            didSendLocalControlOff = false
        }

        if emitIfChanged && changed {
            let payload: [String: Any] = [
                "devices": discovered.map { $0.toJSObject() }
            ]
            notifyListeners("midiDevicesChanged", data: payload)
        }

        return discovered
    }

    private func dispatchIncomingEventsLocked(
        _ events: [(msg: LauscherMidiCodec.ShortMessage, timestamp: UInt64)],
        sourceRef: MIDIEndpointRef
    ) {
        guard started else { return }
        let meta = sourceMetaByRef[sourceRef] ?? SourceMeta(
            deviceId: sourceRef != 0 ? "ep:\(sourceRef)" : "",
            deviceName: "MIDI"
        )
        for item in events {
            let payload: [String: Any] = [
                "status": Int(item.msg.status),
                "data1": Int(item.msg.data1),
                "data2": Int(item.msg.data2),
                "deviceId": meta.deviceId,
                "deviceName": meta.deviceName,
                "timestamp": Double(item.timestamp)
            ]
            notifyListeners("midiMessage", data: payload)
        }
    }

    /// Liest eine CoreMIDI-MIDIEventList ohne Stack-Kopie des gesamten 64-Wort-Structs aus
    /// (verhindert Buffer-Overread am Ende variabler MIDIEventPacket-Listen und Alignment-Traps).
    private static func extractEventsFromEventList(
        _ eventListPtr: UnsafePointer<MIDIEventList>
    ) -> [(msg: LauscherMidiCodec.ShortMessage, timestamp: UInt64)] {
        guard let tsOffset = MemoryLayout<MIDIEventPacket>.offset(of: \.timeStamp),
              let wcOffset = MemoryLayout<MIDIEventPacket>.offset(of: \.wordCount),
              let wordsOffset = MemoryLayout<MIDIEventPacket>.offset(of: \.words) else {
            return []
        }

        var output: [(msg: LauscherMidiCodec.ShortMessage, timestamp: UInt64)] = []
        let numPackets = Int(eventListPtr.pointee.numPackets)
        guard numPackets > 0 else { return output }

        var packetPtr = UnsafeRawPointer(eventListPtr)
            .advanced(by: MemoryLayout<MIDIEventList>.offset(of: \.packet)!)
            .assumingMemoryBound(to: MIDIEventPacket.self)

        for _ in 0..<numPackets {
            let raw = UnsafeRawPointer(packetPtr)
            let timeStamp = raw.loadUnaligned(fromByteOffset: tsOffset, as: UInt64.self)
            let rawWordCount = Int(raw.loadUnaligned(fromByteOffset: wcOffset, as: UInt32.self))
            let safeWordCount = max(0, min(rawWordCount, 64))

            if safeWordCount > 0 {
                var words: [UInt32] = []
                words.reserveCapacity(safeWordCount)
                for wIdx in 0..<safeWordCount {
                    let word = raw.loadUnaligned(
                        fromByteOffset: wordsOffset + (wIdx * MemoryLayout<UInt32>.stride),
                        as: UInt32.self
                    )
                    words.append(word)
                }
                let decoded = LauscherMidiCodec.decodeUMPWords(words)
                for msg in decoded {
                    output.append((msg: msg, timestamp: timeStamp))
                }
            }

            packetPtr = UnsafePointer(MIDIEventPacketNext(packetPtr))
        }

        return output
    }

    // ---------- Senden & Local Control Wiederherstellung ----------

    private func sendUMPWordsLocked(_ words: [UInt32], targetDeviceId: String) -> Int {
        guard outputPort != 0, !words.isEmpty else { return 0 }

        var targetDestinations: [MIDIEndpointRef] = []
        var seenDest: Set<MIDIEndpointRef> = []
        for dev in devices {
            if targetDeviceId != "all" && dev.id != targetDeviceId {
                continue
            }
            for dest in dev.destinations where seenDest.insert(dest).inserted {
                targetDestinations.append(dest)
            }
        }
        guard !targetDestinations.isEmpty else { return 0 }

        var sentCount = 0
        for dest in targetDestinations {
            if sendUMPWords(words, to: dest, via: outputPort) {
                sentCount += 1
            }
        }
        return sentCount
    }

    private func sendUMPWords(_ words: [UInt32], to destination: MIDIEndpointRef, via port: MIDIPortRef) -> Bool {
        guard port != 0, destination != 0, !words.isEmpty else { return false }

        let bufferSize = 1024
        let alignment = MemoryLayout<MIDIEventList>.alignment
        let rawBuffer = UnsafeMutableRawPointer.allocate(byteCount: bufferSize, alignment: alignment)
        defer { rawBuffer.deallocate() }

        let eventListPtr = rawBuffer.bindMemory(to: MIDIEventList.self, capacity: 1)
        let chunkLimit = 32
        var offset = 0
        var anySent = false

        while offset < words.count {
            let end = min(offset + chunkLimit, words.count)
            let chunk = Array(words[offset..<end])
            let curPacket = MIDIEventListInit(eventListPtr, ._1_0)
            let added = chunk.withUnsafeBufferPointer { buf -> UnsafeMutablePointer<MIDIEventPacket>? in
                guard let base = buf.baseAddress else { return nil }
                return MIDIEventListAdd(eventListPtr, bufferSize, curPacket, 0, chunk.count, base)
            }
            if added != nil {
                if MIDISendEventList(port, destination, eventListPtr) == noErr {
                    anySent = true
                }
            }
            offset = end
        }
        return anySent
    }

    private func stopCoreMidiLocked(restoreLocalControl: Bool, completion: @escaping () -> Void) {
        pendingRefreshWorkItem?.cancel()
        pendingRefreshWorkItem = nil
        started = false

        let hadBle = devices.contains { $0.type == "bluetooth" && $0.hasOutput }
        let shouldRestore = restoreLocalControl && didSendLocalControlOff && outputPort != 0
        var restored = false
        if shouldRestore {
            let restoreWords = LauscherMidiCodec.localControlRestoreUMPWords()
            restored = sendUMPWordsLocked(restoreWords, targetDeviceId: "all") > 0
            didSendLocalControlOff = false
        }

        let oldClient = midiClient
        let oldInPort = inputPort
        let oldOutPort = outputPort
        let oldSources = connectedSources

        midiClient = 0
        inputPort = 0
        outputPort = 0
        connectedSources.removeAll()
        devices.removeAll()
        sourceMetaByRef.removeAll()
        lastEmittedSignature = ""

        // Empfang sofort trennen
        if oldInPort != 0 {
            for src in oldSources {
                MIDIPortDisconnectSource(oldInPort, src)
            }
            MIDIPortDispose(oldInPort)
        }

        let disposeOutputAndClient = {
            if oldOutPort != 0 {
                MIDIPortDispose(oldOutPort)
            }
            if oldClient != 0 {
                MIDIClientDispose(oldClient)
            }
            completion()
        }

        if restored {
            let waitNs = hadBle ? Self.localControlRestoreWaitBleNs : Self.localControlRestoreWaitUsbNs
            midiQueue.asyncAfter(deadline: .now() + .nanoseconds(Int(waitNs))) {
                disposeOutputAndClient()
            }
        } else {
            disposeOutputAndClient()
        }
    }

    private func handleAppDidEnterBackground() {
        #if canImport(UIKit)
        // WKWebView friert beim Hintergrundwechsel innerhalb von ms ein – Local Control On (CC 122 = 127)
        // nativ über MIDISendEventList senden und den BLE-Flush mit einem kurzen BackgroundTask (≤ 400 ms) absichern.
        var taskId: UIBackgroundTaskIdentifier = .invalid
        let endTask: () -> Void = {
            DispatchQueue.main.async {
                if taskId != .invalid {
                    let id = taskId
                    taskId = .invalid
                    UIApplication.shared.endBackgroundTask(id)
                }
            }
        }
        let beginTask: () -> Void = {
            taskId = UIApplication.shared.beginBackgroundTask(withName: "LauscherMidiLocalControlRestore") {
                endTask()
            }
        }
        if Thread.isMainThread {
            beginTask()
        } else {
            DispatchQueue.main.sync(execute: beginTask)
        }

        midiQueue.async { [weak self] in
            guard let self = self else {
                endTask()
                return
            }
            guard self.started, self.didSendLocalControlOff, self.outputPort != 0 else {
                endTask()
                return
            }
            let hadBle = self.devices.contains { $0.type == "bluetooth" && $0.hasOutput }
            let restoreWords = LauscherMidiCodec.localControlRestoreUMPWords()
            let sent = self.sendUMPWordsLocked(restoreWords, targetDeviceId: "all")
            self.didSendLocalControlOff = false
            guard sent > 0 else {
                endTask()
                return
            }
            let flushMs = hadBle ? Self.backgroundRestoreFlushBleMs : Self.backgroundRestoreFlushUsbMs
            self.midiQueue.asyncAfter(deadline: .now() + .milliseconds(flushMs)) {
                endTask()
            }
        }
        #endif
    }

    private func handleAppWillTerminate() {
        teardownCoreMidiSync(restoreLocalControl: true, waitAfterRestore: false)
    }

    private func teardownCoreMidiSync(restoreLocalControl: Bool, waitAfterRestore: Bool) {
        let work = {
            self.pendingRefreshWorkItem?.cancel()
            self.pendingRefreshWorkItem = nil
            self.started = false
            if restoreLocalControl && self.didSendLocalControlOff && self.outputPort != 0 {
                let restoreWords = LauscherMidiCodec.localControlRestoreUMPWords()
                _ = self.sendUMPWordsLocked(restoreWords, targetDeviceId: "all")
                self.didSendLocalControlOff = false
                if waitAfterRestore {
                    Thread.sleep(forTimeInterval: 0.04)
                }
            }
            if self.inputPort != 0 {
                for src in self.connectedSources {
                    MIDIPortDisconnectSource(self.inputPort, src)
                }
                MIDIPortDispose(self.inputPort)
                self.inputPort = 0
            }
            if self.outputPort != 0 {
                MIDIPortDispose(self.outputPort)
                self.outputPort = 0
            }
            if self.midiClient != 0 {
                MIDIClientDispose(self.midiClient)
                self.midiClient = 0
            }
            self.connectedSources.removeAll()
            self.devices.removeAll()
            self.sourceMetaByRef.removeAll()
            self.lastEmittedSignature = ""
        }
        if DispatchQueue.getSpecific(key: Self.midiQueueKey) != nil {
            work()
        } else {
            midiQueue.sync(execute: work)
        }
    }

    // ---------- Geräte-Erkennung (USB, Bluetooth LE, Virtuelle Ports) ----------

    private func discoverDevices() -> [DeviceEntry] {
        var deviceBuckets: [MIDIDeviceRef: [MIDIEntityRef: (sources: [MIDIEndpointRef], destinations: [MIDIEndpointRef])]] = [:]
        var virtualSources: [MIDIEndpointRef] = []
        var virtualDestinations: [MIDIEndpointRef] = []

        // 1) Alle Online-Quellen (Gerät -> App) erfassen
        let sourceCount = MIDIGetNumberOfSources()
        for idx in 0..<sourceCount {
            let src = MIDIGetSource(idx)
            guard src != 0, isEndpointVisibleOnline(src) else { continue }
            var entity: MIDIEntityRef = 0
            var device: MIDIDeviceRef = 0
            if MIDIEndpointGetEntity(src, &entity) == noErr, entity != 0,
               MIDIEntityGetDevice(entity, &device) == noErr, device != 0 {
                if isObjectOfflineOrPrivate(entity) || isObjectOfflineOrPrivate(device) {
                    continue
                }
                var entityMap = deviceBuckets[device] ?? [:]
                var pair = entityMap[entity] ?? (sources: [], destinations: [])
                pair.sources.append(src)
                entityMap[entity] = pair
                deviceBuckets[device] = entityMap
            } else {
                virtualSources.append(src)
            }
        }

        // 2) Alle Online-Ziele (App -> Gerät, für Local Control CC 122) erfassen
        let destCount = MIDIGetNumberOfDestinations()
        for idx in 0..<destCount {
            let dest = MIDIGetDestination(idx)
            guard dest != 0, isEndpointVisibleOnline(dest) else { continue }
            var entity: MIDIEntityRef = 0
            var device: MIDIDeviceRef = 0
            if MIDIEndpointGetEntity(dest, &entity) == noErr, entity != 0,
               MIDIEntityGetDevice(entity, &device) == noErr, device != 0 {
                if isObjectOfflineOrPrivate(entity) || isObjectOfflineOrPrivate(device) {
                    continue
                }
                var entityMap = deviceBuckets[device] ?? [:]
                var pair = entityMap[entity] ?? (sources: [], destinations: [])
                pair.destinations.append(dest)
                entityMap[entity] = pair
                deviceBuckets[device] = entityMap
            } else {
                virtualDestinations.append(dest)
            }
        }

        var result: [DeviceEntry] = []

        // 3) Hardware-/Treiber-Geräte gruppieren:
        //    - Bei 1 Entity mit Quellen (Standard-Keyboard/E-Piano/BLE-Piano): ganzes Gerät als 1 Eintrag,
        //      damit auch Split-Entity-Keyboards (Input auf Entity 0, Output auf Entity 1) Local Control bekommen.
        //    - Bei Multi-Port-Interfaces (> 1 Entity mit Quellen): je Entity ein Eintrag mit eigenem Namen.
        for (deviceRef, entityMap) in deviceBuckets {
            let inputEntities = entityMap.filter { !$0.value.sources.isEmpty }
            guard !inputEntities.isEmpty else { continue }

            if inputEntities.count == 1, let (onlyEntity, pair) = inputEntities.first {
                let allDestinations = entityMap.values.flatMap { $0.destinations }
                let firstSrc = pair.sources[0]
                let id = stableIdentifier(primary: deviceRef, fallback: firstSrc, prefix: "dev")
                let name = resolveDisplayName(endpoint: firstSrc, entity: onlyEntity, device: deviceRef, fallbackId: id)
                let manufacturer = resolveManufacturer(endpoint: firstSrc, entity: onlyEntity, device: deviceRef)
                let type = resolveTransportType(endpoint: firstSrc, entity: onlyEntity, device: deviceRef)
                result.append(DeviceEntry(
                    id: id,
                    name: name,
                    manufacturer: manufacturer,
                    type: type,
                    sources: pair.sources,
                    destinations: allDestinations
                ))
            } else {
                for (entityRef, pair) in inputEntities {
                    let firstSrc = pair.sources[0]
                    let id = stableIdentifier(primary: entityRef, fallback: firstSrc, prefix: "ent")
                    let name = resolveDisplayName(
                        endpoint: firstSrc,
                        entity: entityRef,
                        device: deviceRef,
                        fallbackId: id,
                        preferEntityName: true
                    )
                    let manufacturer = resolveManufacturer(endpoint: firstSrc, entity: entityRef, device: deviceRef)
                    let type = resolveTransportType(endpoint: firstSrc, entity: entityRef, device: deviceRef)
                    result.append(DeviceEntry(
                        id: id,
                        name: name,
                        manufacturer: manufacturer,
                        type: type,
                        sources: pair.sources,
                        destinations: pair.destinations
                    ))
                }
            }
        }

        // 4) Virtuelle Quellen (z. B. IAC-Treiber, DAW-Ports, andere Musik-Apps) erfassen
        //    und gleichnamige virtuelle Ziele anhängen
        var virtualDestsByName: [String: [MIDIEndpointRef]] = [:]
        for dest in virtualDestinations {
            let key = resolveDisplayName(endpoint: dest, entity: 0, device: 0, fallbackId: "").lowercased()
            if !key.isEmpty {
                virtualDestsByName[key, default: []].append(dest)
            }
        }

        for src in virtualSources {
            let id = stableIdentifier(primary: src, fallback: src, prefix: "ep")
            let name = resolveDisplayName(endpoint: src, entity: 0, device: 0, fallbackId: id)
            let manufacturer = resolveManufacturer(endpoint: src, entity: 0, device: 0)
            let type = resolveTransportType(endpoint: src, entity: 0, device: 0)
            let matchedDests = virtualDestsByName[name.lowercased()] ?? []
            result.append(DeviceEntry(
                id: id,
                name: name,
                manufacturer: manufacturer,
                type: type,
                sources: [src],
                destinations: matchedDests
            ))
        }

        // Stabil sortieren (Name, dann ID), damit Geräteliste und Dropdown ruhig bleiben
        result.sort { lhs, rhs in
            let cmp = lhs.name.localizedCaseInsensitiveCompare(rhs.name)
            if cmp != .orderedSame { return cmp == .orderedAscending }
            return lhs.id < rhs.id
        }
        return result
    }

    private func isEndpointVisibleOnline(_ endpoint: MIDIEndpointRef) -> Bool {
        return !isObjectOfflineOrPrivate(endpoint)
    }

    private func isObjectOfflineOrPrivate(_ obj: MIDIObjectRef) -> Bool {
        guard obj != 0 else { return false }
        if getIntProperty(obj, kMIDIPropertyOffline) == 1 {
            return true
        }
        if getIntProperty(obj, kMIDIPropertyPrivate) == 1 {
            return true
        }
        return false
    }

    private func stableIdentifier(primary: MIDIObjectRef, fallback: MIDIObjectRef, prefix: String) -> String {
        if let uid = getIntProperty(primary, kMIDIPropertyUniqueID), uid != 0 {
            return "\(prefix):\(uid)"
        }
        if let uid = getIntProperty(fallback, kMIDIPropertyUniqueID), uid != 0 {
            return "\(prefix):\(uid)"
        }
        return "\(prefix):\(primary != 0 ? primary : fallback)"
    }

    private func isGenericPortName(_ value: String) -> Bool {
        let lower = value.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        return lower.isEmpty || lower == "bluetooth" || lower == "midi" || lower == "port" || lower == "port 1"
    }

    private func resolveDisplayName(
        endpoint: MIDIEndpointRef,
        entity: MIDIEntityRef,
        device: MIDIDeviceRef,
        fallbackId: String,
        preferEntityName: Bool = false
    ) -> String {
        // Auf iOS/macOS liefert kMIDIPropertyName bei Bluetooth-MIDI oft nur „Bluetooth“.
        // Deshalb DisplayName, Device-Name und Model bevorzugen; bei Multi-Port-Interfaces Entity vor Device.
        let candidates: [String?]
        if preferEntityName {
            candidates = [
                getStringProperty(endpoint, kMIDIPropertyDisplayName),
                entity != 0 ? getStringProperty(entity, kMIDIPropertyDisplayName) : nil,
                entity != 0 ? getStringProperty(entity, kMIDIPropertyName) : nil,
                device != 0 ? getStringProperty(device, kMIDIPropertyDisplayName) : nil,
                device != 0 ? getStringProperty(device, kMIDIPropertyName) : nil,
                device != 0 ? getStringProperty(device, kMIDIPropertyModel) : nil,
                getStringProperty(endpoint, kMIDIPropertyName)
            ]
        } else {
            candidates = [
                getStringProperty(endpoint, kMIDIPropertyDisplayName),
                device != 0 ? getStringProperty(device, kMIDIPropertyDisplayName) : nil,
                device != 0 ? getStringProperty(device, kMIDIPropertyName) : nil,
                device != 0 ? getStringProperty(device, kMIDIPropertyModel) : nil,
                entity != 0 ? getStringProperty(entity, kMIDIPropertyDisplayName) : nil,
                entity != 0 ? getStringProperty(entity, kMIDIPropertyName) : nil,
                getStringProperty(endpoint, kMIDIPropertyName)
            ]
        }

        for raw in candidates {
            if let text = raw?.trimmingCharacters(in: .whitespacesAndNewlines), !isGenericPortName(text) {
                return text
            }
        }
        for raw in candidates {
            if let text = raw?.trimmingCharacters(in: .whitespacesAndNewlines), !text.isEmpty {
                return text
            }
        }
        return fallbackId.isEmpty ? "MIDI" : "MIDI #\(fallbackId)"
    }

    private func resolveManufacturer(
        endpoint: MIDIEndpointRef,
        entity: MIDIEntityRef,
        device: MIDIDeviceRef
    ) -> String {
        let candidates: [String?] = [
            getStringProperty(endpoint, kMIDIPropertyManufacturer),
            entity != 0 ? getStringProperty(entity, kMIDIPropertyManufacturer) : nil,
            device != 0 ? getStringProperty(device, kMIDIPropertyManufacturer) : nil
        ]
        for raw in candidates {
            if let text = raw?.trimmingCharacters(in: .whitespacesAndNewlines), !text.isEmpty {
                return text
            }
        }
        return ""
    }

    private func resolveTransportType(
        endpoint: MIDIEndpointRef,
        entity: MIDIEntityRef,
        device: MIDIDeviceRef
    ) -> String {
        let owners = [
            getStringProperty(endpoint, kMIDIPropertyDriverOwner),
            entity != 0 ? getStringProperty(entity, kMIDIPropertyDriverOwner) : nil,
            device != 0 ? getStringProperty(device, kMIDIPropertyDriverOwner) : nil
        ].compactMap { $0?.lowercased() }

        for owner in owners {
            if owner.contains("bluetooth") {
                return "bluetooth"
            }
        }
        for owner in owners {
            if owner.contains("iac") || owner.contains("rtp") || owner.contains("network") {
                return "virtual"
            }
        }
        for owner in owners {
            if owner.contains("usb") {
                return "usb"
            }
        }
        let endpointName = (getStringProperty(endpoint, kMIDIPropertyDisplayName) ?? "").lowercased()
        if endpointName.contains("bluetooth") || endpointName.contains("ble") {
            return "bluetooth"
        }
        return device != 0 ? "usb" : "virtual"
    }

    private func getStringProperty(_ obj: MIDIObjectRef, _ property: CFString) -> String? {
        guard obj != 0 else { return nil }
        var unmanaged: Unmanaged<CFString>?
        let status = MIDIObjectGetStringProperty(obj, property, &unmanaged)
        guard status == noErr, let str = unmanaged?.takeRetainedValue() else {
            return nil
        }
        return str as String
    }

    private func getIntProperty(_ obj: MIDIObjectRef, _ property: CFString) -> Int32? {
        guard obj != 0 else { return nil }
        var value: Int32 = 0
        let status = MIDIObjectGetIntegerProperty(obj, property, &value)
        return status == noErr ? value : nil
    }

    // ---------- Bluetooth-LE-MIDI System-Dialog (CoreAudioKit) ----------

    private func hasBluetoothPickerSupport() -> Bool {
        #if canImport(UIKit) && canImport(CoreAudioKit)
        return true
        #else
        return false
        #endif
    }

    private func presentBluetoothPicker(_ call: CAPPluginCall) {
        #if canImport(UIKit) && canImport(CoreAudioKit)
        // Statische Berechtigungsprüfung löst KEINEN System-Prompt aus – erst CABTMIDICentralViewController fragt bei .notDetermined nach
        let auth = CBCentralManager.authorization
        if auth == .denied || auth == .restricted {
            call.reject("Bluetooth permission denied", "PERMISSION_DENIED")
            return
        }

        // Sicherstellen, dass CoreMIDI läuft, damit frisch gekoppelte BLE-Geräte sofort erkannt werden
        midiQueue.async { [weak self] in
            guard let self = self else { return }
            if !self.started {
                if self.setupCoreMidiLocked() == noErr {
                    self.started = true
                    _ = self.refreshDevicesLocked(emitIfChanged: false)
                }
            }

            DispatchQueue.main.async { [weak self] in
                guard let self = self else {
                    call.reject("Plugin unavailable", "UNAVAILABLE")
                    return
                }
                guard let presenter = self.topMostViewController() else {
                    call.reject("No active view controller available", "UNAVAILABLE")
                    return
                }
                if self.activeBluetoothNav != nil {
                    call.resolve([
                        "opened": true,
                        "scanning": true
                    ])
                    return
                }

                let btVC = CABTMIDICentralViewController()
                let nav = UINavigationController(rootViewController: btVC)
                btVC.navigationItem.rightBarButtonItem = UIBarButtonItem(
                    barButtonSystemItem: .done,
                    target: self,
                    action: #selector(self.handleBluetoothDoneTapped)
                )

                if UIDevice.current.userInterfaceIdiom == .pad || Self.isRunningOnMac {
                    nav.modalPresentationStyle = .formSheet
                    nav.preferredContentSize = CGSize(width: 480, height: 520)
                } else {
                    nav.modalPresentationStyle = .pageSheet
                }

                let proxy = BluetoothPickerDismissProxy { [weak self] in
                    self?.completeBluetoothPickerSession()
                }
                nav.presentationController?.delegate = proxy

                self.activeBluetoothNav = nav
                self.activeBluetoothDismissDelegate = proxy
                self.activeBluetoothCall = call
                self.notifyListeners("bleScanState", data: ["scanning": true])

                presenter.present(nav, animated: true, completion: nil)
            }
        }
        #else
        call.reject("Bluetooth MIDI dialog is not available on this platform", "UNSUPPORTED")
        #endif
    }

    private func dismissBluetoothPickerIfOpen() {
        #if canImport(UIKit) && canImport(CoreAudioKit)
        DispatchQueue.main.async { [weak self] in
            guard let self = self else { return }
            if let nav = self.activeBluetoothNav {
                nav.dismiss(animated: true) { [weak self] in
                    self?.completeBluetoothPickerSession()
                }
            }
        }
        #endif
    }

    #if canImport(UIKit) && canImport(CoreAudioKit)
    @objc private func handleBluetoothDoneTapped() {
        guard let nav = activeBluetoothNav else {
            completeBluetoothPickerSession()
            return
        }
        nav.dismiss(animated: true) { [weak self] in
            self?.completeBluetoothPickerSession()
        }
    }

    private func completeBluetoothPickerSession() {
        let pendingCall = activeBluetoothCall
        activeBluetoothCall = nil
        activeBluetoothNav = nil
        activeBluetoothDismissDelegate = nil

        notifyListeners("bleScanState", data: ["scanning": false])

        // Falls der Nutzer im System-Dialog Bluetooth verweigert hat, klar melden
        let auth = CBCentralManager.authorization
        if auth == .denied || auth == .restricted {
            pendingCall?.reject("Bluetooth permission denied", "PERMISSION_DENIED")
            return
        }

        // Nach dem Schließen Geräteliste sofort auffrischen (inkl. neu gekoppelter BLE-Geräte)
        midiQueue.async { [weak self] in
            guard let self = self else {
                pendingCall?.resolve(["opened": true, "scanning": false, "devices": []])
                return
            }
            let currentDevices = self.started
                ? self.refreshDevicesLocked(emitIfChanged: true)
                : self.discoverDevices()
            pendingCall?.resolve([
                "opened": true,
                "scanning": false,
                "devices": currentDevices.map { $0.toJSObject() }
            ])
        }
    }

    private func topMostViewController() -> UIViewController? {
        guard var current = self.bridge?.viewController else { return nil }
        while let presented = current.presentedViewController, !presented.isBeingDismissed {
            current = presented
        }
        return current
    }
    #endif
}

#if canImport(UIKit)
private final class BluetoothPickerDismissProxy: NSObject, UIAdaptivePresentationControllerDelegate {
    private let onDismiss: () -> Void

    init(onDismiss: @escaping () -> Void) {
        self.onDismiss = onDismiss
    }

    func presentationControllerDidDismiss(_ presentationController: UIPresentationController) {
        onDismiss()
    }
}

/// Eigener BridgeViewController zur Registrierung lokaler nativer Plugins (CoreMIDI, Rohmikrofon, Bildschirm anlassen).
/// Lebt direkt in MidiInputPlugin.swift (statt nur in SceneDelegate.swift), damit auch ältere
/// lokale iOS-Projekte ohne SceneDelegate.swift (vor Capacitor 8.5, ohne --fresh) sicher starten.
@objc(LauscherBridgeViewController)
open class LauscherBridgeViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        super.capacitorDidLoad()
        bridge?.registerPluginInstance(MidiInputPlugin())
        bridge?.registerPluginInstance(RawAudioTunerPlugin())
        bridge?.registerPluginInstance(ScreenWakePlugin())
        // Gleiche Farbe wie das Startbild, bis die Seite gezeichnet ist (Farbe von scripts/sync-ios.sh angelegt)
        if let background = UIColor(named: "LauscherBackground") {
            webView?.backgroundColor = background
            webView?.scrollView.backgroundColor = background
        }
        LauscherShortcuts.bridgeDidLoad()
    }
}
#endif
