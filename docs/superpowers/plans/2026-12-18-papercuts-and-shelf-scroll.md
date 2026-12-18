# Papercuts + Continue-listening scroll Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix ROADMAP "New candidates" #1 (file pickers open in Downloads) and #2 (shortcuts die after clicking the seek bar), and replace the Continue-listening shelf's horizontal scrollbar with arrow buttons + edge fades.

**Architecture:** Pickers get a `defaultPath` from a new pure helper module in the main process (unit-tested with `node:test`). Shortcuts get a small predicate in `app.js` that lets the player's own sliders through. The shelf hides its scrollbar and gains prev/next icon buttons, edge fades, and wheel-to-horizontal scrolling, all state driven by one `updateShelfNav()` function. Renderer work is verified with the existing headless UI harness.

**Tech Stack:** Electron 43, plain HTML/CSS/JS renderer (no framework, no modules), Node `node:test`, Playwright + system Edge via `F:\Claude\scratch\ma-ui-harness`.

**Spec:** user request 2026-12-18 + [docs/ROADMAP.md](../../ROADMAP.md) "New candidates (2026-09-24 review)" #1 and #2. The shelf design (below) follows ui-ux-pro-max built-in defaults: keyboard-reachable labelled controls, no bare horizontal scrollbar, reduced-motion respected.

## Global Constraints

- Work on branch `fix/papercuts-shelf-scroll` off `main`; one PR; do not merge without the user's go-ahead.
- CSP: `script-src 'self'; style-src 'self'`. No inline `<style>`/`style=""`/`<script>`; style changes go through classes in `styles.css`.
- `core.autocrlf=true`: any Node patch script must normalise to LF before matching and write CRLF back. Prefer the Edit tool.
- Do **not** run `npm ci`/`npm install`/`npm run pack` in the main checkout (local native build is broken, MSB8040; a failed rebuild wipes `vscode-sqlite3.node`). No dependency changes in this plan.
- `ELECTRON_RUN_AS_NODE=1` is set user-wide. Node-only tests use plain `node`; the harness's `dump-state.cjs` uses `node_modules/electron/dist/electron.exe` with that variable set.
- The UI harness lives outside the repo; scene files written for this plan stay there and are not committed.
- Harness state must come from the real library for audio/overflow tests: `ELECTRON_RUN_AS_NODE=1 node_modules/electron/dist/electron.exe F:/Claude/scratch/ma-ui-harness/dump-state.cjs F:/Claude/Projects/Tomelight "F:/Claude/Midnight Athenaeum" F:/Claude/scratch/ma-ui-harness/state.json` (reads a copy of `library.db`). Expected noise in harness output: `isTranscribing`/`status` null errors and one 404 from the stub.

## Review Focus

1. A library folder that no longer exists (unplugged drive) → the add-folder and `.aax` pickers fall back to Music instead of erroring or opening Downloads. (Task 1 test `skips missing dirs`.)
2. A book whose `sourceDir` is missing (older rows, merged parts) → the ebook picker opens in its first track's folder. (Task 1 test `bookFolder falls back to first track`.)
3. `ebook:pickFile` called with no or unknown `bookId` → the picker still opens, defaulting to the first library folder. (Task 1 wiring step.)
4. Other range inputs (clip editor sliders `#clipStartSlider`/`#clipEndSlider`) must still swallow shortcuts: Space there must not toggle playback. (Task 2 scene assertion.)
5. The shelf shrinking from overflowing to fitting (a book finished, search cleared) → nav buttons hide; `ResizeObserver` alone won't fire because the row's box doesn't change. (Task 3 scene assertion `re-render with 3 books hides nav`.)

---

### Task 1: Sensible default folders for the three pickers

**Files:**
- Create: `src/main/dialog-defaults.js`
- Create: `test/dialog-defaults.test.js`
- Modify: `package.json` (`scripts.test`)
- Modify: `src/main/main.js` (dialogs at ~L722 `.aax`, ~L1638 `library:addFolder`, ~L2227 `ebook:pickFile`)
- Modify: `src/main/preload.js:71`
- Modify: `src/renderer/app.js:4081` (`pickAndPairEbook`)

