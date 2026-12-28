# Changelog

All notable changes to Midnight Athenaeum are documented here. Format loosely follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Each entry below is
also what gets attached as the GitHub Release's notes for that version (and
what the in-app "Check for Updates" screen shows) — see
`scripts/extract-changelog.cjs`.

## [0.27.1] - 2026-12-28

### Fixed
- **Missing books split into "(1 of 2)" folders now show up.** When several
  such books sat in the same folder and had equally many files, only one of
  them appeared in the library. Progress and bookmarks on that one are kept.

## [0.27.0] - 2026-12-27

### Added
- **The library keeps up with your folders.** While the app is open, a book
  copied into a library folder appears by itself about 30 seconds after the
  copying stops, and deleted or renamed books are followed. Only what changed
  is read. Progress and bookmarks stay with a book when its folder is renamed
  or a track is added.

### Changed
- Starting the app no longer reopens every file in folders that hold several
  `.m4b` files, so the scan at launch puts much less work on the drive.

## [0.26.0] - 2026-12-26

### Added
- **Export bookmarks and notes.** A book's Bookmarks section has an
  **Export…** button that saves its bookmarks and notes as Markdown, or as
  CSV for a spreadsheet. The automatic "Last stop" marker is left out.
- Waveforms for the books under Continue listening are now prepared while
  you're away from the computer, so the seek bar already has one when you
  resume. It runs one book at a time at low priority, never on battery, and
  stops as soon as you open a book that needs its own.

## [0.25.1] - 2026-12-22

### Fixed
- Ebook titles and chapter names that contain escaped text such as `&amp;lt;`
  now show it as written, instead of being decoded twice. A malformed
  character reference in an ebook no longer stops its table of contents
  from loading.

## [0.25.0] - 2026-12-21

### Added
- The chapter list shows how far through a book you are: chapters you've
  already listened to are dimmed and ticked, and the count reads, for
  example, "(40 of 212 listened)". A finished book shows every chapter
  ticked.

### Changed
- Electron 43.10.1 (from 43.8.12).

## [0.24.2] - 2026-12-21

### Fixed
- The file pickers for adding a library folder, pairing an ebook and
  decrypting an `.aax` file now open in your library (or the book's own
  folder) instead of Downloads.
- Keyboard shortcuts keep working after you click the seek bar or the volume
  slider.

### Changed
- The Continue listening shelf scrolls with arrow buttons and the mouse
  wheel, and fades at the edges to show there's more. The scrollbar is gone.

## [0.24.1] - 2026-12-18

### Security
- Patched `tar` to 8.1 (from 7.5) against a set of archive-extraction
  advisories: symlink and path containment escapes, PAX header injection and
  several memory/CPU denial-of-service issues. It is used only to unpack the
  SQLite sources and Electron headers while building; the installed app never
  extracts archives. `node-gyp` moves to 13.2 alongside it, because 12.x
  cannot use tar 8.
- Updated `semver` to 7.8.6 (regular-expression denial of service in range
  parsing). The in-app updater uses it to compare versions.
- Updated `cross-spawn` to 7.1.2 (Windows argument and command injection),
  `@electron/asar` to 4.3 and `minimatch` to 11.0 (pattern-matching denial of
  service and escaping bugs). All are build tooling only.

## [0.24.0] - 2026-11-26
### Changed
- **Book view redesign.** A large **Play / Resume from 12:34 / Pause** button
  leads the book header, with a progress line underneath (position, current
  chapter, time left). Bookmark, Mark as finished and Read along sit beside
  it; everything else moved into a **⋯** menu (look up online, transcription,
  reset progress), with Remove and Delete set apart in red at the bottom.
  Long descriptions are cut to three lines with a **More** toggle instead of
  scrolling inside a small box.
- **Simpler top bar.** **Stats** is now a labelled button. A **Library** menu
  replaces the Folders button and also holds Rescan, Find duplicates and
  Reorganize by author. A **Settings** (gear) menu holds the skip amount
  (moved out of the player bar), the Discord toggle and Check for updates; a
  dot on the gear shows when an update is waiting.

### Added
- **Show in File Explorer** for a book, in the book view's ⋯ menu.

## [0.23.5] - 2026-11-25
### Fixed
- The library's filter bar no longer breaks in smaller windows. Below about
  1250px the filter labels wrapped onto two or three lines and "Group series"
  was pushed off the edge of the window; the sort and genre controls now move
  to their own row instead.
- A bookmark without a note took up about 160px of empty space and showed
  its "Add a note…" placeholder off-centre, pushing the chapter list down
  (out of view in a 1024×680 window). The note box was picking up the
  library's empty-state styling through a shared class name.
- The moon icon (theme toggle in light mode, and the Sleep button) showed as
  a plain filled dot.

### Accessibility
- Dropdowns (genre, sort, skip amount, speed) now show a focus ring when
  reached with the keyboard; before, there was no visible focus at all.
- White text on purple buttons and the selected filter now meets WCAG AA
  contrast in the dark theme (was 3.95:1, now 4.9:1).
- Larger click targets for a bookmark's clip and delete buttons and for the
  volume slider. The bookmark buttons also appear when reached with the
  keyboard, not only on mouse hover, and have proper screen-reader labels.
- Respects Windows' "Animation effects" setting (reduced motion), including
  read-along's auto-scroll.

