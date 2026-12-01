import SwiftUI
import WebKit

@main
@MainActor
struct BigQuestApp: App {
    var body: some Scene {
        WindowGroup { BigQuestScreen() }
    }
}


private struct BrowserPane: UIViewRepresentable {
    let view: WKWebView

    func makeUIView(context: Context) -> WKWebView { view }
    func updateUIView(_ view: WKWebView, context: Context) {}
}

@MainActor
private struct BigQuestScreen: View {
    @StateObject private var bigQuest = BrowserPage(
        url: URL(string: "https://big-quest-test.github.io/")!, persistent: true
    )
    @StateObject private var toddle = BrowserPage(
        url: URL(string: "https://web.toddleapp.com/")!, persistent: false
    )
    @State private var showToddle = false
    @State private var showKey = false
    @State private var evaluationContext: String?
    @State private var error: String?
    @State private var startup: ClaudeKey.Diagnostics?

    var body: some View {
        NavigationStack {
            VStack(spacing: 0) {
                if let startup {
                    VStack(alignment: .leading, spacing: 4) {
                        Text(KeychainText.text("Schlüsselbund beim Start", "Keychain at startup")).font(.caption.bold())
                        KeychainDiagnosticsView(diagnostics: startup)
                    }
                    .padding(8)
                    .frame(maxWidth: .infinity, alignment: .leading)
                }
                BrowserPane(view: bigQuest.view)
            }
                .navigationTitle("Big Quest")
                .navigationBarTitleDisplayMode(.inline)
                .toolbar {
                    ToolbarItem(placement: .navigationBarLeading) {
                        Button(KeychainText.text("Claude-Schlüssel", "Claude key")) { showKey = true }
                    }
                }
        }
        .onAppear {
            if startup == nil { startup = ClaudeKey.startupDiagnostics() }
            bigQuest.toddleOpener = { await openToddle() }
        }
        .alert("Evaluation", isPresented: Binding(get: { error != nil }, set: { if !$0 { error = nil } })) { Button("OK") { error = nil } } message: { Text(error ?? "") }
        .sheet(isPresented: $showKey) { ClaudeKeyScreen() }
        .sheet(isPresented: $showToddle) {
            ToddleFieldScreen(page: toddle) { source in
                guard bigQuest.isEvaluationPage, showToddle, let context = evaluationContext else { throw NSError(domain:"BigQuest",code:1,userInfo:[NSLocalizedDescriptionKey:KeychainText.text("Kindzuordnung fehlt.", "The child assignment is missing.")]) }
                let result = try await bigQuest.view.callAsyncJavaScript("return window.bigQuestEvaluationForm?.source(context, transfer, source)", arguments:["context":context,"transfer":UUID().uuidString.lowercased(),"source":source], in:nil, contentWorld:.page) as? String
                guard result == "opened" || result == "saved" else { throw NSError(domain:"BigQuest",code:2,userInfo:[NSLocalizedDescriptionKey:KeychainText.text("Das Formular wurde gewechselt oder ist nicht mehr offen. Bitte in Big Quest erneut „Aus Toddle“ wählen.", "The form changed or is no longer open. Choose “From Toddle” in Big Quest again.")]) }
                showToddle = false
            }
        }
    }

    private func openToddle() async -> Bool {
        let value = try? await bigQuest.view.callAsyncJavaScript("return window.bigQuestEvaluationForm?.context()", arguments: [:], in: nil, contentWorld: .page)
        guard bigQuest.isEvaluationPage, !showToddle, let context = value as? String else { return false }
        evaluationContext = context
        showToddle = true
        return true
    }
}


private struct KeychainDiagnosticsView: View {
    let diagnostics: ClaudeKey.Diagnostics

    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(KeychainText.text("Lesen: ", "Read: ") + KeychainText.status(diagnostics.readCode))
            Text("Access Group: " + diagnostics.groupDescription())
        }
        .font(.caption.monospaced())
        .textSelection(.enabled)
    }
}

private struct ClaudeKeyScreen: View {
    @Environment(\.dismiss) private var dismiss
    @State private var key = ""
    @State private var error: String?
    @State private var result: ClaudeKey.SaveResult?

    var body: some View {
        NavigationStack {
            Form {
                SecureField(KeychainText.text("Anthropic-API-Schlüssel", "Anthropic API key"), text: $key)
                    .textInputAutocapitalization(.never)
                    .autocorrectionDisabled()
                Text(KeychainText.text("Der Schlüssel wird nur auf diesem iPad im Schlüsselbund gespeichert.", "The key is stored only in this iPad’s keychain."))
                if let error { Text(error).foregroundStyle(.red) }
                if let result {
                    Text(KeychainText.text("Speichern: ", "Save: ") + KeychainText.status(result.saveCode))
                        .font(.caption.monospaced())
                    KeychainDiagnosticsView(diagnostics: result.diagnostics)
                    Text(result.verified
                         ? KeychainText.text("Gespeichert und durch Zurücklesen bestätigt.", "Saved and verified by reading back.")
                         : KeychainText.text("Speichern nicht bestätigt. Bitte die Codes prüfen.", "Save was not verified. Check the codes."))
                        .foregroundStyle(result.verified ? .green : .red)
                }
                Button(KeychainText.text("Im Schlüsselbund speichern", "Save to keychain")) {
                    error = nil
                    result = nil
                    defer { key = "" }
                    do {
                        result = try ClaudeKey.save(key.trimmingCharacters(in: .whitespacesAndNewlines))
                    } catch {
                        self.error = error.localizedDescription
                    }
                }
                .disabled(key.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty)
            }
            .navigationTitle(KeychainText.text("Claude-Zugriff", "Claude access"))
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button(KeychainText.text("Fertig", "Done")) { dismiss() }
                }
            }
        }
    }
}

@MainActor
private struct ToddleFieldScreen: View {
    @Environment(\.dismiss) private var dismiss
    let page: BrowserPage
    let onCapture: (String) async throws -> Void
    @State private var error: String?
    @State private var reading = false

    var body: some View {
        NavigationStack {
            VStack(spacing: 0) {
                BrowserPane(view: page.view).frame(maxHeight: .infinity)
                VStack(alignment: .leading, spacing: 12) {
                    Text(KeychainText.text("Öffne die Evaluation in Toddle. Die erfassten Inhalte werden im Formular angezeigt.", "Open the evaluation in Toddle. The captured content appears in the form."))
                    Button(reading ? KeychainText.text("Wird gelesen …", "Reading …") : KeychainText.text("Evaluation ins Formular übernehmen", "Bring the evaluation into the form")) {
                        Task {
                            reading = true
                            error = nil
                            defer { reading = false }
                            do {
                                let source = try await ToddleField.readSource(from: page.view)
                                try await onCapture(source)
                            }
                            catch { self.error = error.localizedDescription }
                        }
                    }.disabled(reading)
                    if let error { Text(error).foregroundStyle(.red) }
                }.padding()
            }
            .navigationTitle("Toddle")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button(KeychainText.text("Fertig", "Done")) { dismiss() } }
                ToolbarItem(placement: .navigationBarTrailing) { Button(KeychainText.text("Zurück", "Back")) { page.view.goBack() } }
            }

        }
    }
}
