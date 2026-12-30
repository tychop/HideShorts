import SwiftUI
import SafariServices

@main
struct HideShortsApp: App {
	var body: some Scene {
		Window("HideShorts", id: "main") {
			VStack(spacing: 16) {
				Text("HideShorts removes Shorts from YouTube in Safari.")
				Text("Turn it on in Safari's extension settings.")
				Button("Open Safari Extension Settings") {
					SFSafariApplication.showPreferencesForExtension(withIdentifier: "com.pandy.noshorts.Extension") { _ in }
				}
			}
			.padding(32)
			.frame(width: 420)
		}
		.windowResizability(.contentSize)
	}
}