## [0.23.4] - 2026-11-25
### Security
- Updated the Electron runtime to 43.8.12. This brings upstream Chromium
  security fixes, including a mitigation for compromised eMudhra intermediate
  certificates (GHSA-jr5w-w6x2-84p9) and a fix for pointer-lock permission
  requests being attributed to the wrong frame (GHSA-x562-297c-g43g).
- Patched `undici`, a networking library used by the Discord Rich Presence
  integration and by the build tooling, against several denial-of-service,
  TLS-validation and cache-poisoning advisories.
- Patched `fast-uri` (used only by the build tooling) against several URI
  parsing advisories. It is not part of the installed app.

### Changed
- Updated the Discord Rich Presence library (`@xhayper/discord-rpc` 1.5.1),
  the in-app updater (`electron-updater` 6.8.11) and the installer builder
  (`electron-builder` 26.18.0).

## [0.23.3] - 2026-10-02
### Fixed
- **Delete book (files too) could send other books to the Recycle Bin.** When
  a book's audio sat loose in a folder that also held other books in
  subfolders (common for an author folder), deleting that book with its
  files — or removing it as a duplicate — moved the *whole* folder, other
  books included, to the Recycle Bin. Only the book's own files are touched
  now. Checked against a real 9,400-book library: 36 books were affected,
  one of them with 51 other books in its folder.
- **Reorganize library by author was unsafe in the same folders** — it could
  move a folder along with the other books inside it. It now moves just that
  book's files. Reorganize also never overwrites an existing file, keeps
  each track's subfolder (so a book split into parts with same-named files
  can't have one part overwrite another), and if a book can't be fully
  moved it's put back exactly where it was instead of being left half-moved.
- **Undo last reorganization** no longer loses a book's progress and
  bookmarks when some of its files can't be moved back, and can now be
  retried to finish the job instead of forgetting what was left.
- A deliberately malformed `.m4b` could make the app use over a gigabyte of
  memory and stall while reading its chapters; that read is now bounded.
- Starting a scan while another was just starting (e.g. clicking Rescan
  right at launch) could run two scans at once; only one runs now.
- Damaged `.m4b` parts of a multi-file book now keep their real length.
- Chapter artwork is no longer lost after moving the library's data folder.
- Read along no longer shows text from a previously paired ebook after you
  pick a different one, and retries a chapter that failed to load.

### Security
- Patched a denial-of-service advisory in `undici` (GHSA-3wwx-pv8p-q78v),
  a networking library used by the Discord Rich Presence integration and the
  build tooling. The app never used the affected WebSocket code, so this was
  not exploitable in practice; updated anyway.

## [0.23.2] - 2026-09-28
### Security
- Updated the Electron runtime to 43.7.5 (more upstream Chromium security
  fixes, plus a Windows fix for windows that could fail to appear).
- Updated the audio-tag reader (`music-metadata` 11.16.1), which adds several
  protections against deliberately malformed files.

### Fixed
- That tag-reader update is stricter about damaged `.m4b`/`.m4a` files: a file
  whose end is slightly truncated would have lost its title, author, narrator
  and cover entirely, even though that information is intact near the start
  of the file. The app now reads those details itself when this happens.
  Checked against a real 6,800-file library: of the 12 damaged files it
  affected, every one that had readable details keeps them, and two that
  previously showed no details at all now show their real title, author and
  cover. (The twelfth is damaged right from its first byte; it never had
  readable details and is now listed under Read problems.)

## [0.23.1] - 2026-09-24
### Security
- Updated the underlying Electron runtime from 43.2 to 43.7, which picks up
  the latest Chromium security fixes.
- Updated the audio-tag reader (`music-metadata` 11.15), which hardens how it
  handles malformed files — relevant because the app reads the tags of every
  file in your library.
- Patched build-toolchain advisories (`brace-expansion`, and `file-type` via
  an upgraded `jimp` used only by the icon scripts). Neither was part of the
  installed app. `npm audit` now reports no known vulnerabilities.

### Changed
- The README now lists the third-party software bundled in the installer and
  its licenses — notably that the bundled FFmpeg is GPL v3, with its license
  and source link included next to it in the install folder.

## [0.23.0] - 2026-09-24
### Added
- **Waveform seek bar** — the seek bar now shows the book's loudness
  waveform, so quiet passages, pauses and loud scenes are visible at a
  glance, with small ticks marking each chapter boundary. Hover or drag
  anywhere on it to see exactly what time you'd land on before letting go,
  and the "played" colour follows your drag. The waveform is worked out once
  in the background the first time you open a book (a few seconds per hour
  of audio) and remembered after that; until it's ready the bar works
  exactly as before. The seek bar is also taller now, so it's easier to hit.

## [0.22.0] - 2026-09-24
### Added
- **Cancel a running scan** — while a scan is running, the Rescan button
  becomes **Cancel scan**. Cancelling stops within about a second and leaves
  your library exactly as it was before the scan started; nothing half-scanned
  is ever saved.
- **Books that couldn't be read are now flagged** — a book whose file
  couldn't be read (permission problem, locked by another program, a flaky
  drive) used to just show up as "Unknown author" with no explanation. It now
  gets a warning icon on its card, a line in the book view saying what went
  wrong, and a **Read problems** filter tab (shown only while there are
  any). **Folders → Retry books with read problems** tries them again.
