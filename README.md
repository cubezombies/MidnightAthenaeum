<p align="center">
  <img src="assets/logo.png" alt="Midnight Athenaeum" width="560">
</p>

<p align="center">
  An audiobook player for Windows that plays your own files and remembers where you left off.
</p>

<p align="center">
  <a href="https://github.com/cubezombies/MidnightAthenaeum/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/cubezombies/MidnightAthenaeum?label=release&color=7c5cff"></a>
  <a href="https://github.com/cubezombies/MidnightAthenaeum/releases"><img alt="Downloads" src="https://img.shields.io/github/downloads/cubezombies/MidnightAthenaeum/total?color=7c5cff"></a>
  <img alt="Windows" src="https://img.shields.io/badge/platform-Windows-0078d4">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/github/license/cubezombies/MidnightAthenaeum?color=555"></a>
</p>

<p align="center">
  <a href="https://github.com/cubezombies/MidnightAthenaeum/releases/latest"><b>Download for Windows</b></a>
  &nbsp;·&nbsp;
  <code>winget install cubezombies.MidnightAthenaeum</code>
</p>

![The library in the dark theme, with the Continue listening shelf above the full grid](assets/screenshots/library-dark.png)

Point Midnight Athenaeum at the folders where your audiobooks live and it builds a library from them: single `.m4b` files, folders of `.mp3` tracks, multi-disc sets, all of it. It reads the real chapters, keeps your place and speed for every book, and stays quick with a library of several thousand books. Everything runs on your PC. There are no accounts, no telemetry, and nothing goes online unless you ask it to.