**Interfaces:**
- Produces: `firstExistingDir(candidates: Array<string|null|undefined>, exists?: (p: string) => boolean): string|undefined` (default `exists` checks `fs.statSync(p).isDirectory()`, false on throw); `bookFolder(book: {sourceDir?: string, tracks?: Array<{filePath: string}>}|null|undefined): string|undefined`.
- Produces: preload `pickEbookFile(bookId: string)` → `ipcRenderer.invoke('ebook:pickFile', { bookId })`.

- [ ] **Step 0: Branch and commit this plan**

```bash
git switch -c fix/papercuts-shelf-scroll
git add docs/superpowers/plans/2026-12-18-papercuts-and-shelf-scroll.md && git commit -m "Plan: picker defaults, seek-bar shortcuts, shelf scroll"
```

- [ ] **Step 1: Write the failing tests** in `test/dialog-defaults.test.js` (`node:test` + `node:assert/strict`, `require('../src/main/dialog-defaults')`):
  - `returns first existing dir`: `firstExistingDir(['A','B'], p => p === 'B') === 'B'`
  - `skips missing dirs and empty values`: `firstExistingDir([undefined, '', null, 'X', 'M'], p => p === 'M') === 'M'`
  - `returns undefined when none exist`: `firstExistingDir(['A'], () => false) === undefined`
  - `default exists rejects files`: `firstExistingDir([__filename]) === undefined` and `firstExistingDir([__dirname]) === __dirname`
  - `bookFolder prefers sourceDir`: `bookFolder({ sourceDir: 'D', tracks: [{ filePath: 'T/a.mp3' }] }) === 'D'`
  - `bookFolder falls back to first track`: `bookFolder({ tracks: [{ filePath: path.join('T','a.mp3') }] }) === 'T'`
  - `bookFolder handles nothing`: `bookFolder(null) === undefined` and `bookFolder({ tracks: [] }) === undefined`

- [ ] **Step 2: Add `"test": "node --test test/"` to `package.json` scripts and run `npm test`**
Expected: FAIL, `Cannot find module '../src/main/dialog-defaults'`.

- [ ] **Step 3: Implement `src/main/dialog-defaults.js`** with the two functions above (CommonJS, no Electron import so the test runs under plain Node).

- [ ] **Step 4: Run `npm test`** — Expected: 7 passing.

- [ ] **Step 5: Wire the pickers in `main.js`** (`const { firstExistingDir, bookFolder } = require('./dialog-defaults');`):
  - `library:addFolder`: `defaultPath: firstExistingDir([...getAllowedRoots(), app.getPath('music')])`
  - `.aax` decrypt picker: same expression.
  - `ebook:pickFile`: handler becomes `async (_event, { bookId } = {}) =>`; look the book up with `typeof bookId === 'string' ? libraryStore.getBook(bookId) : null`; `defaultPath: firstExistingDir([bookFolder(book), ...getAllowedRoots(), app.getPath('music')])`.
  - `preload.js`: `pickEbookFile: (bookId) => ipcRenderer.invoke('ebook:pickFile', { bookId })`; `app.js` `pickAndPairEbook`: `window.api.pickEbookFile(book.id)`.
  - When `firstExistingDir` returns `undefined`, pass no `defaultPath` (Electron treats `undefined` as unset).

- [ ] **Step 6: Syntax check** — Run: `node --check src/main/main.js && node --check src/main/preload.js && node --check src/renderer/app.js` → no output. Run `npm test` → 7 passing.

- [ ] **Step 7: Commit**

```bash
git add package.json src/main/dialog-defaults.js test/dialog-defaults.test.js src/main/main.js src/main/preload.js src/renderer/app.js
git commit -m "Open file pickers in the library or the book's folder, not Downloads"
```