- **Notice when the app didn't close normally** — if Midnight Athenaeum
  crashed, stopped responding, or was force-closed, the next launch says so
  and offers to show the diagnostic log, ready to attach to a bug report.
  A window crash the app recovered from is reported too.

### Changed
- Once a week, the launch-time scan does the same thorough per-file check as
  **Rescan**, so a file re-tagged outside the app (which the quick everyday
  scan can miss) shows up correctly without you having to know to rescan.
  The "found Audible files, decrypt them?" offer still only ever appears
  after a Rescan you started yourself.

## [0.21.1] - 2026-09-15
### Fixed
- **The genre filter was mostly just showing "Audiobook."** Genre tags
  weren't being cleaned enough: plenty of real Audible/Libation exports tag
  genre as a `:`-joined category breadcrumb (`"Science Fiction &
  Fantasy:Science Fiction:Adventure"`), which came through as one unsplit
  string, and — the actual complaint — a large share of real files tag genre
  as literally nothing but `"Audiobook"` (the file format, not what the book
  is about), which dominated the dropdown as if it were a genre choice.
  Genre extraction now also splits on `:` and drops a short list of
  medium-not-genre values (`"Audiobook"`, `"Audio Book"`, and case/spacing
  variants), so the dropdown reflects real literary genres — Fantasy,
  Horror, Mystery, Sci-Fi, and so on — instead. This applies retroactively
  to libraries scanned before this fix, no rescan needed.

## [0.21.0] - 2026-09-15
### Added
- **Full cast and genre library filters** — a new **Full cast** tab narrows
  the grid to the full-cast/GraphicAudio productions detected in v0.20.0. A
  new **Genre** dropdown (next to Sort) filters by genre tag, populated from
  whatever's actually in your library and hidden entirely if none of your
  books have one; it combines with whichever status tab is active rather than
  replacing it, and the search box now also matches genre text. Genres
  weren't tracked before this — they're read from the same tags as everything
  else during a scan, splitting taggers that pack multiple genres into one
  slash/semicolon/comma-joined string and deduping case-insensitively.

## [0.20.0] - 2026-09-15
### Added
- **Full-cast / GraphicAudio production support** — a production like
  GraphicAudio split across sibling folders (`Title (1 of 2)`, `Title (2 of
  2)`) is now merged into one book with a single continuous timeline,
  instead of showing up as two unrelated, duplicate-titled entries. Full-cast
  and dramatized productions are detected (from the `GraphicAudio` folder
  convention or a `[Dramatized Adaptation]`/"full cast" marker) and marked
  with a badge on the card and in the book view; the misleading "Narrated
  by" label is now "Cast:" for these, since the tag it comes from is
  typically a studio credit rather than a single narrator.

## [0.19.0] - 2026-09-15
### Added
- **Bookmark clips: export & share cards** — a new "Clip" button on each
  bookmark row opens a small editor: two sliders pick a span around the
  bookmark, then export either a short MP3 you can share anywhere or a
  square image card (cover + title/author + quote + timestamp) ready for
  social. A span crossing a track boundary is handled correctly rather than
  cut off. The quote auto-fills from a transcript when the book has one
  (fully editable either way).

## [0.18.0] - 2026-09-11
### Added
- **Per-chapter artwork** — a small number of enhanced audiobooks embed a
  unique image for each chapter (Apple's chapter-artwork convention, mostly
  seen on podcasts and a handful of audiobook productions). Midnight
  Athenaeum now detects this, caches each chapter's image, and shows it as a
  thumbnail in the chapter list — the mini-player and Windows media flyout
  also switch to the current chapter's art while it's playing, falling back
  to the book cover otherwise. Books without this (the vast majority) are
  completely unaffected.

## [0.17.0] - 2026-09-11
### Added
- **Gapless multi-track playback** — crossing from one file to the next in a
  multi-track (mp3-folder) book no longer has a brief stall while the next
  file loads. A second, hidden `<audio>` element quietly preloads the
  upcoming track well ahead of the boundary; the moment the current one ends,
  playback hands straight off to the already-buffered element instead of
  starting a fresh load. Manual chapter jumps and seek-bar scrubbing are
  unaffected — they still load on demand, same as before.

## [0.16.4] - 2026-09-11
### Security
- Patched a high-severity `js-yaml` advisory (used by the packaging
  toolchain) that GitHub surfaced right after v0.16.3 published, pinned to
  its patched version. No functional or behavioral changes.

