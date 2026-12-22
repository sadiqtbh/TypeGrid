# TypeGrid

**Losing notes to save dialogs and cloud accounts? Offline notes that autosave every keystroke — free, local-only, no account.**


[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) [![Price: free](https://img.shields.io/badge/price-free-brightgreen)]()

**Try it:** https://typegrid.site
**Download:** https://typegrid.site · Microsoft Store: https://apps.microsoft.com/detail/9p2304400d54 · Press kit: https://typegrid.site/presskit.html

## Features
- Keystroke autosave with saved time shown
- Local-only notes, no accounts, no tracking, works offline
- Export PDF, DOCX, Markdown, TXT
- Windows and Android (version 1.0.9 in this source tree)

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

Built by **Yeasin Arafat Sadiq**, software developer — https://sadiqtbh.dev · All apps: https://sadiqtbh.dev/apps
