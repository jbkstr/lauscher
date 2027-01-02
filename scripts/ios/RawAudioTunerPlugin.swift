import AVFoundation
import Capacitor
import os
import UIKit

/// Lauscher • Natives iOS-Rohmikrofon für das Stimmgerät (js/tuner.js), Gegenstück zu scripts/android/RawAudioTunerPlugin.java.
///
/// Der Messmodus der AVAudioSession schaltet die Klangbearbeitung des Systems so weit wie möglich ab. Die WebView kann ihn nicht
/// wählen, sie nimmt mit getUserMedia immer im Standardmodus auf. Die Signale bleiben im Arbeitsspeicher: Ein Ringpuffer hält
/// die letzten 170 ms, gespeichert oder gesendet wird nichts.
///
/// - start(): { sampleRate, bufferSize, bandpassApplied, … }, erst wenn wirklich Ton ankommt. Sonst NO_SIGNAL oder INIT_FAILED,
///   dann nimmt js/tuner.js den Weg über getUserMedia.
/// - readBuffer({ lastSeq }): die letzten 8192 Werte als PCM16, Base64
/// - stop()
@objc(RawAudioTunerPlugin)
public class RawAudioTunerPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "RawAudioTunerPlugin"
    public let jsName = "RawAudioTuner"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "start", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "readBuffer", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise)
    ]

    private enum CaptureError: Error {
        case noInput
    }

    private static let signalPollSec = 0.05
    private static let signalPolls = 24          // zusammen 1,2 s
    private static let maxRestarts = 4           // Kopfhörer ein- und ausstecken, ohne in eine Schleife zu geraten

    private let ring = LauscherMicRing()

    // Alles ab hier nur auf dieser Warteschlange lesen und ändern
    private let queue = DispatchQueue(label: "de.jbkstr.lauscher.tuner", qos: .userInitiated)
    private var engine: AVAudioEngine?
    private var observers: [NSObjectProtocol] = []
    private var generation = 0
    private var isCapturing = false
    private var restartsLeft = 0

    // MARK: - Aufrufe aus dem JavaScript

    @objc func start(_ call: CAPPluginCall) {
        Self.requestMicrophone { [weak self] granted in
            guard let self = self else { return }
            guard granted else {
                call.reject("Microphone permission denied", "PERMISSION_DENIED")
                return
            }
            self.queue.async { self.startCapture(call) }
        }
    }

    @objc func stop(_ call: CAPPluginCall) {
        queue.async {
            self.stopCapture()
            call.resolve()
        }
    }

    @objc func readBuffer(_ call: CAPPluginCall) {
        let frame = ring.read(after: call.getInt("lastSeq", -1))
        guard frame.isOpen else {
            call.resolve(["running": false])
            return
        }
        var result: [String: Any] = [
            "running": true,
            "unchanged": frame.pcm16 == nil,
            "seq": frame.seq,
            "sampleRate": frame.sampleRate
        ]
        if let pcm16 = frame.pcm16 {
            result["source"] = "measurement"
            result["bandpassApplied"] = true
            result["pcm16Base64"] = pcm16.base64EncodedString()
        }
        call.resolve(result)
    }

    // MARK: - Aufnahme

    private static func requestMicrophone(_ completion: @escaping (Bool) -> Void) {
        if #available(iOS 17.0, *) {
            AVAudioApplication.requestRecordPermission(completionHandler: completion)
        } else {
            AVAudioSession.sharedInstance().requestRecordPermission(completion)
        }
    }

    private func startCapture(_ call: CAPPluginCall) {
        stopCapture()
        isCapturing = true
        restartsLeft = Self.maxRestarts
        do {
            try activateSession()
            try startEngine()
        } catch {
            stopCapture()
            call.reject("Could not start the microphone: \(error)", "INIT_FAILED")
            return
        }
        observeSystem()
        resolveWhenSignalArrives(call, generation: generation, pollsLeft: Self.signalPolls)
    }

    private func activateSession() throws {
        let session = AVAudioSession.sharedInstance()
        // mixWithOthers: Der Klang der WebView hat eine eigene Sitzung und soll weder stoppen noch gestoppt werden (Referenzton).
        // Bluetooth nur als Ausgang: Das Mikrofon von Bluetooth-Kopfhörern überträgt bloß Sprachqualität.
        try session.setCategory(.playAndRecord, mode: .measurement, options: [.mixWithOthers, .defaultToSpeaker, .allowBluetoothA2DP])
        try? session.setPreferredIOBufferDuration(0.01)
        try session.setActive(true)
        guard session.isInputAvailable else { throw CaptureError.noInput }
    }

    private func startEngine() throws {
        let engine = AVAudioEngine()
        let input = engine.inputNode
        let format = input.outputFormat(forBus: 0)
        guard format.sampleRate > 0, format.channelCount > 0 else { throw CaptureError.noInput }

        ring.open(sampleRate: format.sampleRate)
        // Statt installTap, das mindestens 100 ms am Stück liefert: Der Zeiger soll flüssig laufen
        let sink = AVAudioSinkNode { [ring] _, frameCount, audioBufferList in
            let buffers = UnsafeMutableAudioBufferListPointer(UnsafeMutablePointer(mutating: audioBufferList))
            if let samples = buffers.first?.mData?.assumingMemoryBound(to: Float.self) {
                ring.write(samples, count: Int(frameCount))
            }
            return noErr
        }
        engine.attach(sink)
        engine.connect(input, to: sink, format: format)
        engine.prepare()
        self.engine = engine
        try engine.start()
    }

    /// iOS meldet manchmal Erfolg und liefert trotzdem nichts oder nur Nullen. Ein echtes Mikrofon rauscht immer ein wenig.
    private func resolveWhenSignalArrives(_ call: CAPPluginCall, generation startGeneration: Int, pollsLeft: Int) {
        guard startGeneration == generation else {
            call.reject("Stopped while starting", "CANCELLED")
            return
        }
        if ring.hasSignal {
            call.resolve([
                "sampleRate": ring.sampleRate,
                "source": "measurement",
                "bufferSize": LauscherMicRing.capacity,
                "bandpassApplied": true,
                "bluetoothMic": false,
                "deviceName": AVAudioSession.sharedInstance().currentRoute.inputs.first?.portName ?? ""
            ])
            return
        }
        guard pollsLeft > 0 else {
            stopCapture()
            call.reject("The microphone delivers no signal", "NO_SIGNAL")
            return
        }
        queue.asyncAfter(deadline: .now() + Self.signalPollSec) { [weak self] in
            guard let self = self else {
                call.reject("Stopped while starting", "CANCELLED")
                return
            }
            self.resolveWhenSignalArrives(call, generation: startGeneration, pollsLeft: pollsLeft - 1)
        }
    }

    private func stopCapture() {
        generation += 1
        ring.close()
        observers.forEach(NotificationCenter.default.removeObserver)
        observers = []
        engine?.stop()
        engine = nil
        guard isCapturing else { return }
        isCapturing = false
        // Zurück zum Stand aus AppDelegate.swift (LAUSCHER_AUDIO_SESSION)
        let session = AVAudioSession.sharedInstance()
        try? session.setActive(false, options: .notifyOthersOnDeactivation)
        try? session.setCategory(.playback, mode: .default)
    }

    // MARK: - System

    private func observeSystem() {
        // Anruf, Siri oder Hintergrund: beenden. js/tuner.js liest dann running = false und zeigt „pausiert“
        observe(AVAudioSession.interruptionNotification) { plugin, note in
            let type = (note.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt).flatMap(AVAudioSession.InterruptionType.init)
            if type == .began { plugin.stopCapture() }
        }
        observe(AVAudioSession.mediaServicesWereResetNotification) { plugin, _ in plugin.stopCapture() }
        observe(UIApplication.didEnterBackgroundNotification) { plugin, _ in plugin.stopCapture() }
        // Kopfhörer oder Audio-Interface ein- oder ausgesteckt: Die Engine steht, oft mit neuer Abtastrate
        observe(.AVAudioEngineConfigurationChange) { plugin, note in plugin.restartEngine(after: note.object as AnyObject?) }
    }

    private func observe(_ name: Notification.Name, _ handler: @escaping (RawAudioTunerPlugin, Notification) -> Void) {
        let observedGeneration = generation
        observers.append(NotificationCenter.default.addObserver(forName: name, object: nil, queue: nil) { [weak self] note in
            self?.queue.async {
                guard let self = self, self.generation == observedGeneration else { return }
                handler(self, note)
            }
        })
    }

    private func restartEngine(after changedEngine: AnyObject?) {
        guard let engine = engine, changedEngine === engine else { return }
        engine.stop()
        self.engine = nil
        restartsLeft -= 1
        guard restartsLeft >= 0, (try? startEngine()) != nil else {
            stopCapture()
            return
        }
    }
}