## [0.16.3] - 2026-09-11
### Security
- Patched twelve dependency-reported advisories: seven in `@xmldom/xmldom`
  (used by the packaging toolchain's plist handling) and five in `fast-uri`
  superseding the previous pin (both build-time only). No functional or
  behavioral changes.

## [0.16.2] - 2026-08-06
### Security
- Patched a high-severity advisory in `js-yaml` (used by the packaging
  toolchain), pinned to its patched version. No functional or behavioral
  changes.

## [0.16.1] - 2026-08-06
### Security
- Patched four dependency-reported advisories: three in `undici` (used by
  the Discord Rich Presence integration) and one high-severity advisory in
  `fast-uri` (used by the packaging toolchain's schema validation). Both are
  transitive dependencies, pinned to their patched versions without
  disturbing Electron's own separately-resolved, already-current copy of
  `undici`. No functional or behavioral changes.

## [0.16.0] - 2026-07-31
### Added
- **Delete and remove library entries** — two new per-book actions, in the
  book detail view and via right-click on any library card: **Remove from
  library** (drops it from Midnight Athenaeum, files untouched) and **Delete
  book (files too)** (also sends its files to the Recycle Bin — never a
  permanent delete). Deleting also clears out that book's progress,
  bookmarks, normalization, online-metadata override, ebook pairing, and
  transcript, so nothing orphaned is left behind. If a book's folder ends up
  completely empty afterward (and only then — a folder shared with other
  books is never touched), the empty folder is removed too.
- **Audible `.aax` decryption** — **File → Decrypt Audible file (.aax)…**
  decrypts one of your own `.aax` files into a plain `.m4b` right alongside
  it, using your own Audible activation bytes (entered once via **File →
  Set Audible activation bytes…**, stored locally, used only to decrypt —
  never sent anywhere). The original `.aax` is never touched. Adding a
  folder that contains undecrypted Audible files — or running **File →
  Rescan library** on one already in your library — now also offers to
  decrypt all of them at once. A decrypted book shows a small "AUDIBLE"
  badge on its card.

### Fixed
- Library covers could flicker back to a broken-looking state while
  scrolling quickly through a large library, or while a background scan was
  still filling in details — most visible on a big scrollbar drag. Covers
  now load smoothly and consistently regardless of how you're scrolling or
  what's happening in the background.

### Changed
- Updated the underlying Electron runtime from 34 to 43, which brings a
  newer Chromium and closes 18 security advisories against the old version —
  including two that applied directly to how this app serves your audio files
  and packages itself. The app now reports no known vulnerable dependencies.
  Playback, scanning, covers, transcription and the library database were all
  re-verified against the new runtime.
- One visible side effect of that update: the "add library folder" and
  "choose ebook" file pickers now open at your Downloads folder rather than
  wherever they opened before. Electron changed the default; the backup and
  data-location dialogs are unaffected because they set their own location.


## [0.15.0] - 2026-07-25
### Changed
- Cover thumbnails are now generated with Electron's built-in image support
  instead of a third-party library. They are produced **26x faster** (61ms
  vs 1.6s per cover, measured over 50 real covers), come out slightly
  smaller, and look the same. The removed library was also the last piece of
  the app that ran a JavaScript image decoder over cover art taken from your
  audio files — which is arbitrary data the app doesn't control — and it
  carried an unfixed advisory for exactly that situation. The app now ships
  with no known vulnerable dependencies.


## [0.14.1] - 2026-07-25
### Fixed
- **A scan could delete your whole library if the drive wasn't available.**
  If a library folder couldn't be read — drive disconnected, still spinning
  up, drive letter changed — the scan found nothing there, and that empty
  result was saved over your library. Folders that can't be read are now
  skipped and the books already known under them are kept; if nothing is
  readable at all, the scan stops and tells you rather than emptying
  anything. A scan that finds no books at all when your library isn't empty
  is likewise refused.

## [0.14.0] - 2026-07-25
### Fixed
- A background failure during a scan could terminate the app outright, with
  no error and no window — it simply disappeared. Best-effort background
  work (cover thumbnails, the scan/fill chain) now stays best-effort, and a
  stray failure is logged rather than taking the app down with it.
- Very large libraries (~6,000 books) burned several seconds of solid CPU
  on bookkeeping alone during a scan — every finished book re-copied and
  re-indexed the entire library list. Now updated in place: ~1,200x faster
  on a 6,000-book library, and a large chunk of the scan-time CPU spike
  and system stutter goes with it.
- Scan and background-fill progress updates were sent to the window once per
  book. On a large library the scan reaches ~800 books/second, so the window
  was being asked to redraw its progress bar ~800 times a second — enough to
  saturate it, stutter the whole system, and sometimes take the window down
  with it (the app appearing to close itself mid-scan). Progress updates are
  now coalesced to ~20/second: 63x fewer redraws on a 5,800-book library,
  visually identical, with the final state always delivered so progress can
  never appear stuck.
- **Scanning a large library could freeze the app until Windows killed it.**
  On a ~5,800-book library the scan would spike CPU, stop responding, and
  the window would vanish part-way through — intermittently, so it sometimes
  survived. Windows was reporting this as an application *hang*, not a
  crash: the scan's inner loop never yielded to the message queue that keeps
  a window responsive, so once it was running at full speed the UI was
  starved until Windows declared the app dead. The scan now yields
  regularly. Measured on the affected library: peak memory during a scan
  dropped from 7.3GB (killed) to 843MB (reclaimed afterwards), and a scan
  that previously died part-way now completes all 5,825 books in 8 seconds.
- **Rescans no longer re-check every file of every book.** Deciding whether a
  book had changed meant inspecting each of its files — around 80,000 file
  checks on a ~5,800-book library, almost all of it in books split into
  hundreds of tracks. That saturated the drive on every launch and was the
  bulk of the scan's cost. A book's folder is now checked first, and its
  files are only examined if the folder actually changed. Measured on the
  affected library: a routine rescan dropped from 7.6s to 2.9s even with a
  warm disk cache, and far more on a cold spinning drive where those checks
  were seeks. If a file is edited in place without its folder changing (a
  re-tag, say), File > Rescan library still does the full per-file check.
- Added a diagnostic log (`diagnostic.log`, alongside your library data). It
  records scan progress and, if any part of the app ever dies unexpectedly,
  which part and why — so a future "it just closed itself" can be diagnosed
  from evidence instead of guesswork. Set `MIDNIGHT_ATHENAEUM_DEBUG=1` for
  detailed tracing when investigating something specific.

## [0.13.0] - 2026-07-24
### Added
- **Listening stats** — a new Stats view (bar-chart icon in the top bar)
  showing total time listened, books finished, your current day streak,
  top 5 authors and narrators, and a 12-week listening pace chart. Streak
  and pace start tracking from this version forward — there's no historical
  data to back-fill from before now.

### Fixed
- Ebook read-along pairings (`ebook-pairings.json`) were never actually
  loaded from disk at startup — every launch silently re-scanned the whole
  library for matches and could overwrite a manually-picked pairing with a
  fresh auto-guess. Pairings now load correctly on launch.

## [0.12.0] - 2026-07-24
### Changed
- The library grid now renders only the books actually in or near view,
  instead of accumulating every card you've ever scrolled past — memory and
  DOM size stay flat no matter how far you scroll a large library.
- Covers now get a small cached thumbnail (generated in the background,
  same pass that already fills in chapters) that the grid, series view, and
  duplicates finder load instead of the full-size image. Combined with the
  grid change above, scrolling back into a section you'd already passed no
  longer visibly pauses to redecode covers. The book view still shows your
  covers at full resolution.

## [0.11.0] - 2026-07-24
### Changed
- The library index moved from one monolithic `library.json` file to a real
  SQLite database (`library.db`), migrated automatically on first launch of
  this version — your old `library.json` is kept as `library.json.bak`, never
  deleted. Rescans and detail fills now write only the rows that actually
  changed instead of rewriting the whole file every time; on a 5,800+ book
  library this cut a routine background write from a full-file rewrite down
  to single-digit milliseconds. No visible change to search, sort, or
  filtering — this is purely a storage change underneath.

## [0.10.0] - 2026-07-23
### Added
- **Read along** — pairs an EPUB with its matching audiobook and shows the
  current chapter's text in a side panel while you listen. A new **Read
  along** button in the book view opens it (or prompts to pick the ebook
  file if none was found automatically); a background pass checks the whole
  library for matches over time, powering a new **Has ebook** library
  filter and a card badge. The panel auto-advances to the chapter matching
  what's playing when confident (exact chapter-count match, or proportional
  position as a weaker signal — never a wrong guess), and estimates your
  paragraph position within that chapter from how far through the audio
  chapter you are. Word-level highlighting is a further-out idea — this is
  the "even without it, showing the matching chapter is valuable" version
  from the roadmap.
  - New `src/main/epub.js`: a hand-rolled EPUB reader (ZIP central-directory
    parsing + narrow container.xml/OPF/NCX/nav.xhtml extraction), no new
    dependency. Handles nested/fragment-split tables of contents,
    percent-encoded paths, and both EPUB2 and EPUB3 conventions; chapter
    text is extracted safely in the renderer via `DOMParser`, not
    main-process regex.
  - New `src/main/ebook-pairing.js`: on-demand (not scan-time) folder-
    proximity matching, tuned against a real-data dry run of this library.
  - Verified with a 32-check synthetic EPUB harness (real generated
    fixtures covering nested TOCs, both EPUB eras, malformed markup, and a
    simulated DRM failure) before ever touching real files.

## [0.9.1] - 2026-07-23
### Fixed
- Skip-silence was cutting into narrators pausing to breathe mid-sentence
  (still talking, just inhaling), boosting playback speed for a moment in
  the middle of a sentence — audible as choppiness. The "sustained quiet"
  threshold before boosting was only 200ms, well under a normal breath
  pause; raised to 700ms, confirmed to fix it by ear.

## [0.9.0] - 2026-07-23
### Changed
- **Two-phase library scanning** — a scan now shows the grid much sooner by
  deferring the expensive parts of each book. Phase 1 reads only tags and
  duration (skipping cover art entirely, and — for single-file `.m4b`/`.m4a`
  books — chapter extraction, which costs one extra disk read per chapter).
  Phase 2 fills in cover art and chapters afterward, in the background at
  low priority, resuming automatically if interrupted and jumping the queue
  for any book you open before it gets there. Multi-track (mp3-folder)
  books are unaffected — their chapters already come for free alongside
  duration. Playback was never gated on chapters or cover art, so a book is
  fully playable the moment phase 1 finds it.

## [0.8.0] - 2026-07-23
### Added
- **Voice Boost** — a speech-tuned EQ for fast listening, where deep-voiced
  narration turns muddy at 2.5–3×. The 🎚 button (off by default; `V`
  toggles) runs two `BiquadFilterNode`s spliced into the existing Web Audio
  graph: a ~100Hz highpass clears low rumble, and a +8dB peaking filter at
  ~2.8kHz lifts the consonant/sibilance range that carries intelligibility.
  Both ramp smoothly rather than snapping, and stack cleanly with
  skip-silence and normalization since all three share the same graph.
- A native right-click context menu (Cut/Copy/Paste/Undo/Redo/Select All) in
  text fields — Electron ships none by default.

### Fixed
- The audio graph's "resume on play" check didn't account for Voice Boost,
  so with skip-silence and normalization both off, playback could route
  through a suspended Web Audio context and produce no sound at all —
  looking like a dead player rather than a missing EQ effect.
- A track that fails to load or decode now shows a toast explaining why,
  instead of failing completely silently (previously logged to the DevTools
  console only, so a broken file just looked like an unresponsive play
  button).
- Reduced book-scan concurrency to cut down on disk-seek thrashing on
  spinning HDDs, where reading several unrelated directories in parallel
  costs more in seek time than the overlap saves (SSDs are largely
  unaffected either way).

## [0.7.0] - 2026-07-23
### Added
- **File → Reorganize library by author…** — previews a move of every book
  into `<library folder>/<Author>/<Title>/` before anything happens, then
  moves on explicit confirm, journaling every individual move as it goes
  (not batched at the end) so an interruption leaves an accurate record of
  what's actually done. A book's own folder is only renamed wholesale when
  it exclusively owns that folder — a folder shared by unrelated books
  (confirmed real in this library: four different Alien audio dramas side
  by side) only has that book's own files moved out, leaving siblings
  untouched. **File → Undo last reorganization…** reverses the whole run.
  Since a book's id is derived from its file path, a move mints it a new
  one — execute and undo both carry progress, bookmarks, normalization
  gain, metadata overrides, and transcripts over to the right id rather
  than silently orphaning them on the next scan.

## [0.6.0] - 2026-07-22
### Added
- **File → Find duplicate books…** — scans the already-scanned library (no
  new file access) for the same book filed in more than one place. Groups
  by title+author, then splits into distinct *recordings* by matching
  duration/track count: a recording with 2+ copies is a real duplicate and
  offered for removal; a same-title recording with only 1 copy (a
  different narrator someone deliberately collected) is shown for context
  but never offered for removal — verified against a real library where
  both cases exist side by side (three different narrators of the same
  book vs. the same file copied across category folders). Removal moves
  the book's own files to the Recycle Bin (never the containing folder,
  which can hold unrelated sibling books) and updates the library
  immediately, no rescan needed.

