# HideShorts

A Safari extension for macOS that removes Shorts from YouTube.

## Install

1. Download `HideShorts.zip` from the latest release.
2. Safari → Settings → Developer → Add Temporary Extension… and select the zip.
3. Enable **HideShorts** under Extensions and allow it on youtube.com.

Safari removes temporary extensions after 24 hours or when you quit.

## Build the app

The Mac App Store app lives in `app/` and bundles the files in `extension/`.

- Run it locally: open `app/HideShorts.xcodeproj` and press Run.
- Upload to App Store Connect: raise `CURRENT_PROJECT_VERSION` (and `MARKETING_VERSION` to match the manifest) in the project, then run `app/upload.sh`.

## Release

Raise `version` in `extension/manifest.json` and push to `main`.
