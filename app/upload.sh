#!/bin/sh
# Archives HideShorts and uploads it to App Store Connect.
set -e
cd "$(dirname "$0")"
out=$(mktemp -d)
xcodebuild -project HideShorts.xcodeproj -scheme HideShorts -destination 'generic/platform=macOS' -archivePath "$out/HideShorts.xcarchive" -allowProvisioningUpdates archive
xcodebuild -exportArchive -archivePath "$out/HideShorts.xcarchive" -exportOptionsPlist ExportOptions.plist -exportPath "$out/export" -allowProvisioningUpdates