## [0.5.1] - 2026-07-22
### Fixed
- Multi-part books using a "(01of17)"-style folder-per-disc naming
  convention (one folder per physical CD, no "Disc"/"CD" word in the name)
  showed up as N separate library entries instead of one merged book. Found
  on a real 330-track, 17-folder audiobook in this library — the existing
  disc-folder merge heuristic only recognized "Disc N"/"CD N"/"Part N"
  naming, not bare "N of M". **Needs a rescan** to re-group books that were
  already scanned under the old logic.
- The play button and the skip-silence button could visually overlap at
  some window widths. Cause: `.extras`' `min-width: 0` (added when making
  the player controls responsive) let its grid track shrink smaller than
  its actual content — but unlike the now-playing text (which genuinely
  shrinks via ellipsis), `.extras`' buttons/selects/slider have fixed sizes
  that can't shrink to match, so the content overflowed into the play
  button instead. Removed the incorrect `min-width: 0` and widened the
  responsive breakpoints for more headroom.

## [0.5.0] - 2026-07-22
### Added
- **Local, offline transcription and full-text search inside audiobooks.**
  "Transcribe this book" (book view) runs `ffmpeg-static` +
  `@kutalia/whisper-node-addon` (prebuilt whisper.cpp bindings) entirely
  on-device — no audio or text ever leaves your machine. GPU acceleration
  (Vulkan) is used automatically when available, with a CPU/BLAS fallback.
  Multi-track books get correct per-track timestamp offsets merged into one
  transcript. Once transcribed: **Search transcript** finds matching spoken
  lines and jumps straight to that moment, and a captions toggle shows the
  current line live while that book plays. One book transcribes at a time;
  the ~148MB English model downloads once, on first use.

  The real risk here was native-binary packaging through Electron's asar,
  not the transcription itself: `require()`-loading the native addon from
  inside `app.asar` works transparently, but `child_process.spawn()` does
  **not** — it needs a real filesystem path and fails silently (`ENOENT`)
  on the virtual asar one. Fixed by rewriting the ffmpeg path to
  `app.asar.unpacked` before spawning it. This — along with GPU detection,
  multi-track offset math, and the full pipeline — was verified end-to-end
  against a real packaged build and real generated speech audio before any
  UI was built on top of it, not assumed to work from documentation alone.

  Per-chapter summaries (mentioned as a future extension) are out of scope
  for this pass — Whisper transcribes, it doesn't summarize.

