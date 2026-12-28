# Library keeps up with its folders: design

**Why:** new books should simply appear, so nobody has to think about rescanning. Approved 2026-12-27.

**Measured (6,006 books, spinning drive, cold):** a routine scan takes about 95 s: listing 11,130 folders 47 s, reopening 3,679 `.m4b` files in 99 folders 38 s, the rest small.

## Goals
- A book copied into a library folder appears about 30 s after its files stop changing. Only that part of the library is read. No progress bar, just a toast such as "1 book added".
- Removed and renamed books are followed. Progress, bookmarks and the other per-book data follow a renamed folder or a changed track count.
- Launch scans stop reopening `.m4b` files in unchanged folders.

## Non-goals
Finding files edited in place without an event while the app is closed (Rescan and the weekly deep scan stay for that); carrying progress across a rename made while the app is closed; faster folder listing.

## Must never happen
- A book removed because a drive or folder could not be read.
- A book the user removed from the library (files kept) coming back because something unrelated changed.
- Two library writers running at once.

## Approaches
1. **`fs.watch` recursive + re-read only what changed (chosen).** One OS handle per folder on Windows, no polling, no new dependency.
2. `chokidar`: a watcher and a stat per file; 56,000 files on a spinning drive repeats the cost being removed.
3. Watch, then run the normal scan: simplest, but 95 s of drive use per added book.

## Limits
Windows won't "safely remove" a drive while a folder on it is watched, so the app has to be closed first. Goes in the README.