| | |
|---|---|
| ![A book's page: Resume button, progress, bookmarks and the chapter list](assets/screenshots/book-view.png) | ![The library in the light theme](assets/screenshots/library-light.png) |

<sub>Screenshots use a made-up demo library (`scripts/seed-demo-library.cjs`), not real book covers.</sub>

## What it does

**Listening**
- Real chapter navigation, read straight from the file. Long chapter lists (some books have 200+) have a search box, and typing a number jumps to that chapter.
- Every book keeps its own position and playback speed. Coming back after a break rewinds a few seconds, more the longer you were away.
- Books split across many files play as one continuous timeline, with no gap between tracks.
- A seek bar that shows the book's loudness waveform, with ticks at each chapter.
- **Skip silence** speeds through long pauses without clipping a narrator's breath.
- **Volume normalization** (on by default) evens out books ripped at different levels.
- **Voice Boost**, an EQ that keeps deep voices clear at 2.5× and faster.
- A **sleep timer**: a set time, end of chapter, or end of book, with a gentle fade and a 30-second rewind when you come back.
- **Bookmarks** with notes, plus an automatic "Last stop" marker. Any bookmark can become a short MP3 clip or a square quote card for sharing.

**Your library**
- A **Continue listening** shelf, filters (In progress, Finished, Not started, Has ebook, Full cast), a genre filter, sorting and search.
- **Group series** folds a series into one tile, so 15 Spellmonger books take up one spot instead of fifteen.
- A **NEW** badge on books added since you last opened the app.
- **Find duplicates** tells real copies apart from different recordings of the same title, and only offers to remove real copies.
- **Reorganize by author** moves books on disk into `Author/Title` folders, after you've seen the full plan, and can undo the whole thing.
- Books whose files can't be read are flagged rather than shown as "Unknown author", and can be retried.

**Extras**
- **Transcription** with [whisper.cpp](https://github.com/ggml-org/whisper.cpp), fully offline. Search a book for a phrase and jump to it, or turn on live captions.
- **Read along**: pair an EPUB with the audiobook and follow the matching chapter's text in a side panel.
- **Look up details online** fixes bad tags with titles, descriptions and covers from Open Library. It's opt-in.
- **Audible `.aax` files** can be decrypted to `.m4b` with your own activation bytes.
- **Listening stats**: time listened, books finished, day streak, top authors and narrators, and a 12-week chart.
- **Windows integration**: the media flyout and lock screen show what's playing, media keys work, the taskbar button gets play and chapter controls, and its jump list shows recent books.
- Discord Rich Presence (off by default), and light and dark themes that follow Windows until you pick one.

## Install

Download `MidnightAthenaeum-Setup-<version>.exe` from the [latest release](https://github.com/cubezombies/MidnightAthenaeum/releases/latest) and run it, or use winget:

```powershell
winget install cubezombies.MidnightAthenaeum
winget upgrade cubezombies.MidnightAthenaeum   # later on
```

It installs for your user only, so no admin rights are needed. The default folder is `%LOCALAPPDATA%\Programs\Midnight Athenaeum`, and the installer lets you pick another. You get Start menu and desktop shortcuts and an entry in *Settings → Apps*. Uninstalling removes the program but leaves your library, progress and bookmarks alone, so a reinstall picks up where you were.

The installer isn't code-signed, so the first time you run it Windows SmartScreen shows an "unrecognized publisher" warning. Click **More info → Run anyway**. See [Is it safe?](#is-it-safe) below.

**Updates** never happen on their own. Use **Settings ⚙ → Check for updates…** (or **Help → Check for Updates…**). If there's a new version, you'll see what changed, it downloads in the background, and **Restart & Install** applies it (or it installs the next time you quit). A dot on the gear means an update is ready. winget gets new versions a day or two after the release page, once Microsoft reviews them.

## Getting started

1. Open the **Library ▾** menu in the top bar and choose **Add folder**, or drag a folder onto the window.
2. The first scan reads tags and lengths so you can start listening quickly. Covers and chapters fill in afterwards in the background, starting with whichever book you open.
3. Pick a book and press **Resume** (or **Play**).

The same Library menu lists your folders with a book count for each. Removing a folder only takes its books out of the app; nothing on disk changes. Removing one with thousands of books asks first, since there's no undo. For a single book, the **⋯** menu on its page (or right-clicking its cover) has **Remove from library**, which leaves the files alone, and **Delete book (files too)…**, which sends them to the Recycle Bin (and removes the book's folder too, but only if that leaves it empty). Either way the book's progress, bookmarks and other saved data go with it.

### Keyboard shortcuts

| Key | What it does |
| --- | --- |
| `Space` | Play / pause |
| `←` / `→` | Back / forward by the skip amount (30 s unless you change it in **Settings ⚙ → Skip amount**: 10, 15, 30, 45 or 60 s) |
| `Shift` + `←` / `→` | Back / forward 5 minutes |
| `B` | Bookmark this spot |
| `S` | Skip silence on/off |
| `N` | Volume normalization on/off |
| `V` | Voice Boost on/off |
| `T` | Sleep timer |
| `Esc` | Close whatever is open, otherwise go back to the library |

Shortcuts pause while you're typing in a text box. Click elsewhere or press `Tab` to get them back.

## Is it safe?

The SmartScreen warning only means there's no paid code-signing certificate (this is a free hobby project). Here's what you can check for yourself instead:

- **All of the app's code is in this repo.** There is no closed-source part and no separate paid build. The installer also bundles open-source pieces (Electron, FFmpeg, whisper.cpp, SQLite) listed under [Third-party software](#third-party-software-and-licenses).
- **Releases are built by GitHub, not on someone's laptop.** [`release.yml`](.github/workflows/release.yml) checks out the tagged commit on a clean `windows-latest` runner and builds the installer there. Every release's build log is public under **Actions**.
- **You can confirm your download is the file GitHub built.** Run this in the folder you downloaded to; it should print `True`:
  ```powershell
  $version = "<version>"   # e.g. "0.24.1"
  $asset = "MidnightAthenaeum-Setup-$version.exe"
  $expected = (Invoke-RestMethod "https://api.github.com/repos/cubezombies/MidnightAthenaeum/releases/tags/v$version").assets |
    Where-Object name -eq $asset | Select-Object -ExpandProperty digest
  $actual = "sha256:" + (Get-FileHash $asset -Algorithm SHA256).Hash.ToLower()
  $actual -eq $expected
  ```
  The in-app updater does the same kind of check (SHA-512, from `latest.yml`) on every update and refuses a file that doesn't match.
- **It only goes online when you ask.** That means Check for updates, Look up details online (which asks first and shows what it sends), and Discord presence if you turn it on. Scanning, playback and transcription are entirely local. Audio is served to the player through a custom `ab-media://` protocol that only reads from your library folders.
- The repo has secret scanning and push protection on, and `main` can't be force-pushed or deleted.

If you'd still rather not run an unsigned installer, [run it from source](#building-from-source). It's the same code.

## Your data

A fresh install starts empty. Everything you add lives in `%APPDATA%\Midnight Athenaeum\`. You can move it with **File → Change library location…** (and move it back with **Reset library location to default**), or point the `MIDNIGHT_ATHENAEUM_DATA_ROOT` environment variable somewhere else. **File → Open data folder** takes you there.

```
%APPDATA%\Midnight Athenaeum\
  library.db              the scanned library (SQLite)
  progress.json           position and speed for each book
  bookmarks.json          bookmarks
  normalization.json      measured loudness for each book
  metadata-overrides.json corrections from Look up details online
  ebook-pairings.json     which EPUB goes with which audiobook
  covers\                 cover art from your files
  covers-online\          covers from the online lookup
  waveforms\              seek-bar waveforms (small, rebuilt if deleted)
  transcripts\            Whisper transcripts
  diagnostic.log          scan progress and crash diagnostics
  scan-state.json         when the last full scan finished
  session.json            exists only while the app is running
  userData\               Electron's own profile and caches
```

**Backups.** **File → Backup data…** saves your progress, bookmarks, normalization and metadata corrections to a single timestamped file. It suggests `%APPDATA%\Midnight Athenaeum Backups`, next to the data folder rather than inside it, so losing one doesn't lose the other. **File → Restore from backup…** shows what a backup holds and replaces your current data only after you confirm. A restore can't be undone. Online covers aren't in the backup; look the book up again to get one back.

**If something goes wrong.** After a crash or any exit that wasn't a normal quit, the next launch tells you and offers to open `diagnostic.log`. Attaching it to a bug report helps a lot.

## How it reads your library

| On disk | In the app |
| --- | --- |
| One `.m4b` / `.m4a` file | One book, with the chapters stored inside the file |
| A folder of `.mp3` tracks | One book, one chapter per track |
| `Disc 1/`, `Disc 2/` subfolders | One book |
| GraphicAudio-style `Title (1 of 2)`, `Title (2 of 2)` folders | One book, marked **Full cast** |

<details>
<summary><b>More on scanning, grouping and chapters</b></summary>

**Grouping.** Subfolders are only merged as discs when there are several of them and at least one has a disc-style name, so a series folder with one book per subfolder stays as separate books. Full-cast productions split across sibling folders are recognized by the `GraphicAudio` folder naming or a `[Dramatized Adaptation]` / "full cast" marker. They're merged into one book with a badge, and "Narrated by" becomes "Cast:", since the tag there is usually a studio credit.

**Series.** Series names and numbers come from titles such as `"Warmage: Spellmonger, Book 2"`, which becomes *Spellmonger #2*. A series tile only appears when at least two books share the series name and the author, which keeps big multi-author franchises from collapsing into one pile. On the test library this formed around 360 series covering about 1,500 books.

**Chapters.** Almost every `.m4b` stores its chapters as a QuickTime text track, which common tag libraries don't read. Midnight Athenaeum has its own MP4 parser for this (`src/main/mp4-chapters.js`), with a fallback to Nero `chpl` chapters. It reads only the parts of the file it needs, so it's about 50× faster than decoding the whole file, and it still recovers chapters, tags and covers from files whose ends are slightly damaged. A book with no embedded chapters but a `.cue` sheet next to it gets its chapters from that. Books with per-chapter artwork show it in the chapter list, the player and the Windows media flyout.

**Keeping up.** While the app is open it watches your library folders. A book you copy in appears about 30 seconds after the copying stops, and deleted or renamed ones are followed, with progress and bookmarks kept. Changes made while the app is closed are picked up at the next launch, but a folder renamed then counts as a new book. If a library folder is on an external drive, close the app before using Windows' "Safely Remove".

**Scanning.** The first pass reads tags and lengths only. Covers and chapters come in a second, low-priority pass that resumes if interrupted. Results are cached by file size and modified time, so later scans only reread what changed. Everyday launch scans just check each book's folder. **Rescan** in the Library menu does a full check of every file, and a launch scan does one by itself once a week. While a scan runs, Rescan becomes **Cancel scan**, which leaves the library exactly as it was.

**Finished books.** A book counts as finished once you're within 30 seconds of the end. **Mark as finished / Mark as not finished** on a book's page overrides that, for a book you finished elsewhere or one you gave up on at 99%. **Reset progress** (in the ⋯ menu) clears it along with your position. Deleting a bookmark or resetting progress shows an **Undo** instead of asking first.

</details>

<details>
<summary><b>More on the audio features</b></summary>

**Skip silence** watches the audio and, when a quiet gap lasts about 0.7 seconds, briefly speeds playback up until speech returns. Shorter pauses, such as a narrator taking a breath, are left alone. It works on top of your chosen speed, capped so speech stays intelligible.

**Volume normalization** measures a book's loudness over about 30 seconds the first time it plays (books in the test library were spread over about 7 dB) and saves a gain for it. The gain is clamped and peak-limited, so a quiet book is never boosted into clipping.

**Voice Boost** uses two filters: a high-pass around 100 Hz removes rumble, and a lift around 2.8 kHz brings out the consonants that separate words at high speed. Both fade in and out smoothly.

All three run in one Web Audio chain (`source → analyser → normalize → voice boost → volume`). Loudness is measured before your volume setting, so where you leave the slider changes nothing.

**Sleep timer**: 5 to 60 minutes, end of chapter, or end of book. The last 20 seconds fade out. **+5 minutes** extends the timer, or restarts it and resumes playback if it already ran out. The countdown only runs while audio is playing.

</details>

<details>
<summary><b>More on transcription, Read along, online lookup and Audible files</b></summary>

**Transcription** (⋯ menu → **Transcribe this book**) converts each track with the bundled FFmpeg and runs whisper.cpp on it. It uses your GPU through Vulkan when it can and the CPU otherwise. The first run downloads a speech model (about 148 MB) into the data folder once. A long book takes anywhere from a few minutes on a GPU to a couple of hours on a CPU, which is why it's one book at a time. **Search transcript** finds a phrase and jumps to it ("where do they first mention the sword"), and the captions toggle shows the current line while the book plays. **Delete transcript** frees the space. Nothing is sent anywhere.

**Read along** pairs an EPUB automatically when one sits in the same folder or a nearby `epub` / `E-Books` folder, and otherwise asks you to choose the file. A background pass checks the whole library this way, which powers the **Has ebook** filter. The panel follows along with the audio when it's confident: directly when the audiobook and ebook have the same number of chapters, or by position when they don't. Otherwise it stays where you put it. The highlighted paragraph is an estimate based on how far into the chapter you are, not word-level sync. EPUB only; MOBI and PDF aren't supported.

**Look up details online** searches [Open Library](https://openlibrary.org) for a book's title, author, description and a sharper cover, and applies the one you pick on top of the file's tags. It's off until you turn it on, and the first time it shows exactly what it sends. Nothing is looked up automatically. Corrections are saved locally, so they work offline. **Revert to file tags** removes a correction. It fixes metadata only; it doesn't regroup books into series.

**Audible `.aax`**: enter your own activation bytes once (**File → Set Audible activation bytes…**, stored locally and never sent anywhere), then use **File → Decrypt Audible file (.aax)…**. The decrypted `.m4b` is saved next to the original, which isn't touched. Adding or rescanning a folder that holds `.aax` files offers to decrypt them all. Decrypted books get an **AUDIBLE** badge.

**Duplicates** groups books by title and author, then by length and track count. Two or more copies of the same recording are real duplicates. A same-title book with a different narrator is shown for context but never offered for removal. Removed copies go to the Recycle Bin, and only that book's own files move, never a folder it shares with other books.

**Reorganize by author** (Library ▾ menu or File menu) moves books into `<library folder>/<Author>/<Title>/` after showing you the full plan. It never overwrites a file, puts a book back if it can't move all of it, and leaves folders shared with other books in place. Every move is logged, so **File → Undo last reorganization…** can put everything back, even after an interruption. Progress, bookmarks, transcripts and the rest move with their books. It's the one feature that moves your real files, so consider **File → Backup data…** first.

**Windows integration.** The media flyout and lock screen show the book, author, cover and current chapter, and hardware media keys work, with next/previous jumping by chapter. Hover the taskbar button for previous chapter, play/pause and next chapter. Right-click it for a **Continue Listening** jump list, which needs Windows' "Show recently opened items in Start, Jump Lists, and File Explorer" setting turned on.

**Theme.** The ☀/☾ button switches between light and dark, and your choice is applied before the window draws, so there's no flash. To follow Windows again, run `localStorage.removeItem('theme')` in DevTools.

</details>

## Known limitations

- **Series names as titles.** Some publishers put the series name in every volume's `album` tag. Single-file books use the more specific `title` tag instead, but a folder of mp3s only has the series name, so volumes of one series can show the same title. They're still kept as separate books, and the folder names tell them apart.
- **Box sets stay whole.** One file or folder holding several novels is one book with one long chapter list; nothing in the files says where to split it.
- **Merged `.m4b` parts get one chapter per file.** When a book shipped as numbered `.m4b` parts is merged, each part becomes one chapter, and any chapters inside a part aren't shown.

## Building from source

You'll need:

- **Node.js 22.12 or newer.**
- **Visual Studio 2022 or newer with the "Desktop development with C++" workload** (the free Build Tools edition is fine), with the **Visual Studio Installer** still present. The SQLite module is compiled during install, and `node-gyp` finds Visual Studio through the Installer. If the Installer is missing you'll get *"Could not find any Visual Studio installation to use"* even with the compiler in place; repairing the Installer fixes it.

```powershell
npm install
npm start
```

Update checks only work in an installed copy; `npm start` explains that instead. If no window appears, your shell probably has `ELECTRON_RUN_AS_NODE=1` set (VS Code's terminal does this), which makes Electron act as plain Node. Clear it with `$env:ELECTRON_RUN_AS_NODE=$null`.

| Command | What it does |
| --- | --- |
| `npm run dist` | Builds `dist\MidnightAthenaeum-Setup-<version>.exe`, the same way the release build does |
| `npm run pack` | Builds an unpacked app in `dist\win-unpacked\` for a quick test |
| `npm test` | Unit tests |
| `npm run lint` | ESLint |
| `npm run e2e` | End-to-end UI checks: the real renderer against a generated library, in headless Edge; screenshots go to `dist\e2e-shots\` |
| `node scripts/test-unpack.cjs` | Builds that folder and launches it against the demo library as a regression check |
| `node scripts/seed-demo-library.cjs [dir]` | Creates the made-up demo library used for screenshots |
| `node prime.mjs "E:\Books"` | Scans a folder without opening the app (handy for a first big scan) |
| `node probe.mjs "book.m4b"` | Dumps an MP4's box structure, to see how a file stores its chapters |
| `npm run icons` | Regenerates `assets/icon.png` and `build/icon.ico` from the logo |

Planned work is in [docs/ROADMAP.md](docs/ROADMAP.md) and the history of each release is in [CHANGELOG.md](CHANGELOG.md).

<details>
<summary><b>Project layout</b></summary>

```
src/main/
  main.js             app lifecycle, window, menus, IPC
  paths.js            where app data is written
  library.js          scanning, tag reading, cover extraction
  library-watch.js    notices changes in the library folders
  library-update.js   applies them, reading only what changed
  parse-core.js       per-file metadata (tags, genres, full-cast detection)
  group.js            files -> books (disc merging, m4b vs mp3 folders)
  db.js               SQLite library storage (library.db)
  mp4-chapters.js     MP4/M4B chapter and duration parser
  cue.js              .cue sheet chapter fallback
  media-protocol.js   ab-media:// with byte-range support
  metadata-lookup.js  Open Library search, description and cover fetch
  audible.js          .aax decryption
  epub.js             EPUB parsing for Read along
  ebook-pairing.js    audiobook <-> EPUB matching
  transcribe.js       whisper.cpp transcription and transcript search
  clip.js             bookmark clip (audio and image) export
  waveform.js         seek-bar loudness waveform
  ffmpeg-path.js      finds the bundled ffmpeg.exe
  duplicates.js       duplicate detection
  reorganize.js       reorganize-by-author moves and undo journal
  finished.js         finished-status tracking
  discord-presence.js Discord Rich Presence
  updater.js          electron-updater wiring
  taskbar.js          thumbnail toolbar and jump list
  store.js            atomic JSON writes
  preload.js          contextBridge API
src/renderer/         the UI (plain HTML, CSS and JS, no framework)
```

Audio goes through the `ab-media://` protocol with HTTP range support, so seeking in a 40-hour file doesn't reread it from the start, and Electron's `webSecurity` stays on.

</details>

<details>
<summary><b>Cutting a release</b></summary>

1. In [CHANGELOG.md](CHANGELOG.md), turn the `[Unreleased]` items into a `## [x.y.z] - YYYY-MM-DD` section. This text becomes the GitHub release notes and what the in-app updater shows.
2. Bump `version` in `package.json` (and the first two `version` entries in `package-lock.json`) to match.
3. Commit, then `git tag vX.Y.Z && git push origin vX.Y.Z`.

The tag starts [`release.yml`](.github/workflows/release.yml), which builds the installer on `windows-latest`, publishes it to a GitHub release, and sets the notes from the changelog. The build fails if that changelog section is missing. A failed run can be retried by hand (`workflow_dispatch`) against the same tag.

CI runs Node 22, which comes with npm 10. If you change dependencies, regenerate `package-lock.json` with `npx npm@10 install --package-lock-only`, because a lockfile written by npm 11 can fail CI's `npm ci`.

</details>

## Third-party software and licenses

Midnight Athenaeum's own code is MIT-licensed ([LICENSE](LICENSE)). The installer also includes other projects, each under its own license:

| Component | Used for | License |
| --- | --- | --- |
| [Electron](https://www.electronjs.org/) / Chromium | the app runtime | MIT; Chromium's component licenses |
| [FFmpeg](https://ffmpeg.org/) (via [ffmpeg-static](https://github.com/eugeneware/ffmpeg-static)) | audio conversion for transcription, waveforms, clips and `.aax` decryption | **GPL v3** (see below) |
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp) (via [@kutalia/whisper-node-addon](https://www.npmjs.com/package/@kutalia/whisper-node-addon)) | offline transcription | MIT |
| [SQLite](https://sqlite.org/) (via [@vscode/sqlite3](https://github.com/microsoft/vscode-node-sqlite3)) | the library database | public domain; binding BSD-3-Clause |
| [music-metadata](https://github.com/Borewit/music-metadata) | reading audio tags | MIT |
| [electron-updater](https://www.electron.build/auto-update), [@xhayper/discord-rpc](https://github.com/xhayper/discord-rpc) and their dependencies | updates, Discord presence | MIT / ISC / Apache-2.0 / BSD and similar |

The bundled `ffmpeg.exe` is a GPL v3 build (gyan.dev's "essentials" build of FFmpeg 6.1.1). The app runs it as a separate program rather than linking it, so the app itself stays MIT. The GPL v3 text and a pointer to the exact source (<https://github.com/FFmpeg/FFmpeg/commit/e38092ef93>, built as described at <https://www.gyan.dev/ffmpeg/builds/>) are installed next to it in `resources\app.asar.unpacked\node_modules\ffmpeg-static\` (`ffmpeg.exe.LICENSE`, `ffmpeg.exe.README`). Electron's and Chromium's license files (`LICENSE.electron.txt`, `LICENSES.chromium.html`) are in the install folder.

The speech model downloaded for transcription (`ggml-base.en`) comes from the whisper.cpp project and is MIT-licensed.