## [0.4.9] - 2026-07-22
### Added
- **Discord Rich Presence** — shows "Listening to *The Way of Kings* — Ch.
  12" on your Discord profile while a book plays, updating on chapter
  changes and play/pause. Off by default (new topbar toggle) — this reports
  what you're listening to externally, so it's opt-in like the online
  metadata lookup, not a launch-time default. Entirely best-effort: with no
  Discord client ID configured, or Discord not installed/running, every call
  silently no-ops rather than surfacing an error — verified a stuck/failed
  connection attempt is bounded to a few seconds internally rather than
  hanging, since the underlying RPC library doesn't reliably fail fast on
  its own. Needs a Discord Application ID to actually activate; inert until
  one is configured.

## [0.4.8] - 2026-07-22
### Fixed
- A large empty gap at the top of the window, introduced in 0.4.6. Cause:
  the icon sprite's `<svg style="display:none">` used an inline style
  attribute, which the page's CSP (`style-src 'self'`, no `unsafe-inline`)
  silently blocks rather than erroring on — the sprite rendered at its
  unstyled default size (300×150px) instead of being hidden, pushing
  everything below it down. Moved the rule into the stylesheet instead.

## [0.4.7] - 2026-07-22
### Fixed
- **Critical**: the app hung on startup, never showing a window. Cause:
  0.4.6's themed titlebar (`titleBarStyle: 'hidden'` + `titleBarOverlay`)
  broke window creation — this was the one change in 0.4.6 flagged as
  needing real-world verification, since it can't be tested in a sandboxed
  dev environment, and it turned out to be broken. Reverted back to the
  standard native title bar; everything else from 0.4.6 (icons, progress
  bar, focus states, layout fixes) is unaffected and stays in place. No
  data was at risk — this was purely a window-chrome regression.

