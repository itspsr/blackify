<p align="center"><img src="extension/icon.png" width="96" alt="Blackify crescent and star"></p>
<h1 align="center">Blackify · Dark mode for websites</h1>
<p align="center">AMOLED black, warmer reading colors and custom night themes for your browser.</p>
<p align="center"><strong>0.1.0 preview</strong> · Manifest V3 · MIT · No runtime dependencies</p>
<p align="center"><a href="https://github.com/itspsr/blackify/archive/refs/heads/main.zip">Download ZIP</a> · <a href="#installation">Installation</a> · <a href="#privacy">Privacy</a> · <a href="https://github.com/itspsr/blackify/issues">Report a problem</a></p>

[Website and interactive theme preview](https://itspsr.github.io/blackify/) · [Desktop release and checksums](https://github.com/itspsr/blackify/releases/tag/v0.1.0) · [GitHub Packages](https://github.com/users/itspsr/packages/npm/package/blackify)

**Quick downloads** — [Chromium ZIP](https://github.com/itspsr/blackify/releases/download/v0.1.0/blackify-chromium-0.1.0.zip) · [Firefox ZIP](https://github.com/itspsr/blackify/releases/download/v0.1.0/blackify-firefox-0.1.0.zip)

For these two release archives, extract the ZIP and use its root folder directly in the instructions below. The source ZIP has an extra extension folder.

## About

Blackify is an open-source dark mode extension for people who want different colors on different websites. Use pure black on an OLED screen, save Sepia for a news site and try Ocean in a single tab. Changes apply to ordinary web pages. Your browser toolbar keeps its own theme.

![Ten theme samples showing actual background, text and link colors](themes.svg)

## Browser compatibility

<table><tr><td align="center"><img width="44" height="44" src="https://raw.githubusercontent.com/alrra/browser-logos/main/src/chrome/chrome_256x256.png" alt="Chrome"><br>Chrome</td><td align="center"><img width="44" height="44" src="https://raw.githubusercontent.com/alrra/browser-logos/main/src/edge/edge_256x256.png" alt="Edge"><br>Edge</td><td align="center"><img width="44" height="44" src="https://raw.githubusercontent.com/alrra/browser-logos/main/src/brave/brave_256x256.png" alt="Brave"><br>Brave</td><td align="center"><img width="44" height="44" src="https://raw.githubusercontent.com/alrra/browser-logos/main/src/vivaldi/vivaldi_256x256.png" alt="Vivaldi"><br>Vivaldi</td><td align="center"><img width="44" height="44" src="https://raw.githubusercontent.com/alrra/browser-logos/main/src/opera/opera_256x256.png" alt="Opera"><br>Opera</td><td align="center"><img width="44" height="44" src="https://raw.githubusercontent.com/alrra/browser-logos/main/src/firefox/firefox_256x256.png" alt="Firefox"><br>Firefox</td></tr></table>

[Browser logos](https://github.com/alrra/browser-logos) belong to their respective owners.

These are development targets. Automated checks cover theme logic and resources. Browser installation and visual compatibility still need real-device testing.

| Browser | How to try it | Status |
| --- | --- | --- |
| Chrome, Chromium, Microsoft Edge | Load unpacked | Desktop preview |
| Brave, Vivaldi, Opera | Load unpacked where available | Expected Chromium compatibility |
| Firefox desktop | Temporary add-on | Unsigned preview |
| Safari on Mac, iPhone or iPad | Requires Apple app packaging and signing | No ready-to-install app |
| Android browsers, including Firefox | Distribution and API support vary | No tested mobile package |
| Other iOS browsers or browsers without WebExtensions | No install path provided | Unsupported |

## Installation

[Download the source ZIP](https://github.com/itspsr/blackify/archive/refs/heads/main.zip) and extract it to a permanent folder. Inside **blackify-main**, locate **extension**. It contains manifest.json. No npm, account or build step is required for desktop testing.

### Chrome, Edge, Brave, Opera and Vivaldi

1. Open the browser’s Extensions manager. In Chrome enter `chrome://extensions`, in Edge enter `edge://extensions`, or use the Extensions menu in your browser.
2. Enable **Developer mode** and choose **Load unpacked**.
3. Select the **extension** folder that contains manifest.json. Keep it in place.
4. Pin Blackify from the extensions menu. Refresh an existing website or open [Example Domain](https://example.com).
5. Click the moon icon and choose **AMOLED**. Dark mode starts off so you can choose its scope first.

[Chrome developer guide](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world)

### Firefox desktop

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on** and select **extension/manifest.json**.
3. Grant website access if prompted. Open a regular site, refresh and choose Blackify from Extensions.
4. Repeat after restarting Firefox. A permanent release needs Mozilla signing.

[Mozilla temporary installation guide](https://extensionworkshop.com/documentation/develop/temporary-installation-in-firefox/)

### Safari development

On a Mac with Xcode installed, follow [Apple’s conversion guide](https://developer.apple.com/documentation/safariservices/converting-a-web-extension-for-safari) using the extension folder. Review API warnings, configure signing and run the containing app before enabling the extension in Safari settings. This route is experimental.

## Make it yours

| Control | What changes |
| --- | --- |
| All websites | Default profile for sites without an override |
| This website | Saves a separate profile for the exact hostname, including its subdomain |
| This tab | Overrides the current document until reload or navigation |
| Page, Text, Links | Pick custom colors and check the sample before reading |
| Image brightness | Dim image elements from 100% down to 20% |
| Only in system dark mode | Apply the enabled profile when your device requests dark mode |

The most specific profile wins. **This tab** takes priority over **This website**, then **All websites**. Changing the scope selects which settings to edit. Choose **Remove override** to inherit again. Turning off a profile explicitly keeps that scope light or in its original theme.

## Privacy

Blackify makes no network requests and includes no analytics. The content script needs HTTP and HTTPS page access to apply styles automatically. The manifest also requests activeTab for user interaction and storage for preferences. Site overrides store hostnames locally. Tab overrides live in the document. No browsing log or page content is saved.

## Troubleshooting and removal

- **No change?** Refresh after installation, check site permissions, system mode and the active profile in the footer.
- **Unreadable page?** Turn off This website. Background images, charts, translucent overlays, embedded frames and shadow DOM may retain original colors or lose contrast. Protected browser pages, extension stores and built-in viewers may block extensions.
- **Updating?** Replace the extracted files, reload the extension from the manager and refresh open pages.
- **Removing?** Choose Remove in the extensions manager and refresh open pages.

## Contribute

Run `node test.cjs` from the repository root using Node.js 18 or newer. Edit the scripts directly in [extension](extension). Reload after each change.

Before submitting a pull request, test two tabs on the same domain, a second domain, system switching, form focus, image brightness and restoration after disabling. Include browser version, OS and reproduction steps. Redact private information from screenshots.

Created by [Pratik Kumar](https://github.com/itspsr). Released under the [MIT License](LICENSE).
