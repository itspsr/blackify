Blackify 0.2.0 is a public beta for manual installation. This is a prerelease, with no browser store listing.

- **Chromium** — extract the Chromium ZIP. Open Extensions, enable developer mode and choose Load unpacked. Select the extracted folder.
- **Firefox desktop** — extract the Firefox ZIP. Select manifest.json under about:debugging → This Firefox → Load Temporary Add-on. Repeat after restart.
- **Safari on macOS** — extract the Safari source ZIP on a Mac with Xcode. Run `bash Build-Safari.command` in that folder to generate the project, select a signing team for both targets, build and run the Blackify app, then enable Blackify in Safari Settings → Extensions and allow access to sites. No signed installer or mobile build is included.

Refresh a regular web page and select a preset. Report compatibility issues with browser version and operating system. Checksums are included in SHA256SUMS.txt.