## [0.4.6] - 2026-07-22
### Added
- A real SVG icon set replacing every emoji/Unicode-symbol icon in the app
  (play/pause, chapter skip, bookmark, sleep timer, theme toggle, etc.) —
  crisp at any size and colored via `currentColor`, so it always matches the
  theme instead of relying on the OS's emoji font.
- A themed titlebar: the app's own topbar now doubles as the window's drag
  region (`titleBarStyle: 'hidden'` + `titleBarOverlay`), replacing the
  plain default Windows title bar. The minimize/maximize/close buttons are
  still drawn natively by Windows itself (including Windows 11's
  snap-layout hover menu) — only their color is synced to the app's
  light/dark theme, not their behavior.
- A real progress bar for library scans (previously just small topbar text)
  and a loading indicator for the brief gap before the library first loads.
- A native tooltip on library/series cards showing the full title/author,
  since long titles get clamped to 2 lines in the grid.
- A visible keyboard-focus ring on library cards, matching the accent-colored
  focus style already used elsewhere (e.g. the metadata search results).

### Fixed
- The undo toast sat ~150px above the bottom edge when no book was playing
  (it always reserved space for the player bar, even when hidden).
- Two different modal/overlay backdrop dims were unified into one.
- The player's control row is now readable at the app's 940px minimum
  window width instead of cramming 7 controls' full labels into no space.

## [0.4.5] - 2026-07-22
### Fixed
- **Critical**: the preload script has been failing to load entirely since
  0.4.2, breaking `window.api` for the whole app — every button, the
  library load on startup, and the updates dialog all silently threw
  `Cannot read properties of undefined`. Cause: preload.js runs sandboxed
  (`webPreferences.sandbox: true`), and a sandboxed preload's `require()`
  only resolves a small built-in whitelist, not local project files — the
  `require('./finished')` added in 0.4.2 to share the "finished" threshold
  constant with main.js threw `module not found` at load time and silently
  killed the entire preload script. Fixed by inlining the (3-line) function
  directly in preload.js instead of requiring the shared module, with a
  comment explaining why. Everything that looked like separate bugs the last
  few releases — the empty library after updating, "Check for Updates" not
  opening, rescan/search doing nothing — was this one root cause.

## [0.4.4] - 2026-07-22
### Added
- **View → Toggle Developer Tools**, with the standard Ctrl+Shift+I/F12
  shortcut. The custom application menu replaces Electron's default one,
  which is what normally wires that shortcut up — without a `toggleDevTools`
  role somewhere in the replacement, the accelerator was simply never
  registered, not just hidden behind a different menu.

### Fixed
- The About window was sized a little too tight for its content (520px tall
  vs. content closer to ~490px plus title/menu bar chrome), forcing an
  unwanted scrollbar. Bumped to 580px.

## [0.4.3] - 2026-07-22
### Added
- **File → Change library location…** and **Reset library location to
  default** — relocating where Midnight Athenaeum stores its data no longer
  requires manually setting an environment variable. Picking a folder that
  already has a `library.json` in it switches to it directly (nothing is
  moved, the old location is left untouched); picking an empty folder moves
  the current library index, progress, bookmarks, and cached covers there.
  Either way the app restarts to apply it.

### Fixed
- The data location is now tracked in a small file at the standard app-data
  path instead of only an environment variable. A location set purely via an
  environment variable could appear to "lose" the library after certain
  relaunches (including the one an in-app update triggers) if the new
  process didn't inherit that variable — a real, if confusing-looking, issue
  hit on this developer's own machine. The underlying data was never
  actually at risk, only the pointer to it, and real installed users were
  never affected (this only applies to a location set outside the app in the
  first place) — but the new file-based mechanism is immune to this class of
  problem for everyone going forward.

## [0.4.2] - 2026-07-22
### Fixed
- The "Continue Listening" jump list refresh (which runs every few seconds
  during playback) no longer re-maps and re-serializes the entire library on
  every call — it now builds a lightweight id/title/author list instead of
  running every book through the full client-shaping the main library view
  needs.
- Applying or reverting an online metadata correction no longer re-sends the
  whole library over IPC, just the one changed book.
- Library search is now debounced instead of re-filtering, re-sorting, and
  re-grouping the whole library on every keystroke.
