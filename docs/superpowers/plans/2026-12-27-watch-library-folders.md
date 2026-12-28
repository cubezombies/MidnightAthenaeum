# Watch library folders: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** the library follows its folders while the app is open, and launch scans stop reopening unchanged `.m4b` files.
**Architecture:** `library-watch.js` turns raw `fs.watch` events into settled batches of changed scopes. `library-update.js`'s `updateLibrary()` re-reads those scopes, regroups with the tracks already known, and returns a diff. `main.js` applies the diff to the live store.
**Tech stack:** Node `fs.watch`, `node:test`, existing Playwright e2e. No new dependencies.
**Spec:** `docs/superpowers/specs/2026-12-27-watch-library-folders-design.md`

## Global constraints
- Quiet period 30 s, tracked per first-level entry of a library folder, so one long download can't hold up everything.
- Paths compare case-insensitively. Skipped folders match the scanner (`.` prefix, `SKIP_DIRS`, depth 8).
- Any read error other than ENOENT keeps the books concerned.

## Review focus (each is tested in the task named)
1. The drive disappears mid-update: nothing removed (2).
2. A file is still being copied: wait, then pick it up (1, 2).
3. A folder is renamed while its book has progress: progress follows (2).
4. "Part 2 of 2" arrives beside an existing part 1: merged as a full scan would (2).
5. A Rescan click during an update, or an update due during a scan: one waits, neither is lost (3).

### Task 1: `src/main/library-watch.js`
**Produces:** `createLibraryWatcher({ onChanges(events) -> Promise<boolean>, onRescan(), isBusy(), watch?, readable?, now?, quietMs = 30000 })` -> `{ sync(folders), tick(), close() }`. An event is `{ path, type }`. A batch that resolves `false` is queued again.
- [x] Failing tests with a fake `watch` and clock: quiet period per first-level entry; busy defers; `false` requeues; null filename calls `onRescan`; skipped folders ignored; watcher error closes, and re-watches plus `onRescan` once readable; `sync` adds and removes watchers.
- [x] Implement, pass, commit.

### Task 2: `src/main/library-update.js`, and unchanged-folder grouping in `src/main/library.js`
**Produces:** `updateLibrary(folders, books, events) -> Promise<{ retry: boolean, upserts: Book[], removedIds: string[], moved: [oldId, newId][] }>`; `scanLibrary` unchanged from outside.
- [x] Failing tests on real temp folders with generated audio: add, remove, rename (moved pair), track added (moved pair), parted merge, unreadable or vanished root keeps books, unrelated change doesn't return a dropped book, locked or growing file gives `retry`, and the result equals a full scan.
- [x] Failing test: a second scan of an unchanged folder of several `.m4b` files opens none of them; a deep scan still does.
- [x] Extract `buildUnit` from `scanLibrary`; implement; pass; commit.

### Task 3: wire into `main.js`, `preload.js`, `app.js`
- [x] `runLibraryUpdate(events)`: stops the fills, applies the diff to the current store, calls `remapIdKeyedStores` for moved pairs, sends `library:changed` and `library:autoUpdated { added, removed }`, restarts the fills. `runScan` waits for a running update; updates don't start while scanning or reorganizing.
- [x] `watcher.sync` at launch before the first scan and whenever the folder list changes; `close` on quit.
- [x] e2e scene for the toast wording.

### Task 4: verify and document
- [x] Real-library comparison (read-only copy of `library.db`): `updateLibrary` and the grouping shortcut agree with a full scan; timings recorded.
- [x] CHANGELOG, README, ROADMAP. Lint, test, e2e, packaged smoke.
