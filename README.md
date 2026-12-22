<div align="center">

<img src="https://typegrid.site/assets/images/typegrid-logo.webp" alt="TypeGrid icon" width="128" height="128" />

# TypeGrid

**Offline notes that autosave every keystroke.**

Losing notes to save dialogs and cloud accounts? TypeGrid is free, local-only, and needs no account.

[![GitHub stars](https://img.shields.io/github/stars/sadiqtbh/TypeGrid?style=for-the-badge)](https://github.com/sadiqtbh/TypeGrid/stargazers) ![Version](https://img.shields.io/badge/Version-1.0.9-059669?style=for-the-badge) ![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20Android%20%7C%20Web-0078D6?style=for-the-badge) [![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE) ![Price](https://img.shields.io/badge/Price-Free-brightgreen?style=for-the-badge)

[Demo](#demo) · [Features](#features) · [Download](#download) · [Official links](#official-links)

</div>

## Demo

<div align="center">

<img src="https://typegrid.site/assets/images/01-ms-store-editor.webp" alt="TypeGrid editor" width="850" />

*The TypeGrid editor — notes autosave as you type.*

</div>

## Features

### 1. Keystroke autosave

Every keystroke is saved, with the saved time shown.

<div align="center">

<img src="https://typegrid.site/assets/images/thumbs/typegrid-app.webp" alt="Keystroke autosave" width="850" />

</div>

### 2. Split view

Write and preview side by side.

<div align="center">

<img src="https://typegrid.site/assets/images/thumbs/02-ms-store-split-view.webp" alt="Split view" width="850" />

</div>

### 3. Dark mode

Easy on the eyes, day or night.

<div align="center">

<img src="https://typegrid.site/assets/images/thumbs/03-ms-store-dark-mode.webp" alt="Dark mode" width="850" />

</div>

### 4. Your library, local-only

Notes stay on your device — no accounts, no tracking, works offline. Export PDF, DOCX, Markdown and TXT.

<div align="center">

<img src="https://typegrid.site/assets/images/thumbs/04-ms-store-library.webp" alt="Your library, local-only" width="850" />

</div>

## Download

| Platform | Get it |
|---|---|
| Web / PWA | [typegrid.site](https://typegrid.site) |
| Windows | [Microsoft Store](https://apps.microsoft.com/detail/9p2304400d54) |
| Android | [APK.com](https://typegrid.apk.com) · [APKPure](https://apkpure.com/typegrid/com.typegrid.notes) |

Windows and Android are version 1.0.9 in this source tree.

## Build from source

Windows (Electron, in `windows/`):

> **BUILD NOTE:** Electron and electron-builder versions are **unpinned** in this
> source tree — `windows/package.json` lists no dependencies and there is no
> lockfile, so the exact versions used for the 1.0.9 release could not be
> determined from the source. Install current versions locally (not saved)
> before running or packaging, and expect possible behaviour differences
> from the released build:
> ```sh
> cd windows
> npm install --no-save electron electron-builder
> ```

```sh
cd windows
npm start
```

Packaging uses electron-builder (`windows/electron-builder.yml`): `npx electron-builder --win`.

Android (Kotlin/Gradle, in `android/`):

```sh
cd android
./gradlew assembleDebug
```

Release builds need your own signing keystore — none is included in this repository.

Web/PWA: open `app-web/index.html` — a single self-contained offline file.

## Official links

- Official website: https://typegrid.site
- Press kit: https://typegrid.site/presskit.html
- App page: https://sadiqtbh.dev/apps/typegrid
- Microsoft Store: https://apps.microsoft.com/detail/9p2304400d54
- APK.com (Android): https://typegrid.apk.com
- APKPure (Android): https://apkpure.com/typegrid/com.typegrid.notes

## Privacy

No account. No subscription. Notes stay on your device.

## License

MIT — see [LICENSE](LICENSE).

Source: this repository. Issues and feedback welcome.

---

## 👨‍💻 Developer & Attribution

Developed by **Yeasin Arafat Sadiq**  
🌐 **Official Website**: [https://typegrid.site](https://typegrid.site)  
👨‍💻 **Developer Portfolio**: [https://www.sadiqtbh.dev](https://www.sadiqtbh.dev)  
🐙 **GitHub Profile**: [@sadiqtbh](https://github.com/sadiqtbh)