- A full library scan no longer blocks on a synchronous directory read per
  book when checking for a sibling `.cue` file.
- The skip-silence/normalization audio loop skips its per-tick sample read
  once normalization has locked its gain and skip-silence is off, instead of
  reading it unconditionally every 25ms.
- The main library grid's cards now share one delegated click/keydown
  listener instead of attaching a pair to every card.
- The "finished" position threshold was duplicated between the main and
  renderer processes; it's now a single shared constant so the two can't
  silently drift apart.
- A tag-parse failure during a scan is now aggregated and reported as a
  scan-level warning instead of being silently discarded.
- Several IPC handlers (`library:removeFolder`, `bookmarks:update`/`remove`,
  `metadata:search`/`preview`) now validate their arguments like the rest of
  the IPC surface, and a failed folder add/rescan/remove now shows a toast
  instead of failing silently.
- The About window now carries the same Content-Security-Policy as the main
  window (its inline style/script were split into external files to allow
  it).

## [0.4.1] - 2026-07-22
### Changed
- Real branding art for Midnight Athenaeum (previous release still carried
  the old Tomelight banner/icon, since the new art wasn't ready yet). App
  icon is cropped from the new banner the same way as before — the emblem
  only, no wordmark, so it stays legible down to taskbar sizes.

## [0.4.0] - 2026-07-22
### Changed
- Renamed from **Tomelight** to **Midnight Athenaeum**. The Tomelight name
  turned out to collide with an existing product (tomelight.com, an
  AI-powered D&D campaign tool) — picked after several rounds of checking
  candidates against npm, web search, and actual `.com` domains, since the
  first few "clean" picks each turned out to have their own real collisions
  once checked more thoroughly. Everything user-facing changed: the app
  itself, the installer, the GitHub repo, and the default data folder
  (`%APPDATA%\Midnight Athenaeum`, was `%APPDATA%\Tomelight`;
  `MIDNIGHT_ATHENAEUM_DATA_ROOT` replaces `TOMELIGHT_DATA_ROOT` as the local
  dev override). Old backup files (`"app": "Tomelight"`) still restore fine —
  only the default paths and branding changed, not the data format.

## [0.3.0] - 2026-07-22
### Added
- Windows media flyout, lock screen, and hardware/keyboard media key support
  (play/pause, previous/next chapter), with the book's cover, title, and
  author — and a live-updating chapter subtitle — via the standard
  `navigator.mediaSession` API.
- Taskbar thumbnail-toolbar buttons (previous chapter / play-pause / next
  chapter) on hover.
- A "Continue Listening" jump list of recently-played books on the taskbar
  icon / Start tile, which opens straight to that book.

## [0.2.3] - 2026-07-22
### Fixed
- The default data location was hardcoded to this developer's own `D:` drive
  convention (`D:\Claude\Tomelight`) rather than a real per-user default — on
  a machine with no `D:` drive the app would fail to start, and on any other
  machine it would create a nonsensical `D:\Claude\...` folder. Now defaults
  to the standard `%APPDATA%\Tomelight`, empty until you add your own library
  folder. `TOMELIGHT_DATA_ROOT` still overrides it for local dev.
- Related: Chromium's own profile folder (`userData`) wasn't created before
  Electron pointed it there, which silently failed on a genuinely fresh
  machine (masked for months by the old path already existing on disk from
  years of local use).

## [0.2.2] - 2026-07-22
### Added
- A Ko-fi donation link in **About Tomelight**.

## [0.2.1] - 2026-07-22
### Fixed
- Restarting to install a downloaded update showed the full interactive NSIS
  install wizard instead of installing quietly in the background — found by
  actually running the update flow end to end against a real published
  release, not just the check/download steps. `quitAndInstall()` now runs
  silently and relaunches the app automatically once done.
- The "What's new" text in the update dialog showed raw HTML tags (`<h3>`,
  `<li>`, …) instead of rendering them — GitHub returns the changelog section
  as rendered HTML, not plain text.

## [0.2.0] - 2026-07-22
### Added
- In-app update checking: **Help → Check for Updates…** checks GitHub
  Releases, shows this changelog's notes for the new version, downloads it in
  the background, and prompts to restart and install once it's ready.
- `LICENSE` file (MIT, matching the license already declared in
  `package.json`) — the repo is now public.

## [0.1.0] - 2026-07-22
### Added
- Library scanning with book grouping: single `.m4b`/`.m4a` files, folders of
  `.mp3` tracks, disc-numbered subfolders, and numbered-part `.m4b` merges.
- Custom MP4 chapter parser for QuickTime text chapter tracks, with a `.cue`
  sheet fallback for files with no embedded chapters.
- Multi-track unified timeline, per-book resume and playback speed, skip
  silence, volume normalization, sleep timer, and bookmarks with notes.
- Library browsing: continue-listening shelf, filters, sort, series grouping,
  "NEW" badges, chapter search, customizable skip amount, manual finished
  toggle, drag-and-drop folder add, light/dark theme.
- Backup/restore of progress, bookmarks, normalization, and metadata
  overrides to a portable JSON file.
- Opt-in online metadata lookup (Open Library) to correct title/author,
  fetch a description, and download a higher-res cover, cached locally.
- Windows installer and uninstaller (NSIS via electron-builder), published to
  GitHub Releases.