/// Die letzten 8192 Werte des Mikrofons, schon gefiltert (Butterworth 4. Ordnung, 25 Hz bis 4,2 kHz, wie in
/// RawAudioTunerPlugin.java und js/tuner-dsp.js). Geschrieben wird im Echtzeit-Thread, deshalb ohne Speicheranforderung.
final class LauscherMicRing {
    static let capacity = 8192
    private static let minSamples = 1024

    struct Frame {
        let isOpen: Bool
        let seq: Int
        let sampleRate: Double
        let pcm16: Data?
    }

    struct Biquad {
        private let b0, b1, b2, a1, a2: Double
        private var x1 = 0.0, x2 = 0.0, y1 = 0.0, y2 = 0.0

        init(highpass: Bool, frequency: Double, q: Double, sampleRate: Double) {
            let w0 = 2 * Double.pi * max(5, min(sampleRate * 0.45, frequency)) / sampleRate
            let cosW = cos(w0)
            let alpha = sin(w0) / (2 * q)
            let a0 = 1 + alpha
            let edge = highpass ? 1 + cosW : 1 - cosW
            b0 = edge / 2 / a0
            b1 = (highpass ? -edge : edge) / a0
            b2 = edge / 2 / a0
            a1 = -2 * cosW / a0
            a2 = (1 - alpha) / a0
        }