(Dialog placement itself can't be driven headlessly; the user confirms it in the installed build — see Task 4.)

---

### Task 2: Shortcuts keep working after clicking the seek bar or volume

**Files:**
- Modify: `src/renderer/app.js` (global handler at ~L4874)
- Harness (not committed): `F:\Claude\scratch\ma-ui-harness\scenes-shortcuts.cjs`

**Interfaces:**
- Produces: `shortcutsBlockedFor(target: Element, key: string): boolean` in `app.js` — true when `target` matches `input, select, textarea`, **except** when `target` is `el.seek` or `el.volume` and `key` is not one of `ArrowLeft ArrowRight ArrowUp ArrowDown Home End PageUp PageDown` (those keep the slider's native behaviour, and the global handler must not also act on them).

- [ ] **Step 1: Write the failing scene** `scenes-shortcuts.cjs` (pattern: `scenes5.cjs`; page `{ viewport: {width:1440,height:900}, localStorage:{theme:'dark'}, settle:2500 }`; open the first `#continueSection .card`, mute `el.audio`). Log PASS/FAIL lines for:
  - `B after seek click`: click `#seek`, press `b` → `#bookmarkList` `li` count increased by 1.
  - `Space after seek click`: still focused on `#seek`, record `el.audio.paused`, press Space, wait 800 ms → `el.audio.paused` flipped.
  - `Arrow on seek is native only`: press `ArrowRight` on focused `#seek` → `globalTime()` grew by less than `state.skipAmount` (native step = duration/1000 for books under ~8 h; pick a Continue-listening book under 8 h, or assert on `el.seek.value` +1 and no extra `skipAmount` jump).
  - `Space after volume click`: click `#volume`, press Space → `el.audio.paused` flipped.
  - `Typing in search is still ignored`: focus `#search`, type `b` → bookmark count unchanged.
  - `Clip slider still swallows shortcuts` (Review Focus 4): open a bookmark's clip editor, focus `#clipStartSlider`, press Space → `el.audio.paused` unchanged.

- [ ] **Step 2: Run it before the fix** — `node harness.cjs scenes-shortcuts.cjs F:/Claude/scratch/ma-ui-harness/shortcuts` → `B after seek click` and both Space checks FAIL.

- [ ] **Step 3: Implement `shortcutsBlockedFor`** and replace the handler's first line with `if (shortcutsBlockedFor(e.target, e.key)) return;`.

- [ ] **Step 4: Re-run the scene** — Expected: all six PASS.

- [ ] **Step 5: Commit**

```bash
git add src/renderer/app.js
git commit -m "Keep keyboard shortcuts working after using the seek bar or volume slider"
```

---

### Task 3: Continue-listening shelf: arrows and fades instead of a scrollbar

**Files:**
- Modify: `src/renderer/index.html` (sprite near L17; shelf markup at L188–191)
- Modify: `src/renderer/styles.css` (`.continue-row` at L274–278; reduced-motion block at L1160 already forces `scroll-behavior: auto`)
- Modify: `src/renderer/app.js` (`el` map, `renderContinueShelf` at L973)
- Harness (not committed): `scenes-shelf.cjs`; `harness.cjs` line 62 gains `reducedMotion: opts.reducedMotion || 'no-preference'` in `newContext`.

**Design (decided):**
- Header row `div.shelf-header` (flex, space-between, like `.chapters-header`): the existing `h3.section-label` on the left, `div#continueNav.shelf-nav` on the right with two `button.icon-btn.shelf-btn`: `#continuePrev` (`aria-label="Scroll back"`, `title="Scroll back"`, `#icon-chevron-left`) and `#continueNext` (`aria-label="Scroll forward"`, `title="Scroll forward"`, new `#icon-chevron-right` symbol, same attributes as the left one with `<polyline points="9 18 15 12 9 6"/>`). Both `aria-controls="continueRow"`. Buttons are at least 40×40 px; add `.shelf-btn:disabled { opacity: .5; cursor: default; }`, matching the app's other disabled controls, and suppress the `.icon-btn:hover` background while disabled.
- `.continue-row`: `scrollbar-width: none`, plus `.continue-row::-webkit-scrollbar { display: none; }` (beats the global 11px rule), `scroll-snap-type: x proximity`, cards `scroll-snap-align: start`. Keep `overflow-x: auto` so keyboard focus and trackpads still scroll.
- Edge fades: classes `fade-start` / `fade-end` on the row apply a `mask-image` linear gradient (48px transparent→black at the faded edge(s)); both classes together fade both edges.
- Nav is hidden (`hidden` class) when the row doesn't overflow.

**Interfaces:**
- Produces in `app.js`: `updateShelfNav(): void` (reads `el.continueRow` `scrollLeft/scrollWidth/clientWidth` with a 1px tolerance; toggles `#continueNav` `hidden`, `disabled` on each button, `fade-start`/`fade-end` on the row) and `scrollShelf(direction: -1|1): void` (step = row `clientWidth` minus one card stride, at least one card stride, where stride = first card's `offsetWidth` + the row's computed `column-gap`; `behavior` is `'auto'` when `matchMedia('(prefers-reduced-motion: reduce)').matches`, else `'smooth'`).
- Wiring: button clicks → `scrollShelf(∓1)`; row `scroll` (passive) → `updateShelfNav`; `new ResizeObserver(updateShelfNav).observe(el.continueRow)`; end of `renderContinueShelf()` → `updateShelfNav()` (Review Focus 5); row `wheel` listener (`{ passive: false }`): when the row overflows and `|deltaY| > |deltaX|`, and it can still move in that direction, `scrollLeft += deltaY` and `preventDefault()`; at the matching end, do nothing so the page scrolls on.

- [ ] **Step 1: Write the failing scene** `scenes-shelf.cjs` (real state; dark; `settle: 3000`). PASS/FAIL lines:
  - At 800×700: `scrollbar hidden` (`getComputedStyle(row).scrollbarWidth === 'none'`); `nav visible` (`#continueNav` not `.hidden`); `prev disabled at start`, `next enabled`; `fade-end only`.
  - Click `#continueNext`, wait 600 ms → `scrolled` (`scrollLeft > 0`), `prev enabled`, `fade-start` present.
  - Set `scrollLeft = scrollWidth`, wait 200 ms → `next disabled at end`, `fade-end` absent.
  - `wheel at end passes through`: dispatch a cancelable `WheelEvent('wheel', {deltaY: 120})` on the row → returns `true` (not prevented). At `scrollLeft = 0` the same event → returns `false` and `scrollLeft` grew.
  - `re-render with 3 books hides nav` (Review Focus 5): at 800px, filter `state.books` to 3 in-progress books, call `renderContinueShelf()` → `#continueNav` has `hidden`.
  - At 1440×700: `nav hidden when it fits`.
  - New page with `reducedMotion: 'reduce'` at 800px: click next, read `scrollLeft` after 50 ms → `> 0` (jump, not animation).
  - Screenshots `shelf-dark-800`, `shelf-light-800` (clip `{x:0,y:60,width:800,height:400}`) for visual review.

- [ ] **Step 2: Run it before the change** — Expected: FAIL on `scrollbar hidden`, `nav visible` and everything after.

- [ ] **Step 3: Implement markup, CSS and JS** per the design and interfaces above.

- [ ] **Step 4: Re-run the scene** — Expected: all PASS; open both screenshots and check the fades, button alignment with the "Continue listening" label in both themes, and a visible focus ring on the buttons (Tab to them).

- [ ] **Step 5: Commit**

```bash
git add src/renderer/index.html src/renderer/styles.css src/renderer/app.js
git commit -m "Replace the Continue listening scrollbar with arrow buttons and edge fades"
```

---

### Task 4: Docs, changelog, PR

**Files:**
- Modify: `CHANGELOG.md` (`## [Unreleased]`)
- Modify: `README.md` (remove the "Shortcuts pause while … seek bar after you click it" caveat; keep the text-box part)
- Modify: `docs/ROADMAP.md` (New candidates #1, #2 → **shipped** ✅; sequencing item 2 done)

- [ ] **Step 1: Changelog** under `## [Unreleased]`: `### Fixed` — file pickers for adding a folder, pairing an ebook and decrypting `.aax` open in your library (or the book's own folder) instead of Downloads; keyboard shortcuts keep working after clicking the seek bar or volume slider. `### Changed` — the Continue listening shelf scrolls with arrow buttons and the mouse wheel; the scrollbar is gone.
- [ ] **Step 2: README + ROADMAP edits** as listed above.
- [ ] **Step 3: Final checks** — `npm test` (7 pass), `node --check` on the three edited JS files, both harness scenes all PASS.
- [ ] **Step 4: Commit, push, open PR**

```bash
git add CHANGELOG.md README.md docs/ROADMAP.md
git commit -m "Docs: picker defaults, shortcut fix, shelf scrolling"
git push -u origin fix/papercuts-shelf-scroll
gh pr create --base main --title "Picker defaults, seek-bar shortcuts, shelf scroll buttons"
```

- [ ] **Step 5: Hand-off to the user** (not automatable here): in an installed build, confirm Add folder opens in the first library folder, Read along → pick ebook opens in the book's folder, and Decrypt `.aax` opens in the library; confirm the shelf looks right at their usual window size. Release (0.24.2) only on their go-ahead, using the README's "Cutting a release" steps.
