import Foundation
import AppKit
import WebKit

// Actual WKWebView -> shared production handler -> ClaudeClient HTTP serialization.
// This native construction supplies the only transport: it records a synthetic request
// and returns synthetic data. It never creates a provider connection or reads Keychain.
@main struct EvaluationConsentNativeProof {
    @MainActor static func main() async throws {
        _ = NSApplication.shared
        let html = try String(contentsOfFile: CommandLine.arguments[1], encoding: .utf8)
        var observed: [[String: Any]] = []
        var keyReads = 0
        let transport: ClaudeClient.Transport = { request in
            precondition(request.url?.absoluteString == "https://api.anthropic.com/v1/messages")
            precondition(request.httpMethod == "POST")
            precondition(request.value(forHTTPHeaderField: "x-api-key") == "sk-ant-synthetic-never-network")
            let payload = try JSONSerialization.jsonObject(with: request.httpBody!) as! [String: Any]
            let source = ((payload["messages"] as! [[String: Any]])[0]["content"] as! String)
            for forbidden in ["Avery", "Stone", "Jamie", "Vale", "Birch", "Reed", "Casey", "North", "RAW SUBFRAME"] {
                precondition(!source.contains(forbidden), "Raw family/teacher text reached serialized body")
            }
            precondition(source.contains("[Name]") && source.hasSuffix("Checked locally."))
            observed.append(["url": request.url!.absoluteString, "source": source, "blockedTransport": true])
            let document: [String: Any] = ["title": "Synthetic diagram", "date": "2026-12-01", "goal": "", "instructions": "", "feedback": "",
                "criteria": [["criterion": "Explain the diagram", "rating": "C", "evidence": "Explain the diagram C", "standard": "SYN-1"]], "missing": []]
            let raw = String(data: try JSONSerialization.data(withJSONObject: document), encoding: .utf8)!
            let data = try JSONSerialization.data(withJSONObject: ["stop_reason": "end_turn", "content": [["type": "text", "text": raw]]])
            return (data, HTTPURLResponse(url: request.url!, statusCode: 200, httpVersion: nil, headerFields: nil)!)
        }
        for fragment in ["", "#eltern", "#eltern/steuerung", "#eltern/evaluations?kind=p_00000000000000000000000001"] {
            let url = URL(string: "https://big-quest-test.github.io/" + fragment)!
            let page = BrowserPage(url: url, persistent: false,
                readKey: { keyReads += 1; return "sk-ant-synthetic-never-network" }, transport: transport,
                loader: { view, address in view.loadHTMLString(html, baseURL: address) })
            let view = page.view
            view.frame = CGRect(x: 0, y: 0, width: 768, height: 1024)
            try await ready(view)
            let origin = (try await view.evaluateJavaScript("location.href + ' | ' + location.origin") as? String) ?? "unavailable"
            print("Synthetic WK location/origin: \(origin); active native scope: \(page.isEvaluationPage)")
            let before = observed.count
            let result = try await view.callAsyncJavaScript("return await window.runProof()", arguments: [:], in: nil, contentWorld: .page) as! [String: Any]
            precondition(observed.count == before + 1, "Exactly one explicit permission may create a serialized HTTP body")
            precondition(observed.last!["source"] as! String == result["checked"] as! String, "Only the exact last reviewed text may leave")
            print("PASS actual WK handler + candidate JS + blocked serialized HTTP: \(fragment.isEmpty ? "root" : fragment)")
        }
        for fragment in ["#fragment", "#eltern/other", "#eltern/evaluations?kind=foreign", "?next=1#eltern"] {
            let url = URL(string: "https://big-quest-test.github.io/" + fragment)!
            let page = BrowserPage(url: url, persistent: false, readKey: { preconditionFailure("No key read for a rejected URL") }, transport: transport,
                loader: { view, address in view.loadHTMLString(html, baseURL: address) })
            try await ready(page.view)
            let before = observed.count
            let denied = try await page.view.callAsyncJavaScript("return await window.runDenied()", arguments: [:], in: nil, contentWorld: .page) as? Bool
            precondition(denied == true && observed.count == before)
        }
        precondition(keyReads == 4 && observed.count == 4)
        let evidence: [String: Any] = ["synthetic": true, "transport": "fully blocking; no URLSession/provider egress", "httpBodies": observed, "keyReads": keyReads, "actualWKPages": 8]
        if CommandLine.arguments.count > 2 { try JSONSerialization.data(withJSONObject: evidence, options: [.prettyPrinted, .sortedKeys]).write(to: URL(fileURLWithPath: CommandLine.arguments[2])) }
        print("PASS native consent proof: four exact confirmed requests, no additional requests for missing/consumed/new/cancelled/stale/subframe calls; four unsafe URL cases blocked")
    }

    @MainActor private static func ready(_ view: WKWebView) async throws {
        for _ in 0..<100 {
            if (try? await view.evaluateJavaScript("typeof window.runProof === 'function'")) as? Bool == true { return }
            try await Task.sleep(nanoseconds: 50_000_000)
        }
        throw MVPError.message("Synthetic WK page did not become ready")
    }
}
