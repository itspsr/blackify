<p align="center"><img src="docs/night.jpg" width="100%" alt="A lavender crescent moon over an alpine lake"></p>

<h1 align="center"><img src="extension/icon.png" width="36" alt=""> Blackify</h1>
<p align="center">Dark mode for websites, down to a single tab.</p>
<p align="center"><strong>Public beta 0.2.0</strong> &nbsp; · &nbsp; Manifest V3 &nbsp; · &nbsp; MIT &nbsp; · &nbsp; No runtime dependencies</p>
<p align="center"><a href="https://itspsr.github.io/blackify/themes.html">Try the themes</a> &nbsp; · &nbsp; <a href="#installation">Install</a> &nbsp; · &nbsp; <a href="https://itspsr.github.io/blackify/help.html">Help</a> &nbsp; · &nbsp; <a href="#contribute">Contribute</a> &nbsp; · &nbsp; <a href="#support-blackify">Sponsor</a></p>

Blackify lets you use **pure AMOLED black** across the web, save a warmer palette for a favorite news site and try a different theme in one tab. Your preferences stay in your browser.

## Download the public beta

| Desktop browser | Download | Installation |
| --- | --- | --- |
| Chrome, Edge, Brave, Opera, Vivaldi | [Chromium ZIP](https://github.com/itspsr/blackify/releases/download/v0.2.0/blackify-chromium-0.2.0.zip) | Load unpacked |
| Firefox | [Firefox ZIP](https://github.com/itspsr/blackify/releases/download/v0.2.0/blackify-firefox-0.2.0.zip) | Temporary add-on |
| Safari on macOS | [Safari source ZIP](https://github.com/itspsr/blackify/releases/download/v0.2.0/blackify-safari-source-0.2.0.zip) | Generate and sign with Xcode |

[Installation guide](https://itspsr.github.io/blackify/install.html) · [Release notes](https://github.com/itspsr/blackify/releases/tag/v0.2.0) · [SHA-256 checksums](https://github.com/itspsr/blackify/releases/download/v0.2.0/SHA256SUMS.txt) · [GitHub Packages](https://github.com/users/itspsr/packages/npm/package/blackify)

These are manual installs. Chromium 141 passed [automated checks](https://github.com/itspsr/blackify/actions/runs/49621827947) for default colors, AMOLED, a website override and restoration. Other browser targets and manual popup interaction still need runtime testing. There is no mobile package or signed Safari installer.

## Choose your reading colors

[![Ten themes with their actual text, background and link colors](themes.svg)](https://itspsr.github.io/blackify/themes.html)

Start with a preset or customize **Page**, **Text** and **Links** separately. Enable **Only in system dark mode** to follow your device’s appearance.

<table><tr><td width="47%"><img src="docs/stars.jpg" alt="Observatory beneath the Milky Way"></td><td><strong>Dim bright images independently</strong><br><br>Reduce image brightness from 100% to 20% while keeping text clear. Videos and background images retain their own brightness.<br><br><a href="https://itspsr.github.io/blackify/themes.html#brightness">Try the image dimmer →</a></td></tr></table>

## Where settings apply

| Priority | Profile | Example |
| --- | --- | --- |
| 1 | This tab | Try Ocean for one article until you reload or leave the document. |
| 2 | This website | Keep Sepia for one hostname, including its subdomain. |
| 3 | All websites | Use Midnight wherever you have no override. |

Choose **Remove override** to inherit the next profile. To exclude a website, choose **This website** and turn off **Dark mode**.

## Installation

<table><tr><td align="center"><img width="44" height="44" src="https://raw.githubusercontent.com/alrra/browser-logos/main/src/chrome/chrome_256x256.png" alt="Chrome"><br>Chrome</td><td align="center"><img width="44" height="44" src="https://raw.githubusercontent.com/alrra/browser-logos/main/src/edge/edge_256x256.png" alt="Edge"><br>Edge</td><td align="center"><img width="44" height="44" src="https://raw.githubusercontent.com/alrra/browser-logos/main/src/brave/brave_256x256.png" alt="Brave"><br>Brave</td><td align="center"><img width="44" height="44" src="https://raw.githubusercontent.com/alrra/browser-logos/main/src/vivaldi/vivaldi_256x256.png" alt="Vivaldi"><br>Vivaldi</td><td align="center"><img width="44" height="44" src="https://raw.githubusercontent.com/alrra/browser-logos/main/src/opera/opera_256x256.png" alt="Opera"><br>Opera</td><td align="center"><img width="44" height="44" src="https://raw.githubusercontent.com/alrra/browser-logos/main/src/firefox/firefox_256x256.png" alt="Firefox"><br>Firefox</td><td align="center"><img width="44" height="44" src="https://raw.githubusercontent.com/alrra/browser-logos/main/src/safari/safari_256x256.png" alt="Safari"><br>Safari</td></tr></table>

[Browser logos](https://github.com/alrra/browser-logos) belong to their respective owners.

Extract the browser ZIP above before starting. If you downloaded the entire repository, use its **extension** folder for Chromium or Firefox.

### Chrome, Edge, Brave, Opera and Vivaldi

1. Open the browser’s Extensions manager. In Chrome enter `chrome://extensions`, in Edge enter `edge://extensions`, or use the Extensions menu in your browser.
2. Enable **Developer mode** and choose **Load unpacked**.
3. Select the extracted release folder that contains manifest.json. Keep it in place.
4. Pin Blackify from the extensions menu. Refresh an existing website or open [Example Domain](https://example.com).
5. Click the moon icon and choose **AMOLED**. Dark mode starts off so you can choose its scope first.

[Chrome developer guide](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world)

### Firefox desktop

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on** and select **manifest.json**.
3. Grant website access if prompted. Open a regular site, refresh and choose Blackify from Extensions.
4. Repeat after restarting Firefox. A permanent release needs Mozilla signing.

[Mozilla temporary installation guide](https://extensionworkshop.com/documentation/develop/temporary-installation-in-firefox/)

### Safari for macOS

Download the [Safari source](https://github.com/itspsr/blackify/releases/download/v0.2.0/blackify-safari-source-0.2.0.zip). On a Mac with Xcode installed, extract it, open Terminal in that folder and run `bash Build-Safari.command` to generate and open the project. Assign your signing team to both targets. Select the Blackify scheme, choose My Mac, then build and run. In Safari Settings → Extensions, enable Blackify and grant access. No signed installer, iPhone or iPad build is included.

## Privacy

[Read the permissions guide](https://itspsr.github.io/blackify/privacy.html)

Blackify makes no network requests and includes no analytics. The content script needs HTTP and HTTPS page access to apply styles automatically. The manifest also requests activeTab for user interaction and storage for preferences. Site overrides store hostnames locally. Tab overrides live in the document. No browsing log or page content is saved.

## Troubleshooting and removal

- **No change?** Refresh after installation, check site permissions, system mode and the active profile in the footer.
- **Unreadable page?** Turn off This website. Background images, charts, translucent overlays, embedded frames and shadow DOM may retain original colors or lose contrast. Protected browser pages, extension stores and built-in viewers may block extensions.
- **Updating?** Replace the extracted files, reload the extension from the manager and refresh open pages.
- **Removing?** Choose Remove in the extensions manager and refresh open pages.

[More troubleshooting tips](https://itspsr.github.io/blackify/help.html)

## Contribute

[Report a bug](https://github.com/itspsr/blackify/issues/new) · [View the website source](docs) · [Explore the extension](extension)

Run `node test.cjs` from the repository root using Node.js 18 or newer. Edit the scripts directly in [extension](extension). Reload after each change.

Before submitting a pull request, test two tabs on the same domain, a second domain, system switching, form focus, image brightness and restoration after disabling. Include browser version, OS and reproduction steps. Redact private information from screenshots.

Created by [Pratik Kumar](https://github.com/itspsr). Released under the [MIT License](LICENSE).

## Support Blackify

Blackify is free, open source, and built for everyone. If you enjoy using it, consider supporting its independent development. Every contribution helps keep Blackify free, private, and continuously improving.

Donations are completely voluntary. Every Blackify feature stays free for everyone — there are no premium locks or paid subscriptions.

[![GitHub Sponsors](https://img.shields.io/badge/Sponsor-EA4AAA?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/itspsr) [![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://www.buymeacoffee.com/Bharatboxcloud) [![Ko-fi](https://img.shields.io/badge/Ko--fi-FF5E5B?logo=kofi&logoColor=white)](https://ko-fi.com/bharatboxcloud)

[<img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" width="217" height="60">](https://www.buymeacoffee.com/Bharatboxcloud)

[<img src="https://raw.githubusercontent.com/itspsr/bharatbox/main/docs/ko-fi-button.svg" alt="Support on Ko-fi" width="217" height="60">](https://ko-fi.com/bharatboxcloud)

<details>
<summary>Show donation QR codes</summary>

[<img src="https://raw.githubusercontent.com/itspsr/bharatbox/main/docs/buy-me-a-coffee-qr.png" alt="Buy Me a Coffee donation QR code" width="210" height="210">](https://www.buymeacoffee.com/Bharatboxcloud)

[<img src="https://raw.githubusercontent.com/itspsr/bharatbox/main/docs/ko-fi-qr.png" alt="Ko-fi donation QR code" width="205" height="205">](https://ko-fi.com/bharatboxcloud)

<img src="docs/bitcoin.svg" width="184" alt="Bitcoin donation QR code">

Bitcoin mainnet address: `bc1qgragphxhay3882rktetftvtkwejewskmaxtj64`

</details>

Prefer a web page? Visit the [Blackify support page](https://itspsr.github.io/blackify/support.html).

Thank you to every sponsor and contributor who helps keep Blackify free, private, and continuously improving.