        mutating func process(_ x0: Double) -> Double {
            let y0 = b0 * x0 + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2
            x2 = x1
            x1 = x0
            y2 = y1
            y1 = y0
            return y0
        }
    }

    private let lock: UnsafeMutablePointer<os_unfair_lock>
    private let samples: UnsafeMutablePointer<Int16>
    private var writePos = 0
    private var total = 0
    private var rate = 48000.0
    private var isOpen = false
    private var sawSignal = false
    private var hp1 = Biquad(highpass: true, frequency: 25, q: 0.5411961, sampleRate: 48000)
    private var hp2 = Biquad(highpass: true, frequency: 25, q: 1.3065630, sampleRate: 48000)
    private var lp1 = Biquad(highpass: false, frequency: 4200, q: 0.5411961, sampleRate: 48000)
    private var lp2 = Biquad(highpass: false, frequency: 4200, q: 1.3065630, sampleRate: 48000)

    init() {
        lock = .allocate(capacity: 1)
        lock.initialize(to: os_unfair_lock())
        samples = .allocate(capacity: Self.capacity)
        samples.initialize(repeating: 0, count: Self.capacity)
    }

    deinit {
        lock.deinitialize(count: 1)
        lock.deallocate()
        samples.deallocate()
    }

    private func locked<T>(_ body: () -> T) -> T {
        os_unfair_lock_lock(lock)
        defer { os_unfair_lock_unlock(lock) }
        return body()
    }

    var hasSignal: Bool { locked { isOpen && sawSignal && total >= Self.minSamples } }
    var sampleRate: Double { locked { rate } }

    func open(sampleRate: Double) {
        locked {
            rate = sampleRate
            samples.update(repeating: 0, count: Self.capacity)
            writePos = 0
            total = 0
            sawSignal = false
            hp1 = Biquad(highpass: true, frequency: 25, q: 0.5411961, sampleRate: sampleRate)
            hp2 = Biquad(highpass: true, frequency: 25, q: 1.3065630, sampleRate: sampleRate)
            lp1 = Biquad(highpass: false, frequency: 4200, q: 0.5411961, sampleRate: sampleRate)
            lp2 = Biquad(highpass: false, frequency: 4200, q: 1.3065630, sampleRate: sampleRate)
            isOpen = true
        }
    }

    func close() {
        locked { isOpen = false }
    }

    func write(_ input: UnsafePointer<Float>, count: Int) {
        locked {
            guard isOpen else { return }
            for i in 0..<count {
                let raw = input[i]
                if raw != 0 { sawSignal = true }
                let value = lp2.process(lp1.process(hp2.process(hp1.process(raw.isFinite ? Double(raw) : 0))))
                samples[writePos] = Int16((max(-1, min(1, value)) * 32767).rounded())
                writePos = writePos + 1 == Self.capacity ? 0 : writePos + 1
            }
            total += count
        }
    }

    /// Ältester Wert zuerst. pcm16 ist nil, solange seit lastSeq nichts Neues da ist.
    func read(after lastSeq: Int) -> Frame {
        locked {
            guard isOpen, total >= Self.minSamples, total != lastSeq else {
                return Frame(isOpen: isOpen, seq: total, sampleRate: rate, pcm16: nil)
            }
            let size = MemoryLayout<Int16>.size // alle Apple-Geräte sind Little Endian, wie js/tuner.js es erwartet
            var data = Data(capacity: Self.capacity * size)
            data.append(UnsafeBufferPointer(start: samples + writePos, count: Self.capacity - writePos))
            data.append(UnsafeBufferPointer(start: samples, count: writePos))
            return Frame(isOpen: true, seq: total, sampleRate: rate, pcm16: data)
        }
    }
}
