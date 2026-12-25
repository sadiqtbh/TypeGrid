<div align="center">

<img src="https://typegrid.site/assets/images/typegrid-logo.webp" alt="TypeGrid icon" width="128" height="128" />

# TypeGrid

> [!IMPORTANT]
> **🌟 100% Open Source & Free** — the full source code is public in this repo under the [MIT license](LICENSE). If it helps you, [⭐ star this repo](https://github.com/sadiqtbh/TypeGrid/stargazers) — it really helps other people find it.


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

### 1. Keystroke autosave — never press Ctrl+S

Every keystroke is committed to local storage instantly, with the saved time shown in the centered Dynamic Island. Close the app, restart the PC, lose power — there is no save dialog and no lost work, because your note was already saved as you typed.

<div align="center">

<img src="https://typegrid.site/assets/images/thumbs/typegrid-app.webp" alt="Keystroke autosave" width="850" />

</div>

### 2. Multi-note tabs and side-by-side split view

Open several notes in tabs (`Ctrl+N`) and edit two notes side by side with split view (`Ctrl+\`) — write in one pane, reference or preview in the other, swap panes, pick notes per pane, and see per-pane word counts and status.

<div align="center">

<img src="https://raw.githubusercontent.com/sadiqtbh/TypeGrid/main/assets/screenshots-1.0.8/02-split-side-by-side.png" alt="Split view" width="850" />

</div>

### 3. Always-on-Top pin and compact sticky-note window

Pin TypeGrid above every other window with `Alt+P` while you copy from the browser or another app, and shrink it down to a compact floating mini-window (340×280) that works like a sticky note on your desktop until you unpin it.

### 4. Instant fuzzy search and a full notes library

Find any sentence across thousands of notes in milliseconds — search filters note titles and contents together as you type. The full-width All Notes grid keeps your library visible with no sidebar clutter, alongside Pinned notes, Categories and Trash, all from the upper navigation bar.

<div align="center">

<img src="https://raw.githubusercontent.com/sadiqtbh/TypeGrid/main/assets/screenshots-1.0.8/04-all-notes-grid.png" alt="All Notes grid" width="850" />

</div>

### 5. Dark mode and a clean formatting toolbar

Light and dark themes that are easy on the eyes day or night, with a simple formatting toolbar — bold, italic, task checklists and more — plus live word and character counts while you write.

<div align="center">

<img src="https://typegrid.site/assets/images/thumbs/03-ms-store-dark-mode.webp" alt="Dark mode" width="850" />

</div>

### 6. Export anywhere — PDF, DOCX, Markdown and TXT

Own your words with zero vendor lock-in: one click exports a note to formatted PDF, a Word document (.docx), clean Markdown or plain UTF-8 text. On Android, export through the system file picker, the Share sheet, or print to PDF.

### 7. Open files straight from Windows Explorer

TypeGrid registers as an "Open with" app for 65+ file types, so text and Markdown files open directly in the editor from Explorer — and the Open button in the navigation bar does the same from inside the app.

### 8. 100% offline and private by design

Notes stay strictly on your device in local storage. No accounts, no sign-up, no tracking, no ads, no telemetry and no cloud — TypeGrid works completely offline and even the developer has no access to your notes.

<div align="center">

<img src="https://typegrid.site/assets/images/thumbs/04-ms-store-library.webp" alt="Your library, local-only" width="850" />

</div>

### 9. Fast, light and on every platform

Cold launch in under a second, smooth on modest hardware, and the same quiet writing space everywhere: Windows 10 & 11 (installer, portable and Microsoft Store), Android (a tiny 3.2 MB APK), macOS (Apple Silicon and Intel), Linux, and the web/PWA at typegrid.site. 100% free, forever.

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
