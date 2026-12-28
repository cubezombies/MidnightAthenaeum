'use strict';

const $ = (id) => document.getElementById(id);

const el = {
  main: $('main'),
  grid: $('grid'), gridTopSpacer: $('gridTopSpacer'), gridBottomSpacer: $('gridBottomSpacer'),
  emptyState: $('emptyState'), search: $('search'), libraryLoading: $('libraryLoading'),
  continueSection: $('continueSection'), continueRow: $('continueRow'),
  continueNav: $('continueNav'), continuePrev: $('continuePrev'), continueNext: $('continueNext'),
  libraryToolbar: $('libraryToolbar'), filterTabs: $('filterTabs'), filterCount: $('filterCount'),
  genreFilterLabel: $('genreFilterLabel'), genreSelect: $('genreSelect'),
  groupToggle: $('groupToggle'), sortSelect: $('sortSelect'),
  seriesView: $('seriesView'), seriesTitle: $('seriesTitle'), seriesSub: $('seriesSub'), seriesGrid: $('seriesGrid'),
  libraryView: $('libraryView'), bookView: $('bookView'),
  statsBtn: $('statsBtn'), statsView: $('statsView'), statsEmpty: $('statsEmpty'), statsContent: $('statsContent'),
  statsTotalTime: $('statsTotalTime'), statsBooksFinished: $('statsBooksFinished'), statsStreak: $('statsStreak'),
  statsChart: $('statsChart'), statsTopAuthors: $('statsTopAuthors'), statsTopNarrators: $('statsTopNarrators'),
  viewTitle: $('viewTitle'), backBtn: $('backBtn'), scanStatus: $('scanStatus'), themeBtn: $('themeBtn'), themeIcon: $('themeIcon'),
  scanProgressBar: $('scanProgressBar'), scanProgressFill: $('scanProgressFill'),
  addFolderBtn: $('addFolderBtn'), emptyAddBtn: $('emptyAddBtn'), rescanBtn: $('rescanBtn'),
  folders: document.querySelector('.folders'), foldersBtn: $('foldersBtn'), foldersMenu: $('foldersMenu'),
  foldersList: $('foldersList'),
  bookCover: $('bookCover'), bookTitle: $('bookTitle'), bookAuthor: $('bookAuthor'),
  bookSub: $('bookSub'), fullCastBadge: $('fullCastBadge'), bookProblem: $('bookProblem'),
  problemsFilterTab: $('problemsFilterTab'),
  bookDesc: $('bookDesc'), chapterList: $('chapterList'),
  chapterCount: $('chapterCount'), chapterSearch: $('chapterSearch'),
  resetProgressBtn: $('resetProgressBtn'),
  finishedToggleBtn: $('finishedToggleBtn'),
  metadataBadge: $('metadataBadge'), metadataLookupBtn: $('metadataLookupBtn'),
  metadataRevertBtn: $('metadataRevertBtn'),
  metadataModal: $('metadataModal'), metadataModalClose: $('metadataModalClose'),
  metadataOptIn: $('metadataOptIn'), metadataOptInEnable: $('metadataOptInEnable'),
  metadataOptInCancel: $('metadataOptInCancel'),
  metadataSearchUI: $('metadataSearchUI'), metadataSearchForm: $('metadataSearchForm'),
  metadataQuery: $('metadataQuery'), metadataStatus: $('metadataStatus'),
  metadataResults: $('metadataResults'), metadataPreview: $('metadataPreview'),
  metadataPreviewCover: $('metadataPreviewCover'), metadataPreviewTitle: $('metadataPreviewTitle'),
  metadataPreviewAuthor: $('metadataPreviewAuthor'), metadataPreviewDesc: $('metadataPreviewDesc'),
  metadataApplyBtn: $('metadataApplyBtn'), metadataBackBtn: $('metadataBackBtn'),
  clipModal: $('clipModal'), clipModalClose: $('clipModalClose'),
  clipStartSlider: $('clipStartSlider'), clipEndSlider: $('clipEndSlider'),
  clipStartLabel: $('clipStartLabel'), clipEndLabel: $('clipEndLabel'), clipDuration: $('clipDuration'),
  clipTabAudio: $('clipTabAudio'), clipTabImage: $('clipTabImage'),
  clipAudioPane: $('clipAudioPane'), clipImagePane: $('clipImagePane'),
  clipExportAudioBtn: $('clipExportAudioBtn'), clipExportImageBtn: $('clipExportImageBtn'),
  clipQuote: $('clipQuote'), clipCardCanvas: $('clipCardCanvas'), clipStatus: $('clipStatus'),
  transcribeBtn: $('transcribeBtn'), cancelTranscribeBtn: $('cancelTranscribeBtn'),
  searchTranscriptBtn: $('searchTranscriptBtn'), captionsBtn: $('captionsBtn'),
  deleteTranscriptBtn: $('deleteTranscriptBtn'), transcribeStatus: $('transcribeStatus'),
  captionsBar: $('captionsBar'),
  removeBookBtn: $('removeBookBtn'), deleteBookBtn: $('deleteBookBtn'),
  cardContextMenu: $('cardContextMenu'), cardContextRemove: $('cardContextRemove'), cardContextDelete: $('cardContextDelete'),
  readAlongBtn: $('readAlongBtn'), readAlongPanel: $('readAlongPanel'), readAlongTitle: $('readAlongTitle'),
  readAlongChangeBtn: $('readAlongChangeBtn'), readAlongCloseBtn: $('readAlongCloseBtn'),
  readAlongNav: $('readAlongNav'), readAlongPrevBtn: $('readAlongPrevBtn'),
  readAlongChapterSelect: $('readAlongChapterSelect'), readAlongNextBtn: $('readAlongNextBtn'),
  readAlongStatus: $('readAlongStatus'), readAlongText: $('readAlongText'),
  transcriptModal: $('transcriptModal'), transcriptModalClose: $('transcriptModalClose'),
  transcriptSearchForm: $('transcriptSearchForm'), transcriptQuery: $('transcriptQuery'),
  transcriptStatus: $('transcriptStatus'), transcriptResults: $('transcriptResults'),
  audibleActivationModal: $('audibleActivationModal'), audibleActivationModalClose: $('audibleActivationModalClose'),
  audibleActivationForm: $('audibleActivationForm'), audibleActivationInput: $('audibleActivationInput'),
  audibleActivationStatus: $('audibleActivationStatus'), audibleActivationSave: $('audibleActivationSave'),
  audibleActivationToggle: $('audibleActivationToggle'),
  duplicatesModal: $('duplicatesModal'), duplicatesModalClose: $('duplicatesModalClose'),
  duplicatesFilter: $('duplicatesFilter'), duplicatesStatus: $('duplicatesStatus'),
  duplicatesList: $('duplicatesList'),
  reorganizeModal: $('reorganizeModal'), reorganizeModalClose: $('reorganizeModalClose'),
  reorganizeStatus: $('reorganizeStatus'), reorganizeList: $('reorganizeList'),
  reorganizeProgressTrack: $('reorganizeProgressTrack'), reorganizeProgressFill: $('reorganizeProgressFill'),
  reorganizeConfirmBtn: $('reorganizeConfirmBtn'), reorganizeCancelBtn: $('reorganizeCancelBtn'),
  reorganizeCloseBtn: $('reorganizeCloseBtn'),
  updatesBtn: $('updatesBtn'), updatesDot: $('updatesDot'), discordBtn: $('discordBtn'),
  updatesModal: $('updatesModal'), updatesModalClose: $('updatesModalClose'),
  updatesCurrentVersion: $('updatesCurrentVersion'), updatesStatus: $('updatesStatus'),
  updatesProgressTrack: $('updatesProgressTrack'), updatesProgressFill: $('updatesProgressFill'),
  updatesNotes: $('updatesNotes'), updatesNotesTitle: $('updatesNotesTitle'), updatesNotesBody: $('updatesNotesBody'),
  updatesCheckBtn: $('updatesCheckBtn'), updatesInstallBtn: $('updatesInstallBtn'), updatesLaterBtn: $('updatesLaterBtn'),
  toast: $('toast'), toastMsg: $('toastMsg'), toastUndo: $('toastUndo'),
  dropOverlay: $('dropOverlay'),
  bookmarkBtn: $('bookmarkBtn'), bookmarkHereBtn: $('bookmarkHereBtn'),
  bookmarkList: $('bookmarkList'), bookmarkCount: $('bookmarkCount'), bookmarkExportBtn: $('bookmarkExportBtn'),
  player: $('player'), audio: $('audio'), playBtn: $('playBtn'), playIcon: $('playIcon'), seek: $('seek'),
  seekWrap: $('seekWrap'), seekWaveform: $('seekWaveform'), seekPreview: $('seekPreview'),
  timeCurrent: $('timeCurrent'), timeTotal: $('timeTotal'),
  prevChapterBtn: $('prevChapterBtn'), nextChapterBtn: $('nextChapterBtn'),
  back30Btn: $('back30Btn'), fwd30Btn: $('fwd30Btn'), skipAmountSelect: $('skipAmount'),
  back30Amount: $('back30Amount'), fwd30Amount: $('fwd30Amount'),
  speed: $('speed'), volume: $('volume'),
  miniCover: $('miniCover'), nowTitle: $('nowTitle'), nowChapter: $('nowChapter'),
  sleep: $('sleep') || document.querySelector('.sleep'),
  sleepBtn: $('sleepBtn'), sleepLabel: $('sleepLabel'), sleepMenu: $('sleepMenu'),
  sleepSnooze: document.querySelector('.sleep-extend'),
  skipSilenceBtn: $('skipSilenceBtn'), normalizeBtn: $('normalizeBtn'), voiceBoostBtn: $('voiceBoostBtn'),
  // Book header: primary action, progress line, description toggle, overflow menu.
  resumeBtn: $('resumeBtn'), resumeIcon: $('resumeIcon'), resumeLabel: $('resumeLabel'), resumeSub: $('resumeSub'),
  bookProgress: $('bookProgress'), bookProgressPos: $('bookProgressPos'), bookProgressLeft: $('bookProgressLeft'),
  bookProgressFill: $('bookProgressFill'), descMoreBtn: $('descMoreBtn'),
  bookMoreBtn: $('bookMoreBtn'), bookMoreMenu: $('bookMoreMenu'), revealBookBtn: $('revealBookBtn'),
  // Topbar menus.
  settingsBtn: $('settingsBtn'), settingsMenu: $('settingsMenu'), settingsDot: $('settingsDot'),
  findDuplicatesBtn: $('findDuplicatesBtn'), reorganizeBtn: $('reorganizeBtn'),
};

const SKIP_AMOUNTS = new Set([10, 15, 30, 45, 60]);

/**
 * Threshold for the "NEW" badge: books added since the last time the app was
 * opened, Spotify/Netflix-style. Read the timestamp from the *previous*
 * session, then immediately overwrite it with "now" so this session's newly
 * scanned books stay marked new for the whole session but age out next time
 * (rather than the threshold sliding forward on every scan/render, which
 * would make badges disappear as soon as they appeared).
 *
 * First-ever launch has no stored value; default to "now" so a brand new
 * library doesn't show 6,000+ books as NEW.
 */
const LIBRARY_SEEN_AT_KEY = 'libraryLastOpenedAt';
const LIBRARY_SEEN_AT = Number(localStorage.getItem(LIBRARY_SEEN_AT_KEY)) || Date.now();
localStorage.setItem(LIBRARY_SEEN_AT_KEY, String(Date.now()));

/** Distinct from bookStatus()'s 'new' (= not started listening) — this is "recently added to the library". */
function isRecentlyAdded(book) {
  return typeof book?.mtimeMs === 'number' && book.mtimeMs > LIBRARY_SEEN_AT;
}

const state = {
  books: [],
  progress: {},
  bookmarks: {},       // { [bookId]: Bookmark[] }
  folders: [],
  folderCounts: {},    // { [folder]: number of scanned books under it }
  current: null,       // book being viewed
  playing: null,       // book loaded in the player
  trackIndex: -1,      // which file of a multi-track book is loaded
  pendingSeek: null,   // position to apply once the loading track reports metadata
  activeChapter: -1,
  playingChapterIndex: -1, // like activeChapter, but for the OS media-session subtitle — tracks the playing book even when it's not the one currently open in the book view
  seeking: false,
  filter: 'all',       // library filter: all | progress | finished | new | ebook | fullcast
  // '' = no genre filter. Not persisted across launches (unlike sort/group
  // below) — the available genres depend on the current library, so
  // restoring a stale choice could silently filter to nothing.
  genreFilter: '',
  sort: localStorage.getItem('sort') || 'author',
  skipAmount: SKIP_AMOUNTS.has(Number(localStorage.getItem('skipAmount')))
    ? Number(localStorage.getItem('skipAmount')) : 30,
  skipSilence: localStorage.getItem('skipSilence') === '1',
  baseSpeed: 1,        // the user's chosen speed; skip-silence boosts above it
  silenceBoosting: false,
  normalize: localStorage.getItem('normalize') !== '0', // on by default
  voiceBoost: localStorage.getItem('voiceBoost') === '1', // off by default — a coloring effect, opt in like skip-silence
  normalization: {},   // { [bookId]: measured gain }
  // bookId -> Float32Array of 0-1 bar heights (see waveformHeights), or null
  // while a fetch is in flight. Populated lazily as books are opened -- see
  // loadSeekWaveform().
  waveformCache: new Map(),
  norm: null,          // in-progress loudness measurement for the current book
  groupSeries: localStorage.getItem('groupSeries') === '1',
  onlineMetadataEnabled: localStorage.getItem('onlineMetadataEnabled') === '1',
  // Off by default — reports what you're listening to externally, so it's
  // opt-in like the online metadata lookup, not a launch-time default.
  discordPresence: localStorage.getItem('discordPresence') === '1',
  metadataResults: [],   // last Open Library search results for the modal
  metadataPicked: null,  // the candidate currently shown in the preview pane
  appVersion: null,      // this build's version, fetched once from the main process
  update: { state: 'idle' }, // last status pushed from updater.js: { state, version, releaseNotes, percent, error }
  viewingSeries: null, // the series group currently shown in the series view
  bookReturnsToSeries: null, // where the book view's back button should return
  pausedAt: 0,         // timestamp of the last pause, for resume auto-rewind
  displayItems: [],    // grid items (book cards and series tiles) after filtering
  seriesByKey: new Map(), // group.key -> group, for the grid's delegated click handler
  filtered: [],        // books matching the current search
  // Main-grid virtualization: gridWindow is the [start,end) index range into
  // displayItems currently rendered as real DOM cards; gridMetrics is
  // measured from a real rendered card, not computed from CSS constants, so
  // it can never drift from what the browser's own grid layout produces.
  gridWindow: { start: -1, end: -1 },
  gridMetrics: { columns: 0, rowHeight: 0, gridStartY: 0 },
  userVolume: 1,       // volume the user set; audio volume = this * sleep fade
  sleep: {
    mode: 'off',       // 'off' | 'duration' | 'chapter' | 'book'
    remainingMs: 0,    // duration mode: playback time left before firing
    fadeGain: 1,       // 1 normally, ramps to 0 over the closing fade
    firedPaused: false,// true when the timer paused us (so resume rewinds)
  },
  // Transcription (local Whisper) — transcribeState tracks the book currently
  // shown in the book view; transcriptCache holds loaded transcripts keyed by
  // bookId so re-opening the search modal or toggling captions doesn't
  // re-fetch over IPC every time. Captions are a simple global toggle, same
  // pattern as skip-silence/normalize.
  transcribeState: { bookId: null, phase: null, percent: 0 },
  transcriptCache: new Map(), // bookId -> { segments: [...] } | null (null = fetched, has none)
  captionsOn: localStorage.getItem('captionsOn') === '1',
  captionIndex: -1, // index into the current transcript's segments last shown as a caption
  duplicateReports: [], // last result from duplicates:find, re-fetched after any removal
  // File > Reorganize by author…. phase: 'planning' | 'preview' | 'running' | 'done'.
  reorganize: { phase: 'planning', plan: null, result: null },
  // Read along (paired ebook shown next to playback), always scoped to
  // state.current (whichever book is open in book view) -- closes on
  // navigating to a different book. tocCache/htmlCache mirror
  // transcriptCache's shape/reasoning: parse-on-demand, cache for the
  // session so re-opening the panel or navigating chapters doesn't re-fetch.
  readAlong: {
    open: false,
    pairing: null,       // { status, epubPath, source } from the last findEbookPairing/setEbookPairing call
    chapterIndex: -1,
    manualOverride: false, // true once the user manually navigates -- blocks auto-advance until a different book is opened
    highlightedParagraphIndex: -1, // best-effort "currently narrated" paragraph estimate -- see updateReadAlongProgress
  },
  readAlongTocCache: new Map(),  // bookId -> toc | null
  readAlongHtmlCache: new Map(), // "bookId::spineHref" -> html string
};

let gridResizeObserver;
let gridResizeDebounce = null;
let gridScrollScheduled = false;
// Sustained-choppiness tracking during active scrolling -- see the scroll
// listener below. A real scrollbar-thumb drag delivers a continuous, rapid
// stream of native scroll events that a scripted dispatchEvent() can't
// replicate, so a single-frame jank threshold (see frameWatch further down)
// may simply never be crossed by several moderately-slow frames in a row --
// individually fine, but choppy as a sustained sequence. This tracks that
// pattern specifically, scoped to periods of actual scroll activity.
let scrollBurstFrameTimes = [];
let scrollBurstLastFrame = 0;
let scrollBurstFinalizeTimer = null;
const SLEEP_FADE_SEC = 20;   // gentle fade over the final stretch
const SLEEP_REWIND_SEC = 30; // rewind on resume after the timer stops you

/* ---------------- series detection ----------------
 * Series name + volume number are derived from the book title (and author),
 * which we already have — no re-scan or main-process work needed. Grouping is
 * conservative: a series tile only forms when 2+ books share a series name AND
 * author, which keeps multi-author franchises (e.g. "Star Wars") from
 * collapsing into one meaningless pile.
 */
const SERIES_SEP = '[:\\-\\u2013\\u2014]';
const SERIES_BOOKWORD = '(?:Book|Vol\\.?|Volume|Part|Episode)';
const SERIES_PATTERNS = [
  // "Warmage: Spellmonger, Book 2" | "The Way of Kings - The Stormlight Archive, Book 1"
  [new RegExp(`^(.*?)\\s*${SERIES_SEP}\\s*(.+?),?\\s+${SERIES_BOOKWORD}\\s*(\\d+)`, 'i'), 2, 3],
  // "(The Other Realm #7)" | "(Cradle, Book 3)"
  [new RegExp(`\\((?:The\\s+)?(.+?)[,\\s]+(?:${SERIES_BOOKWORD}\\s*)?#?\\s*(\\d+)\\)`, 'i'), 1, 2],
  // "The Other Realm 07 - Glimmer of the Other" (number in the middle)
  [new RegExp(`^(?:.*?\\s${SERIES_SEP}\\s)?(?:The\\s+)?(.+?)\\s+(\\d{1,3})\\s*${SERIES_SEP}\\s`, 'i'), 1, 2],
  // "... Series, Book 4"
  [new RegExp(`^.*?,?\\s*(?:The\\s+)?(.+?)\\s+Series,?\\s+${SERIES_BOOKWORD}\\s*(\\d+)`, 'i'), 1, 2],
  // trailing "... Book 3" / "... #3"
  [new RegExp(`^(.+?)\\s+(?:${SERIES_BOOKWORD}|#)\\s*(\\d+)\\s*$`, 'i'), 1, 2],
];
const SERIES_BLOCKLIST = new Set([
  'star wars', 'complete', 'unabridged', 'the', 'a', 'novel', 'box set',
  'collection', 'book', 'dead', 'audiobook', 'series',
]);

function cleanSeriesName(s) {
  return s
    .replace(/\s*\(unabridged\)\s*/i, '')
    .replace(/^the\s+/i, '')
    .replace(/\s+series\s*$/i, '')
    .replace(/[\s,:–-]+(?:Book|Vol\.?|Volume|Part|Episode)\s*$/i, '')
    .replace(/[\s,:–-]+$/, '')
    .trim();
}

/** @returns {{series: string, index: number} | null} */
function parseSeries(title) {
  for (const [re, sg, ig] of SERIES_PATTERNS) {
    const m = re.exec(title);
    if (!m) continue;
    const series = cleanSeriesName(m[sg]);
    const index = Number(m[ig]);
    if (series && series.length >= 3 && index > 0 && index < 200
        && !SERIES_BLOCKLIST.has(series.toLowerCase())) {
      return { series, index };
    }
  }
  return null;
}

const seriesNorm = (s) => (s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const seriesKeyFor = (series, author) => `${seriesNorm(series)}::${seriesNorm(author)}`;

/**
 * Turn a flat book list into display items: a series with 2+ present volumes
 * becomes one `series` tile (emitted at the position of its first volume);
 * everything else stays an individual `book` card. Order is otherwise preserved.
 */
function buildDisplayItems(books) {
  // parseSeries runs regex matching against every title; computed once per
  // book here and reused below, instead of parsing the same title twice.
  const parsed = books.map((b) => ({ book: b, p: parseSeries(b.title) }));

  const groups = new Map();
  for (const { book: b, p } of parsed) {
    if (!p) continue;
    const key = seriesKeyFor(p.series, b.author);
    if (!groups.has(key)) groups.set(key, { key, name: p.series, author: b.author, volumes: [] });
    groups.get(key).volumes.push({ book: b, index: p.index });
  }
  const realSeries = new Set([...groups.values()].filter((g) => g.volumes.length >= 2).map((g) => g.key));

  const items = [];
  const emitted = new Set();
  for (const { book: b, p } of parsed) {
    const key = p ? seriesKeyFor(p.series, b.author) : null;
    if (key && realSeries.has(key)) {
      if (!emitted.has(key)) {
        emitted.add(key);
        const g = groups.get(key);
        g.volumes.sort((x, y) => x.index - y.index);
        items.push({ type: 'series', series: g });
      }
    } else {
      items.push({ type: 'book', book: b });
    }
  }
  return items;
}

/* ---------------- undo toast ---------------- */

const TOAST_MS = 6000;
let toastTimer = null;
let toastUndoFn = null;

/**
 * Show a brief "<message> [Undo]" toast. The action has already happened by the
 * time this is called — `undoFn` reverses it if the user clicks Undo before the
 * toast times out. Showing a new toast silently drops any pending one's undo
 * window, matching the usual behavior of undo-toasts elsewhere (e.g. Gmail).
 */
function showToast(message, undoFn) {
  clearTimeout(toastTimer);
  toastUndoFn = undoFn;
  el.toastMsg.textContent = message;
  // Info-only messages (no undoFn, e.g. "that wasn't a folder") skip the Undo
  // button entirely rather than showing one that would do nothing.
  el.toastUndo.classList.toggle('hidden', !undoFn);
  el.toast.classList.remove('hidden');
  toastTimer = setTimeout(hideToast, TOAST_MS);
}

function hideToast() {
  clearTimeout(toastTimer);
  toastTimer = null;
  toastUndoFn = null;
  el.toast.classList.add('hidden');
}

el.toastUndo.addEventListener('click', async () => {
  const fn = toastUndoFn;
  hideToast();
  if (fn) await fn();
});

/* ---------------- helpers ---------------- */

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
    : `${m}:${String(s).padStart(2, '0')}`;
}

function formatDurationLong(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return 'Unknown length';
  const h = Math.floor(seconds / 3600);
  const m = Math.round((seconds % 3600) / 60);
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} hr` : `${h} hr ${m} min`;
}

/* ---------------- library grid ---------------- */

/**
 * Caps how many cover images load at once, instead of letting every card in
 * a scroll jump fire its fetch simultaneously.
 *
 * The grid is already virtualized -- only visible-plus-buffer cards ever
 * exist in the DOM -- so `img.loading = 'lazy'` (set below) does nothing
 * useful here: every card that gets created is already within the range
 * lazy-loading considers eligible to start immediately. A fast scrollbar
 * drag can swap in ~50+ brand-new cards in one `replaceChildren()` call,
 * and unlike http(s), a custom protocol scheme (`ab-media://`) isn't
 * necessarily subject to the browser's usual per-origin connection cap --
 * so all of them could start fetching at once. Confirmed as the real cause
 * of reported scrolling lag: live instrumentation showed frame rate
 * dropping to 18-27fps specifically during bursts of newly-requested cover
 * images, with the main process's native buffer memory spiking into the
 * hundreds of MB at the same moments.
 *
 * 6 matches the classic HTTP/1.1 per-origin connection limit most sites
 * already implicitly design around -- a familiar, unsurprising amount of
 * simultaneous loading, just enforced explicitly here since the platform
 * doesn't do it for this scheme.
 */
const COVER_LOAD_CONCURRENCY = 6;
let activeCoverLoads = 0;
const coverLoadQueue = [];

// Diagnostic-only: counts queued cover loads dropped because their card
// scrolled away before its turn, batched into diagnostic.log every 2s so a
// real burst of drops (vs. the rare expected one-off) is visible as a number,
// not silently invisible.
let coverDropCount = 0;
let coverDropFlushTimer = null;
function reportCoverDrop() {
  coverDropCount += 1;
  if (coverDropFlushTimer) return;
  coverDropFlushTimer = setTimeout(() => {
    const count = coverDropCount;
    coverDropCount = 0;
    coverDropFlushTimer = null;
    window.api.reportJank?.({ kind: 'cover-drop', count });
  }, 2000);
}

// Same batching as reportCoverDrop, for loads that never fired 'load' or
// 'error' at all -- see the STUCK_LOAD_TIMEOUT_MS comment below.
let coverStuckCount = 0;
let coverStuckFlushTimer = null;
function reportCoverStuck() {
  coverStuckCount += 1;
  if (coverStuckFlushTimer) return;
  coverStuckFlushTimer = setTimeout(() => {
    const count = coverStuckCount;
    coverStuckCount = 0;
    coverStuckFlushTimer = null;
    window.api.reportJank?.({ kind: 'cover-stuck', count });
  }, 2000);
}

// Diagnostic-only: how long covers actually take, split into the two things
// that could each independently explain "covers take minutes to catch up
// after a big jump" -- queueWaitMs (time sitting in coverLoadQueue before its
// turn, which points at COVER_LOAD_CONCURRENCY being too low for how many
// cards a big jump reveals at once) vs loadMs (time from img.src assignment
// to settling, which points at slow individual loads -- e.g. disk contention
// with the background scan -- regardless of the concurrency cap). Batched
// the same way as the counters above.
let coverTimings = [];
let coverTimingFlushTimer = null;
function percentile(sortedValues, p) {
  if (!sortedValues.length) return 0;
  return sortedValues[Math.min(sortedValues.length - 1, Math.floor(sortedValues.length * p))];
}
function reportCoverTiming(queueWaitMs, loadMs) {
  coverTimings.push({ queueWaitMs, loadMs });
  if (coverTimingFlushTimer) return;
  coverTimingFlushTimer = setTimeout(() => {
    const timings = coverTimings;
    coverTimings = [];
    coverTimingFlushTimer = null;
    const waits = timings.map((t) => t.queueWaitMs).sort((a, b) => a - b);
    const loads = timings.map((t) => t.loadMs).sort((a, b) => a - b);
    const avg = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;
    window.api.reportJank?.({
      kind: 'cover-timing',
      count: timings.length,
      queueAvgMs: avg(waits), queueMaxMs: waits[waits.length - 1], queueP90Ms: percentile(waits, 0.9),
      loadAvgMs: avg(loads), loadMaxMs: loads[loads.length - 1], loadP90Ms: percentile(loads, 0.9),
    });
  }, 2000);
}

// An image that already started loading (activeCoverLoads incremented) can
// have its card scroll out of the cached/buffered range before it finishes --
// unlike the queued-but-not-yet-started case above (isConnected guard), the
// only way this concurrency slot ever comes back is the img's own 'load' or
// 'error' event, and there's no guarantee the browser fires either once the
// element is disconnected mid-request. Left unbounded, enough of these during
// one big scrollbar drag can leak every one of the 6 slots, permanently
// wedging the whole queue for the rest of the session (covers below that
// point never load again, but never show an error either -- exactly what
// they'd look like if this were happening). This timeout guarantees forward
// progress regardless of the exact browser behavior behind the leak.
const STUCK_LOAD_TIMEOUT_MS = 8000;

function pumpCoverLoadQueue() {
  while (activeCoverLoads < COVER_LOAD_CONCURRENCY && coverLoadQueue.length) {
    const { img, url, placeholderOpts, queuedAt } = coverLoadQueue.shift();
    // The card this belonged to may have already scrolled back out of the
    // window and been dropped (a fast, repeated drag can discard cards
    // faster than their images finish loading) -- skip it rather than
    // spend a concurrency slot on an image nobody can see, which would
    // just delay whatever IS currently on screen behind it.
    if (!img.isConnected) { reportCoverDrop(); continue; }
    activeCoverLoads += 1;
    const queueWaitMs = performance.now() - queuedAt;
    const loadStartedAt = performance.now();
    let settled = false;
    const release = () => {
      if (settled) return;
      settled = true;
      clearTimeout(stuckTimer);
      reportCoverTiming(queueWaitMs, performance.now() - loadStartedAt);
      activeCoverLoads -= 1;
      pumpCoverLoadQueue();
    };
    const stuckTimer = setTimeout(() => {
      if (settled) return;
      reportCoverStuck();
      release();
    }, STUCK_LOAD_TIMEOUT_MS);
    img.addEventListener('load', () => { img.classList.add('cover-loaded'); release(); }, { once: true });
    // A genuine failure (e.g. a stale DB cover path whose file no longer
    // exists) must stay visible, not disappear into the same invisible state
    // as "still queued" -- swapping in the normal "no cover" placeholder
    // makes it read as an honest, deliberate state instead of a silent bug.
    img.addEventListener('error', () => {
      if (img.isConnected) img.replaceWith(buildCoverPlaceholder(placeholderOpts));
      release();
    }, { once: true });
    img.src = url;
  }
}

/** Queues a cover image load instead of assigning `img.src` directly -- see COVER_LOAD_CONCURRENCY above. */
let coverPumpScheduled = false;
function queueCoverLoad(img, url, placeholderOpts) {
  coverLoadQueue.push({ img, url, placeholderOpts, queuedAt: performance.now() });
  // Cards are built (and queueCoverLoad called) before the caller inserts
  // them into the document -- pumping synchronously here would see every
  // img as disconnected and drop them all via the isConnected guard above.
  // Defer to the next frame so DOM insertion (e.g. replaceChildren) has
  // already happened by the time we check.
  if (coverPumpScheduled) return;
  coverPumpScheduled = true;
  requestAnimationFrame(() => {
    coverPumpScheduled = false;
    pumpCoverLoadQueue();
  });
}

/** The "no cover" placeholder -- also used when a queued cover load genuinely fails (see pumpCoverLoadQueue). */
function buildCoverPlaceholder({ className = 'placeholder', icon = 'icon-headphones' } = {}) {
  const ph = document.createElement('div');
  ph.className = className;
  ph.innerHTML = `<svg class="icon" aria-hidden="true"><use href="#${icon}"></use></svg>`;
  return ph;
}

function buildCard(book, { badge, delegate } = {}) {
  const saved = state.progress[book.id];
  // A finished book always reads as a full bar, even if it was marked finished
  // manually (e.g. "finished elsewhere") with little or no listening position
  // actually recorded here — showing a near-empty bar for a "Finished" book
  // would look like a bug.
  const pct = isFinished(saved)
    ? 100
    : (saved && book.duration ? Math.min(100, (saved.position / book.duration) * 100) : 0);

  const card = document.createElement('div');
  card.className = 'card';
  card.tabIndex = 0;
  card.setAttribute('role', 'button');

  const art = document.createElement('div');
  art.className = 'card-art';
  if (book.coverUrl) {
    const img = document.createElement('img');
    img.alt = `${book.title} cover`;
    img.loading = 'lazy';
    queueCoverLoad(img, book.coverThumbUrl || book.coverUrl);
    art.append(img);
  } else {
    art.append(buildCoverPlaceholder());
  }
  if (badge) {
    const b = document.createElement('div');
    b.className = 'card-badge';
    b.textContent = badge;
    art.append(b);
  }
  if (isRecentlyAdded(book)) {
    const n = document.createElement('div');
    n.className = 'new-badge';
    n.textContent = 'NEW';
    art.append(n);
  }
  if (book.hasEbook) {
    const eb = document.createElement('div');
    eb.className = 'ebook-badge';
    eb.title = 'Ebook available — Read along from the book view';
    eb.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#icon-book-open"></use></svg>';
    art.append(eb);
  }
  if (book.fullCast) {
    const fc = document.createElement('div');
    fc.className = 'full-cast-badge';
    fc.textContent = 'FULL CAST';
    fc.title = 'Full-cast/dramatized production, not a single narrator';
    art.append(fc);
  }
  if (book.isAudibleOrigin) {
    const ab = document.createElement('div');
    ab.className = 'audible-badge';
    ab.textContent = 'AUDIBLE';
    ab.title = 'Decrypted from an Audible .aax file';
    art.append(ab);
  }
  if (pct > 0) {
    const bar = document.createElement('div');
    bar.className = 'card-bar';
    const fill = document.createElement('span');
    fill.style.width = `${pct}%`;
    bar.append(fill);
    art.append(bar);
  }

  const title = document.createElement('div');
  title.className = 'card-title';
  title.textContent = book.title;

  const author = document.createElement('div');
  author.className = 'card-author';
  author.textContent = book.author;
  // Inline in the author line rather than a cover badge: all four cover
  // corners are already spoken for, and the author line is fixed-height
  // (min-height + 2-line clamp), so this can't change card height — which
  // the virtualized grid measures once and assumes is uniform.
  const problem = readProblemText(book);
  if (problem) {
    const warn = document.createElement('span');
    warn.className = 'card-problem';
    warn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#icon-alert"></use></svg>';
    author.prepend(warn);
  }

  card.append(art, title, author);
  // Titles/authors are clamped to 2 lines and often longer than that in a
  // real library (box sets, subtitles) — a native tooltip is the only way to
  // read the rest without opening the book.
  card.title = `${book.title} — ${book.author}${problem ? `\n⚠ ${problem}` : ''}`;
  card.dataset.bookId = book.id;
  // The main grid can hold thousands of these; it wires one delegated pair of
  // listeners instead (see the el.grid listeners below `appendGridPage`) and
  // opts out here via `delegate`. The continue-listening shelf and series view
  // stay small (bounded to 15 / one series), so per-card listeners there are
  // fine as-is.
  if (!delegate) {
    card.addEventListener('click', () => openBook(book.id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openBook(book.id); }
    });
  }
  return card;
}

/** Where a book sits in its lifecycle, from saved progress. */
/** True/false auto-computed from listening position, unless manually overridden. */
function isFinished(p) {
  return (p?.finishedOverride ?? p?.finished) || false;
}

function bookStatus(bookId) {
  const p = state.progress[bookId];
  if (!p) return 'new';
  if (isFinished(p)) return 'finished';
  if (p.position > 30) return 'progress';
  return 'new';
}

function matchesFilter(book) {
  switch (state.filter) {
    case 'progress': return bookStatus(book.id) === 'progress';
    case 'finished': return bookStatus(book.id) === 'finished';
    case 'new': return bookStatus(book.id) === 'new';
    case 'ebook': return Boolean(book.hasEbook);
    case 'fullcast': return Boolean(book.fullCast);
    case 'problems': return hasReadProblem(book);
    default: return true;
  }
}

function hasReadProblem(book) {
  return Boolean(book?.tagsFailed || book?.detailFailed);
}

/**
 * Plain-language explanation of a scan read failure (tagsFailed /
 * detailFailed, see toClientBook) — without it a tagsFailed book just reads
 * "Unknown author" with nothing saying why. Null when there's nothing wrong.
 */
function readProblemText(book) {
  if (book?.tagsFailed && book?.detailFailed) return "This file's tags, cover and chapters couldn't be read.";
  if (book?.tagsFailed) return "This file's tags couldn't be read, so its title and author may be guesses from the file name.";
  if (book?.detailFailed) return "This file's cover and chapters couldn't be read.";
  return null;
}

/**
 * Shows the "Read problems" tab only while at least one book has one — an
 * always-visible tab that's empty for almost every library would just be
 * noise. If it disappears while selected (a retry fixed everything), fall
 * back to All rather than leaving an empty grid behind a hidden tab.
 */
function updateReadProblemsUI() {
  const count = state.books.reduce((n, b) => n + (hasReadProblem(b) ? 1 : 0), 0);
  el.problemsFilterTab.classList.toggle('hidden', count === 0);
  el.problemsFilterTab.textContent = count ? `Read problems (${count.toLocaleString()})` : 'Read problems';
  if (!count && state.filter === 'problems') {
    state.filter = 'all';
    for (const t of el.filterTabs.querySelectorAll('.filter-tab')) {
      t.classList.toggle('active', t.dataset.filter === 'all');
    }
  }
  return count;
}

/** A separate, independent dimension from matchesFilter — a book must pass both. */
function matchesGenre(book) {
  if (!state.genreFilter) return true;
  const target = state.genreFilter.toLowerCase();
  return (book.genres ?? []).some((g) => g.toLowerCase() === target);
}

/**
 * Rebuilds the genre dropdown's options from whatever's actually in the
 * library right now — genres aren't a fixed list like sort modes, they
 * depend entirely on what the scanned files' tags contain. Case-
 * insensitively deduped across books (same convention parse-core.js's
 * cleanGenres uses within one book), keeping whichever casing was seen
 * first. The whole control hides when no book has any genre tag at all,
 * rather than showing a dropdown with nothing but "All genres" in it.
 */
function updateGenreFilterOptions() {
  const seen = new Map(); // lowercase -> first-seen display casing
  for (const book of state.books) {
    for (const g of book.genres ?? []) {
      const key = g.toLowerCase();
      if (!seen.has(key)) seen.set(key, g);
    }
  }
  const genres = [...seen.values()].sort((a, b) => a.localeCompare(b));

  el.genreFilterLabel.classList.toggle('hidden', genres.length === 0);
  if (!genres.length) return;

  el.genreSelect.replaceChildren();
  const allOpt = document.createElement('option');
  allOpt.value = '';
  allOpt.textContent = 'All genres';
  el.genreSelect.append(allOpt);
  for (const g of genres) {
    const opt = document.createElement('option');
    opt.value = g;
    opt.textContent = g;
    el.genreSelect.append(opt);
  }

  // Keep the current selection if a matching genre still exists (a rescan
  // can change casing/spelling); otherwise fall back to "All genres" rather
  // than silently filtering to a genre string that no longer exists.
  const current = state.genreFilter;
  const stillValid = current && genres.find((g) => g.toLowerCase() === current.toLowerCase());
  state.genreFilter = stillValid || '';
  el.genreSelect.value = state.genreFilter;
}

const byAuthor = (a, b) => a.author.localeCompare(b.author) || a.title.localeCompare(b.title);

/** Sort a copy of `books` by the current sort mode. */
function sortBooks(books) {
  const list = [...books];
  switch (state.sort) {
    case 'title':
      return list.sort((a, b) => a.title.localeCompare(b.title));
    case 'added':
      return list.sort((a, b) => (b.mtimeMs || 0) - (a.mtimeMs || 0) || byAuthor(a, b));
    case 'played':
      return list.sort((a, b) =>
        (state.progress[b.id]?.updatedAt ?? 0) - (state.progress[a.id]?.updatedAt ?? 0) || byAuthor(a, b));
    case 'longest':
      return list.sort((a, b) => (b.duration || 0) - (a.duration || 0));
    case 'shortest':
      return list.sort((a, b) => (a.duration || 0) - (b.duration || 0));
    default: // author
      return list.sort(byAuthor);
  }
}

/** Render the whole library view: Continue-listening shelf, toolbar, grid. */
function renderLibrary() {
  renderContinueShelf();
  renderGrid();
}

/* ---------------- library folders ---------------- */

/** Trim a long path to its tail so the popover shows the meaningful part. */
function shortenPath(p, max = 46) {
  if (p.length <= max) return p;
  return `…${p.slice(-(max - 1))}`;
}

function renderFoldersMenu() {
  el.foldersList.replaceChildren();

  if (!state.folders.length) {
    const li = document.createElement('li');
    li.className = 'folders-empty';
    li.textContent = 'No folders added yet.';
    el.foldersList.append(li);
    return;
  }

  for (const folder of state.folders) {
    const li = document.createElement('li');
    li.className = 'folder-row';

    const info = document.createElement('div');
    info.className = 'folder-info';
    const pathEl = document.createElement('div');
    pathEl.className = 'folder-path';
    pathEl.textContent = shortenPath(folder);
    pathEl.title = folder;
    const count = document.createElement('div');
    count.className = 'folder-count';
    const n = state.folderCounts[folder] ?? 0;
    count.textContent = `${n.toLocaleString()} book${n === 1 ? '' : 's'}`;
    info.append(pathEl, count);

    const remove = document.createElement('button');
    remove.className = 'folder-remove';
    remove.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#icon-x"></use></svg>';
    remove.title = 'Remove this folder from the library';
    remove.setAttribute('aria-label', `Remove ${folder}`);
    remove.addEventListener('click', () => removeFolder(folder, n));

    li.append(info, remove);
    el.foldersList.append(li);
  }

  // Failed reads are never retried automatically (a genuinely broken file
  // would otherwise be re-parsed on every launch), so this is where the user
  // can ask again — e.g. after fixing a file or reconnecting a flaky drive.
  const problemCount = state.books.reduce((n, b) => n + (hasReadProblem(b) ? 1 : 0), 0);
  if (problemCount) {
    const li = document.createElement('li');
    li.className = 'folders-problems';
    const text = document.createElement('div');
    text.className = 'folders-problems-text';
    text.textContent = `${problemCount.toLocaleString()} book${problemCount === 1 ? '' : 's'} couldn't be read fully.`;
    const retry = document.createElement('button');
    retry.className = 'btn folders-retry';
    retry.textContent = 'Retry books with read problems';
    retry.disabled = lastScanProgress.scanning;
    retry.addEventListener('click', async () => {
      retry.disabled = true;
      const result = await window.api.retryFailedBooks().catch((err) => ({ ok: false, error: err.message }));
      if (!result.ok) {
        showToast(result.error || 'Could not retry those books.');
        retry.disabled = false;
        return;
      }
      showToast(`Retrying ${result.count.toLocaleString()} book${result.count === 1 ? '' : 's'}…`);
    });
    li.append(text, retry);
    el.foldersList.append(li);
  }
}

async function removeFolder(folder, bookCount) {
  // Removing a folder can silently drop hundreds of books in one click, unlike
  // most other actions in the app — worth a native confirm even before the
  // general confirm-before-destructive-action treatment lands.
  const msg = bookCount
    ? `Remove this folder from your library?\n\n${folder}\n\nThis removes ${bookCount.toLocaleString()} book${bookCount === 1 ? '' : 's'} from Midnight Athenaeum. The files on disk are not touched.`
    : `Remove this folder from your library?\n\n${folder}`;
  if (!window.confirm(msg)) return;

  try {
    const next = await window.api.removeFolder(folder);
    applyState(next);
    renderFoldersMenu();
  } catch (err) {
    reportFolderError('remove that folder', err);
  }
}

function openFoldersMenu(open) {
  el.foldersMenu.classList.toggle('hidden', !open);
  el.foldersBtn.setAttribute('aria-expanded', String(open));
  if (open) renderFoldersMenu();
}

el.foldersBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  closeDropdowns();
  openFoldersMenu(el.foldersMenu.classList.contains('hidden'));
});
document.addEventListener('click', (e) => {
  if (!el.folders?.contains(e.target)) openFoldersMenu(false);
});

// Library tools that used to live only in the app menu (and Rescan, which
// used to be its own topbar button). Close the Library menu first so the
// modal or scan status isn't covered by it.
el.findDuplicatesBtn.addEventListener('click', () => { openFoldersMenu(false); openDuplicatesModal(); });
el.reorganizeBtn.addEventListener('click', () => { openFoldersMenu(false); openReorganizeModal(); });
el.rescanBtn.addEventListener('click', () => openFoldersMenu(false));

/* ---------------- dropdown menus (Settings, book "More actions") ---------------- */

/**
 * A popup menu anchored to a button. The menu closes (capture phase, so
 * before the item's own handler runs, which may open a confirm dialog or a
 * modal) when an item is clicked, unless the item matches `keepOpenOn`.
 * Outside clicks, Escape and opening another menu also close it, and the
 * arrow keys move between visible items.
 */
const dropdowns = [];

function setupDropdown(button, menu, { keepOpenOn } = {}) {
  const dd = {
    button,
    menu,
    isOpen: () => !menu.classList.contains('hidden'),
    open(next) {
      if (next) {
        dropdowns.forEach((d) => { if (d !== dd) d.open(false); });
        openFoldersMenu(false);
      }
      menu.classList.toggle('hidden', !next);
      button.setAttribute('aria-expanded', String(next));
      if (next) menuFocusables(menu)[0]?.focus();
    },
  };
  button.addEventListener('click', () => dd.open(!dd.isOpen()));
  menu.addEventListener('click', (e) => {
    const item = e.target.closest('.menu-item');
    if (!item || (keepOpenOn && item.matches(keepOpenOn))) return;
    dd.open(false);
    button.focus();
  }, true);
  menu.addEventListener('keydown', (e) => {
    if ((e.key !== 'ArrowDown' && e.key !== 'ArrowUp') || e.target.matches('select')) return;
    e.preventDefault();
    const items = menuFocusables(menu);
    const i = items.indexOf(document.activeElement);
    items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus();
  });
  dropdowns.push(dd);
  return dd;
}

function menuFocusables(menu) {
  return [...menu.querySelectorAll('.menu-item, select')]
    .filter((x) => !x.disabled && x.offsetParent !== null);
}

function closeDropdowns() {
  dropdowns.forEach((d) => d.open(false));
}

document.addEventListener('click', (e) => {
  if (dropdowns.some((d) => d.menu.contains(e.target) || d.button.contains(e.target))) return;
  closeDropdowns();
});

setupDropdown(el.settingsBtn, el.settingsMenu, { keepOpenOn: '#discordBtn' });
setupDropdown(el.bookMoreBtn, el.bookMoreMenu);

/** Books you're partway through, most-recently-played first. */
function renderContinueShelf() {
  const query = el.search.value.trim().toLowerCase();
  // The shelf is a shortcut to "what I'm on"; hide it while searching/filtering.
  const show = !query && state.filter === 'all';

  const inProgress = show
    ? state.books
        .filter((b) => bookStatus(b.id) === 'progress')
        .sort((a, b) => (state.progress[b.id]?.updatedAt ?? 0) - (state.progress[a.id]?.updatedAt ?? 0))
        .slice(0, 15)
    : [];

  el.continueSection.classList.toggle('hidden', inProgress.length === 0);
  el.continueRow.replaceChildren();
  for (const book of inProgress) el.continueRow.append(buildCard(book));
  // The row's box often keeps its size when the card count changes, so the
  // ResizeObserver below won't fire; refresh the arrows here too.
  updateShelfNav();
}

/* Shelf scrolling: arrow buttons + edge fades instead of a scrollbar. */
function shelfOverflow() {
  const r = el.continueRow;
  const max = r.scrollWidth - r.clientWidth;
  return { overflows: max > 1, atStart: r.scrollLeft <= 1, atEnd: r.scrollLeft >= max - 1 };
}

function updateShelfNav() {
  const { overflows, atStart, atEnd } = shelfOverflow();
  el.continueNav.classList.toggle('hidden', !overflows);
  // aria-disabled rather than disabled: a focused button that becomes
  // disabled drops keyboard focus to <body> at the end of the row.
  el.continuePrev.setAttribute('aria-disabled', String(!overflows || atStart));
  el.continueNext.setAttribute('aria-disabled', String(!overflows || atEnd));
  if (!overflows && el.continueNav.contains(document.activeElement)) {
    el.continueRow.querySelector('.card')?.focus();
  }
  el.continueRow.classList.toggle('fade-start', overflows && !atStart);
  el.continueRow.classList.toggle('fade-end', overflows && !atEnd);
}

function scrollShelf(direction) {
  const btn = direction < 0 ? el.continuePrev : el.continueNext;
  if (btn.getAttribute('aria-disabled') === 'true') return;
  const r = el.continueRow;
  const card = r.firstElementChild;
  const stride = card ? card.offsetWidth + (parseFloat(getComputedStyle(r).columnGap) || 0) : 0;
  const step = Math.max(stride, r.clientWidth - stride);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  r.scrollBy({ left: direction * step, behavior: reduce ? 'auto' : 'smooth' });
}

el.continuePrev.addEventListener('click', () => scrollShelf(-1));
el.continueNext.addEventListener('click', () => scrollShelf(1));
el.continueRow.addEventListener('scroll', updateShelfNav, { passive: true });
new ResizeObserver(updateShelfNav).observe(el.continueRow);
// A vertical wheel scrolls the shelf sideways until it reaches the end in
// that direction; from there the page scrolls as normal.
el.continueRow.addEventListener('wheel', (e) => {
  if (e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
  const { overflows, atStart, atEnd } = shelfOverflow();
  if (!overflows || (e.deltaY > 0 && atEnd) || (e.deltaY < 0 && atStart)) return;
  el.continueRow.scrollLeft += e.deltaY;
  e.preventDefault();
}, { passive: false });

/** A tile standing in for a whole series; opens the series view on click. */
function buildSeriesTile(group, { delegate } = {}) {
  const first = group.volumes.find((v) => v.book.coverUrl) ?? group.volumes[0];

  const card = document.createElement('div');
  card.className = 'card series-card';
  card.tabIndex = 0;
  card.setAttribute('role', 'button');

  const art = document.createElement('div');
  art.className = 'series-art';
  if (first.book.coverUrl) {
    const img = document.createElement('img');
    img.className = 'series-cover';
    img.alt = `${group.name} series`;
    img.loading = 'lazy';
    const placeholderOpts = { className: 'series-cover placeholder', icon: 'icon-book-open' };
    queueCoverLoad(img, first.book.coverThumbUrl || first.book.coverUrl, placeholderOpts);
    art.append(img);
  } else {
    art.append(buildCoverPlaceholder({ className: 'series-cover placeholder', icon: 'icon-book-open' }));
  }
  const badge = document.createElement('div');
  badge.className = 'series-badge';
  badge.textContent = `${group.volumes.length}`;
  art.append(badge);

  // A NEW volume added to a series you already own is exactly the kind of
  // library growth this badge exists for — without this, grouping series
  // (which hides individual volumes behind the tile) would make the badge
  // invisible for most of a library that uses that view.
  if (group.volumes.some((v) => isRecentlyAdded(v.book))) {
    const n = document.createElement('div');
    n.className = 'new-badge new-badge-series';
    n.textContent = 'NEW';
    art.append(n);
  }

  const title = document.createElement('div');
  title.className = 'card-title';
  title.textContent = group.name;

  const author = document.createElement('div');
  author.className = 'card-author';
  author.textContent = group.author;

  card.append(art, title, author);
  card.title = `${group.name} — ${group.author} (${group.volumes.length} books)`;
  card.dataset.seriesKey = group.key;
  if (!delegate) {
    card.addEventListener('click', () => openSeries(group));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openSeries(group); }
    });
  }
  return card;
}

/**
 * A 10k-book library is far too many cards to put in the DOM at once (it costs
 * ~2 GB). `#grid` stays a real CSS Grid (so the browser's own `auto-fill`
 * column layout keeps doing the work), but only ever holds the current
 * scroll window's worth of cards -- two sibling spacer divs
 * (gridTopSpacer/gridBottomSpacer) reserve scroll space for the hidden rows
 * above/below, sized from measurements taken off a real rendered card (see
 * measureGridMetrics), never approximated from CSS constants.
 */
function renderGrid() {
  const query = el.search.value.trim().toLowerCase();
  const matched = state.books.filter((b) => {
    if (!matchesFilter(b)) return false;
    if (!matchesGenre(b)) return false;
    if (!query) return true;
    return b.title.toLowerCase().includes(query) || b.author.toLowerCase().includes(query)
      || (b.genres ?? []).some((g) => g.toLowerCase().includes(query));
  });
  state.filtered = sortBooks(matched);

  state.displayItems = state.groupSeries
    ? buildDisplayItems(state.filtered)
    : state.filtered.map((book) => ({ type: 'book', book }));

  // Looked up by the grid's delegated click/keydown handler (below), since
  // series cards there carry only a data-series-key, not the group object.
  state.seriesByKey = new Map(
    state.displayItems.filter((i) => i.type === 'series').map((i) => [i.series.key, i.series]),
  );

  const seriesCount = state.displayItems.filter((i) => i.type === 'series').length;

  el.emptyState.classList.toggle('hidden', state.books.length > 0);
  el.libraryToolbar.classList.toggle('hidden', state.books.length === 0);
  el.filterCount.textContent = seriesCount
    ? `${state.filtered.length.toLocaleString()} books · ${seriesCount} series`
    : `${state.filtered.length.toLocaleString()} book${state.filtered.length === 1 ? '' : 's'}`;

  remeasureAndRewindow();
}

function buildGridItemCard(item) {
  return item.type === 'series'
    ? buildSeriesTile(item.series, { delegate: true })
    : buildCard(item.book, { delegate: true });
}

/**
 * Column count and row height, read back from a real rendered card rather
 * than computed from CSS constants -- this must stay pixel-exact with
 * whatever the browser's own `auto-fill` grid algorithm actually produced,
 * which hand-rolled math could silently drift from (e.g. if the CSS ever
 * changes). Returns false (leaving state.gridMetrics untouched) if there's
 * nothing to measure yet.
 */
function measureGridMetrics() {
  const probe = el.grid.querySelector('.card');
  if (!probe) return false;

  const cols = getComputedStyle(el.grid).gridTemplateColumns.split(' ').length;
  const rowGap = parseFloat(getComputedStyle(el.grid).rowGap) || 0;
  const cardHeight = probe.getBoundingClientRect().height;
  if (!cols || !cardHeight) return false;

  // The top spacer's own top edge -- not #grid's -- is the stable reference
  // for "where row 0 starts": #grid's position shifts as the top spacer's
  // height changes (that's the whole mechanism), but whatever sits above the
  // spacer (toolbar, continue shelf) is fixed for this render pass.
  const gridStartY = el.gridTopSpacer.getBoundingClientRect().top
    - el.main.getBoundingClientRect().top + el.main.scrollTop;

  state.gridMetrics = { columns: cols, rowHeight: cardHeight + rowGap, gridStartY };
  return true;
}

/** The [start,end) item-index range that should be rendered for the current scroll position, given the last-measured metrics. */
function computeGridWindow() {
  const { columns, rowHeight, gridStartY } = state.gridMetrics;
  const total = state.displayItems.length;
  const totalRows = Math.ceil(total / columns);

  const scrolledIntoGrid = Math.max(0, el.main.scrollTop - gridStartY);
  const firstVisibleRow = Math.floor(scrolledIntoGrid / rowHeight);
  const viewportRows = Math.max(1, Math.ceil(el.main.clientHeight / rowHeight));
  const bufferRows = viewportRows; // ~one extra screen's worth above and below

  const startRow = Math.max(0, firstVisibleRow - bufferRows);
  const endRow = Math.min(totalRows, firstVisibleRow + viewportRows + bufferRows);

  return { start: startRow * columns, end: Math.min(total, endRow * columns) };
}

// item index -> { node, item }. Entries are validated by identity (see
// sameItem/getOrBuildNode below) rather than blown away wholesale on every
// remeasureAndRewindow() -- a background detail/thumbnail fill (patchBooks)
// calls renderLibrary() every ~25 books or ~1s while the grid is visible,
// which used to clear this cache and rebuild every visible card each time.
// That tore down in-flight cover loads before the (now-throttled, 6-at-a-time)
// queue could finish them, so covers could flicker back to unloaded on a
// large library mid-fill even though nothing about those specific books
// changed. Comparing by the underlying book/series reference (which patchBooks
// only replaces for the books it actually patched) lets untouched cards keep
// their existing node -- and their already-loaded or in-flight <img> -- while
// still rebuilding whichever handful of cards really did change.
let gridNodeCache = new Map();

/** True if two displayItems entries refer to the same underlying book/series. */
function sameItem(a, b) {
  if (!a || !b) return a === b;
  if (a.type !== b.type) return false;
  return a.type === 'series' ? a.series === b.series : a.book === b.book;
}

/** Returns the cached node for displayItems[i] if it's still valid, else builds and caches a fresh one. */
function getOrBuildNode(i) {
  const item = state.displayItems[i];
  const cached = gridNodeCache.get(i);
  if (cached && sameItem(cached.item, item)) return cached.node;
  const node = buildGridItemCard(item);
  gridNodeCache.set(i, { node, item });
  return node;
}

/**
 * Replaces #grid's children with exactly the given item range and resizes
 * both spacers to match -- a no-op if that range is already what's rendered.
 * Reuses existing DOM nodes for indices that were already rendered (from
 * gridNodeCache) rather than rebuilding everything on every call: with a
 * buffer as large as computeGridWindow's, consecutive scroll frames share
 * most of their range, and rebuilding cards wholesale on every frame was
 * forcing already-decoded cover images to reload/redecode from scratch on
 * every scroll tick -- visible as covers "popping in" slowly while
 * scrolling, since a card that never left the window still got torn down
 * and recreated anyway.
 * Note: a card that's Tab-focused and then scrolled far away (via mouse
 * wheel, not Tab itself) can be removed from the DOM here, dropping focus to
 * document.body -- an accepted trade-off of any virtualized list, not
 * something this deliberately preserves.
 */
function renderGridWindow(range) {
  if (range.start === state.gridWindow.start && range.end === state.gridWindow.end) return;

  const nodes = [];
  for (let i = range.start; i < range.end; i += 1) {
    nodes.push(getOrBuildNode(i));
  }
  // Drop cache entries that fell out of the window so it doesn't grow
  // unbounded as the user scrolls through a large library.
  for (const key of gridNodeCache.keys()) {
    if (key < range.start || key >= range.end) gridNodeCache.delete(key);
  }

  // Re-using existing element objects here (not rebuilding them) is what
  // makes this a cheap reorder/move for the browser instead of a
  // destroy-and-recreate -- an element passed to replaceChildren that's
  // already in the document keeps its state (a decoded <img>, in particular)
  // rather than being torn down.
  el.grid.replaceChildren(...nodes);
  state.gridWindow = range;

  const { columns, rowHeight } = state.gridMetrics;
  const totalRows = Math.ceil(state.displayItems.length / columns);
  const rowsAbove = Math.floor(range.start / columns);
  const rowsBelow = Math.max(0, totalRows - Math.ceil(range.end / columns));
  el.gridTopSpacer.style.height = `${rowsAbove * rowHeight}px`;
  el.gridBottomSpacer.style.height = `${rowsBelow * rowHeight}px`;
}

/**
 * Full remeasure + rewindow -- called after anything that changes
 * displayItems (renderGrid) or the grid's width (resize). Measuring needs a
 * real rendered card; deciding what to render needs measurements, so this
 * always renders a small provisional batch of the *current* displayItems
 * first purely so there's something real to measure, then immediately
 * corrects to the real computed window. The provisional batch goes through
 * getOrBuildNode (not a fresh build) so a card whose underlying book/series
 * is unchanged since the last render keeps its existing node instead of
 * being torn down -- getOrBuildNode's type check (sameItem) still rebuilds
 * when a slot's content genuinely changed (e.g. series tiles left over from
 * a different render, which carry a different `.card-title` margin-top than
 * book cards -- see styles.css), so this can't silently bake a wrong row
 * height into gridMetrics before the new content is even rendered.
 */
function remeasureAndRewindow() {
  if (!state.displayItems.length) {
    gridNodeCache.clear();
    el.grid.replaceChildren();
    el.gridTopSpacer.style.height = '0px';
    el.gridBottomSpacer.style.height = '0px';
    state.gridWindow = { start: -1, end: -1 };
    state.gridMetrics = { columns: 0, rowHeight: 0, gridStartY: 0 };
    return;
  }

  const frag = document.createDocumentFragment();
  const provisional = Math.min(24, state.displayItems.length);
  for (let i = 0; i < provisional; i += 1) {
    frag.append(getOrBuildNode(i)); // cached in gridNodeCache so renderGridWindow below can reuse these
  }
  el.grid.replaceChildren(frag);

  if (!measureGridMetrics()) return; // nothing renderable to measure against (shouldn't happen given the guard above)

  // Force renderGridWindow to actually re-render even if the computed range
  // numerically matches the previous one -- metrics may have just changed
  // (e.g. a resize), which the range-equality check alone can't detect.
  state.gridWindow = { start: -1, end: -1 };
  renderGridWindow(computeGridWindow());
}

/**
 * One delegated click/keydown pair for the whole main grid, instead of a
 * listener per card — el.grid's own children get replaced on every
 * renderGrid(), but the container itself (and these listeners) persist for
 * the app's lifetime, so listener count stays flat no matter how many
 * thousands of cards have scrolled through.
 */
function activateGridCard(card) {
  if (card.dataset.seriesKey) {
    const group = state.seriesByKey.get(card.dataset.seriesKey);
    if (group) openSeries(group);
    return;
  }
  if (card.dataset.bookId) openBook(card.dataset.bookId);
}
el.grid.addEventListener('click', (e) => {
  const card = e.target.closest('.card');
  if (card && el.grid.contains(card)) activateGridCard(card);
});
el.grid.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const card = e.target.closest('.card');
  if (!card || !el.grid.contains(card)) return;
  e.preventDefault();
  activateGridCard(card);
});

// Registered once, for the app's lifetime -- rAF-throttled so recomputing
// the visible window happens at most once per frame regardless of how fast
// raw scroll events fire, and reuses the metrics measured by the last
// remeasureAndRewindow() rather than touching the DOM on every frame.
el.main.addEventListener('scroll', () => {
  if (gridScrollScheduled) return;
  gridScrollScheduled = true;
  requestAnimationFrame(() => {
    const now = performance.now();
    gridScrollScheduled = false;
    if (!state.gridMetrics.rowHeight) return;
    renderGridWindow(computeGridWindow());

    // Time SINCE THE PREVIOUS scroll-triggered frame, not how long this
    // frame's own render work took. Those are different things: a fast
    // 5ms render every 200ms is still a choppy ~5fps update rate, and
    // measuring only the work-inside-one-frame (the original version of
    // this code) would call that fine. Inter-frame gap is what visual
    // smoothness during a drag actually depends on -- it also folds in
    // anything happening between frames that isn't this function's own
    // work (raw input delivery, compositor backlog, anything), which a
    // pure work-duration measurement would never see at all.
    const gap = scrollBurstLastFrame ? now - scrollBurstLastFrame : 0;
    if (scrollBurstLastFrame && now - scrollBurstLastFrame < 500) {
      scrollBurstFrameTimes.push(gap);
    } else {
      scrollBurstFrameTimes = [];
    }
    scrollBurstLastFrame = now;
    clearTimeout(scrollBurstFinalizeTimer);
    scrollBurstFinalizeTimer = setTimeout(() => {
      const times = scrollBurstFrameTimes;
      scrollBurstFrameTimes = [];
      if (times.length < 3) return; // too short a burst to mean anything
      const avg = times.reduce((a, b) => a + b, 0) / times.length;
      const max = Math.max(...times);
      // Always reported, not threshold-gated: a real user saw visual lag
      // that the previous (threshold-gated, wrong-metric) version of this
      // never logged at all. Better to see the real numbers from every
      // scroll burst -- including ones that "should" be fine -- than to
      // keep guessing where the alarm bar belongs.
      window.api.reportJank?.({
        kind: 'scroll-stutter',
        deltaMs: avg,
        maxMs: max,
        frameCount: times.length,
        view: 'library',
        visible: document.visibilityState,
        scrolling: true,
      });
    }, 400);
  });
});

// Column count depends on #main's width; nothing reacted to a window resize
// before this. Debounced so a live window drag doesn't thrash re-measurement.
gridResizeObserver = new ResizeObserver(() => {
  clearTimeout(gridResizeDebounce);
  gridResizeDebounce = setTimeout(remeasureAndRewindow, 150);
});
gridResizeObserver.observe(el.main);

/**
 * Live frame-pacing monitor: reports a real stall to diagnostic.log the
 * moment it happens, with what the app was doing at the time.
 *
 * PerformanceObserver('longtask') only sees the main thread's own JS
 * blocking, not stalls in compositing/paint/GPU work -- confirmed via a
 * synthetic worst-case test that showed near-2-second frame gaps with zero
 * longtask entries reported. requestAnimationFrame's own delivery timing
 * doesn't have that blind spot: if the compositor stalls, rAF is what's
 * late, regardless of why. Runs for the app's lifetime, not just during
 * known-heavy operations, since the whole point is not knowing in advance
 * when a real stall will happen. Threshold (150ms, ~9 dropped frames at
 * 60fps) is set well above ordinary scroll-frame cost so this stays silent
 * during normal use and only fires on something a user would actually
 * perceive as lag.
 */
const JANK_THRESHOLD_MS = 150;
// A gap past this is not a render stall by any realistic reading of that
// word -- rAF simply doesn't go quiet this long while the system is awake
// and the page is running. Seen in real use: a 221,697ms gap, almost
// certainly the machine sleeping (or the window hitting deep background
// throttling) with the app left open, then resuming exactly where it left
// off. Reporting that as "JANK 221697ms" is actively misleading in the log
// -- it reads like a catastrophic stall when it is really just time passing
// while nothing was happening. Logged as a distinct, clearly-labeled event
// instead of folded into the same jank bucket real stutter data lives in.
const LONG_GAP_MS = 5000;
let lastFrameTime = performance.now();

// Rolling ~2s window of heap-size samples, so a jank report can show what
// the heap was doing *during* the gap, not just at report time. Two real
// user sessions both showed a large `rss` drop lined up with a mid-playback
// jank -- circumstantial from the outside (main-process rss reflects a lot
// more than just JS heap), but directly checkable from here: if a major GC
// swept memory during the exact stall, heapBefore will be well above
// heapAfter. `performance.memory` is a non-standard but long-available
// Chromium API, no special permission needed.
const heapSamples = [];
function sampleHeap(now) {
  if (!performance.memory) return null;
  const mb = performance.memory.usedJSHeapSize / 1024 / 1024;
  heapSamples.push({ t: now, mb });
  while (heapSamples.length && now - heapSamples[0].t > 2000) heapSamples.shift();
  return mb;
}

function frameWatch(now) {
  const delta = now - lastFrameTime;
  lastFrameTime = now;
  const heapNowMB = sampleHeap(now);
  if (delta > LONG_GAP_MS) {
    window.api.reportJank?.({
      kind: 'long-gap',
      deltaMs: delta,
      visible: document.visibilityState,
    });
  } else if (delta > JANK_THRESHOLD_MS) {
    const view = !el.libraryView.classList.contains('hidden') ? 'library'
      : !el.bookView.classList.contains('hidden') ? 'book'
        : !el.seriesView.classList.contains('hidden') ? 'series'
          : !el.statsView.classList.contains('hidden') ? 'stats' : 'unknown';
    // Heap sample from closest to when the stall actually started (now -
    // delta), not "some time in the last 2s" -- a stale sample would blur
    // together GC activity that happened well before or after this
    // specific gap.
    const stallStart = now - delta;
    let before = null;
    for (const s of heapSamples) {
      if (s.t <= stallStart) before = s.mb;
      else break;
    }
    window.api.reportJank?.({
      deltaMs: delta,
      view,
      visible: document.visibilityState,
      scrolling: gridScrollScheduled,
      heapBeforeMB: before !== null ? Math.round(before) : null,
      heapAfterMB: heapNowMB !== null ? Math.round(heapNowMB) : null,
    });
  }
  requestAnimationFrame(frameWatch);
}
requestAnimationFrame(frameWatch);

/* ---------------- series view ---------------- */

/**
 * Toggles which top-level view section is visible, plus the shared
 * backBtn/viewTitle chrome around it. Extracted once a 4th near-identical
 * case (Stats) made the duplication -- previously inlined separately in
 * showLibrary()/openBook()/openSeries() -- worth collapsing into one place.
 * `title` is optional since openBook() sets viewTitle itself, from
 * renderBookHeader(), after this runs.
 */
function showView(name, { title, showBack = true } = {}) {
  el.libraryView.classList.toggle('hidden', name !== 'library');
  el.bookView.classList.toggle('hidden', name !== 'book');
  el.seriesView.classList.toggle('hidden', name !== 'series');
  el.statsView.classList.toggle('hidden', name !== 'stats');
  el.backBtn.classList.toggle('hidden', !showBack);
  if (title !== undefined) el.viewTitle.textContent = title;
}

function openSeries(group) {
  state.viewingSeries = group;
  showView('series', { title: group.name });
  el.main.scrollTop = 0;

  const hours = group.volumes.reduce((sum, v) => sum + (v.book.duration || 0), 0) / 3600;
  el.seriesTitle.textContent = group.name;
  el.seriesSub.textContent = `${group.author} · ${group.volumes.length} books · ${Math.round(hours)} hrs`;

  el.seriesGrid.replaceChildren();
  for (const v of group.volumes) {
    const card = buildCard(v.book, { badge: `#${v.index}` });
    // Runs after the card's own openBook() (which clears the flag), so opening a
    // volume returns here rather than to the library.
    card.addEventListener('click', () => { state.bookReturnsToSeries = group; });
    el.seriesGrid.append(card);
  }
}

/* ---------------- book view ---------------- */

function showLibrary() {
  state.current = null;
  state.viewingSeries = null;
  state.bookReturnsToSeries = null;
  showView('library', { title: 'Library', showBack: false });
  renderLibrary();
}

/** Back button: return to the series view if we came from one, else the library. */
function goBack() {
  if (!el.bookView.classList.contains('hidden') && state.bookReturnsToSeries) {
    openSeries(state.bookReturnsToSeries);
  } else {
    showLibrary();
  }
}

/* ---------------- stats view ---------------- */

/** Same local-calendar-date key format main.js's activityStore uses (src/main/main.js's localDateKey) — must match exactly, this is reading the same keys, not writing them. */
function localDateKeyClient(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function formatStatsDuration(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.round((totalSeconds % 3600) / 60);
  if (hours === 0) return `${minutes} min`;
  return minutes === 0 ? `${hours} hr` : `${hours} hr ${minutes} min`;
}

/**
 * Ranks authors/narrators by number of books actually engaged with (have
 * any saved progress at all) — a count, not time-weighted, since that's
 * fully answerable from data already sent to the renderer with no new
 * tracking; time-weighted ranking would need per-book time attribution,
 * which activityStore deliberately doesn't carry (see the plan's schema
 * rationale).
 */
function topBy(field, limit = 5) {
  const counts = new Map();
  for (const book of state.books) {
    // A full-cast production's "narrator" field is really a studio credit
    // (see parse-core.js's detectFullCast) — counting it here would be the
    // same misrepresentation renderBookHeader avoids for the book view.
    if (field === 'narrator' && book.fullCast) continue;
    const value = book[field];
    if (!value || !state.progress[book.id]) continue;
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit);
}

function buildStatsTopItem(name, count) {
  const li = document.createElement('li');
  li.className = 'stats-top-item';
  const nameEl = document.createElement('span');
  nameEl.textContent = name;
  const countEl = document.createElement('span');
  countEl.className = 'muted small';
  countEl.textContent = `${count} book${count === 1 ? '' : 's'}`;
  li.append(nameEl, countEl);
  return li;
}

/** Aggregates the day-map into the last `weeks` weeks' totals, oldest first, for the pace chart. */
function aggregateWeeks(activity, weeks = 12) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const buckets = [];
  for (let w = weeks - 1; w >= 0; w -= 1) {
    const weekStart = new Date(today);
    weekStart.setDate(weekStart.getDate() - (w * 7) - 6);
    const weekEnd = new Date(today);
    weekEnd.setDate(weekEnd.getDate() - (w * 7));
    let seconds = 0;
    for (const d = new Date(weekStart); d <= weekEnd; d.setDate(d.getDate() + 1)) {
      seconds += activity[localDateKeyClient(d)] ?? 0;
    }
    buckets.push({ start: weekStart, end: weekEnd, seconds });
  }
  return buckets;
}

const statsDateFmt = { month: 'short', day: 'numeric' };

/**
 * CSS-only bars (no canvas/chart library — none exists anywhere in this
 * renderer). Every bar carries a title/aria-label with its actual value, not
 * just relative height, and is tabIndex=0 so the same info reachable on
 * hover is reachable on keyboard focus too.
 */
function renderStatsChart(buckets) {
  el.statsChart.replaceChildren();
  const max = Math.max(1, ...buckets.map((b) => b.seconds));
  for (const bucket of buckets) {
    const bar = document.createElement('div');
    bar.className = 'stats-bar';
    bar.style.height = `${Math.max(2, Math.round((bucket.seconds / max) * 100))}%`;
    bar.tabIndex = 0;
    const label = `${bucket.start.toLocaleDateString(undefined, statsDateFmt)}–${bucket.end.toLocaleDateString(undefined, statsDateFmt)}: ${formatStatsDuration(bucket.seconds)}`;
    bar.title = label;
    bar.setAttribute('aria-label', label);
    el.statsChart.append(bar);
  }
}

async function showStats() {
  showView('stats', { title: 'Stats' });

  const { activity, streak } = await window.api.getStats();
  const totalSeconds = Object.values(activity).reduce((sum, s) => sum + s, 0);
  const hasData = totalSeconds > 0;
  el.statsEmpty.classList.toggle('hidden', hasData);
  el.statsContent.classList.toggle('hidden', !hasData);
  if (!hasData) return;

  el.statsTotalTime.textContent = formatStatsDuration(totalSeconds);
  el.statsBooksFinished.textContent = String(Object.values(state.progress).filter((p) => isFinished(p)).length);
  el.statsStreak.textContent = String(streak);

  renderStatsChart(aggregateWeeks(activity));
  el.statsTopAuthors.replaceChildren(...topBy('author').map(([name, count]) => buildStatsTopItem(name, count)));
  el.statsTopNarrators.replaceChildren(...topBy('narrator').map(([name, count]) => buildStatsTopItem(name, count)));
}

el.statsBtn.addEventListener('click', showStats);

/** The header block (cover/title/author/sub/description) — split out of openBook() so applyState() can refresh it in place after a metadata edit, without touching playback or the chapter search. */
function renderBookHeader(book) {
  el.viewTitle.textContent = book.title;
  el.bookCover.src = book.coverUrl || '';
  el.bookCover.alt = book.coverUrl ? `${book.title} cover` : '';
  el.bookTitle.textContent = book.title;
  el.bookAuthor.textContent = book.author;

  const bits = [formatDurationLong(book.duration)];
  // A full-cast/dramatized production has a cast, not a narrator — the tag
  // it's stored in (composer) is usually a studio credit, and "Narrated by"
  // would misrepresent it either way. See parse-core.js's detectFullCast.
  if (book.narrator) bits.push(book.fullCast ? `Cast: ${book.narrator}` : `Narrated by ${book.narrator}`);
  if (book.year) bits.push(String(book.year));
  bits.push(book.kind === 'multi' ? `${book.trackCount} files` : book.fileName);
  el.bookSub.textContent = bits.join(' · ');

  el.fullCastBadge.classList.toggle('hidden', !book.fullCast);

  const problem = readProblemText(book);
  el.bookProblem.textContent = problem ? `${problem} Folders → Retry books with read problems tries again.` : '';
  el.bookProblem.classList.toggle('hidden', !problem);

  el.bookDesc.textContent = book.description || '';
  el.bookDesc.classList.toggle('hidden', !book.description);
  // Clamped to 3 lines by CSS; offer More only when it actually overflows.
  el.bookDesc.classList.remove('expanded');
  el.descMoreBtn.textContent = 'More';
  el.descMoreBtn.setAttribute('aria-expanded', 'false');
  el.descMoreBtn.classList.add('hidden');
  if (book.description) {
    requestAnimationFrame(() => {
      el.descMoreBtn.classList.toggle('hidden', el.bookDesc.scrollHeight <= el.bookDesc.clientHeight + 1);
    });
  }
}

function openBook(bookId) {
  const book = state.books.find((b) => b.id === bookId);
  if (!book) return;

  state.current = book;
  state.bookReturnsToSeries = null; // series volumes re-set this after this runs
  el.chapterSearch.value = ''; // start each book's chapter list unfiltered
  showView('book');

  renderBookHeader(book);
  renderChapters(book);
  renderBookmarks(book);
  updateFinishedButton(book);
  updateMetadataUI(book);
  updateTranscribeUI(book);
  closeReadAlong(); // scoped to whichever book is open -- don't carry the previous book's panel over
  updateReadAlongButton(book);
  loadIntoPlayer(book);

  // Cover/chapters weren't scanned yet (see library.js's two-phase scan) —
  // fast-track this one book rather than waiting for the background fill to
  // reach it. Playback already works either way (loadIntoPlayer only needs
  // tracks/duration, both always present after phase 1).
  if (book.detailPending) {
    window.api.ensureBookDetail(bookId).then((result) => patchBooks(result?.book ? [result.book] : []));
  }

  // Waveform for a richer seek bar (see waveform.js) — generated lazily on
  // first open, cached after that. A no-op if it's already cached; if not,
  // it's queued in the background and reaches patchBooks (via the same
  // library:booksUpdated push detail-fill uses) once ready, no matter which
  // book is open by the time it finishes.
  if (!book.waveformUrl) window.api.ensureWaveform(bookId);
}

/** Reflect the book's effective finished status on the toggle button's label. */
function updateFinishedButton(book) {
  const finished = isFinished(state.progress[book.id]);
  el.finishedToggleBtn.textContent = finished ? 'Mark as not finished' : 'Mark as finished';
  el.finishedToggleBtn.setAttribute('aria-pressed', String(finished));
  updateBookPrimary();
  if (state.current?.id === book.id) refreshChapterProgress();
}

/**
 * The book header's primary button (Play / Resume from 12:34 / Pause /
 * Play again) and its progress line. Reads the live player position when
 * this book is the one loaded, else its saved progress.
 */
function updateBookPrimary() {
  const book = state.current;
  if (!book || !el.resumeBtn) return;
  const loaded = state.playing?.id === book.id;
  const saved = state.progress[book.id];
  const total = effectiveDuration(book) || book.duration || 0;
  const playing = loaded && !el.audio.paused;
  // A track with no metadata yet (still loading, or failed to load) reports
  // 0; fall back to the saved position so the button still says where it'll
  // resume from. Only then: a loaded track at 0 really is at the start.
  let position = loaded ? globalTime() : (saved?.position ?? 0);
  if (loaded && !playing && el.audio.readyState < 1 && position < 1 && (saved?.position ?? 0) >= 1) {
    position = saved.position;
  }
  const atEnd = total > 0 && position >= total - 5;

  let label = 'Play';
  let sub = '';
  if (playing) label = 'Pause';
  else if (atEnd) label = 'Play again';
  else if (position >= 1) { label = 'Resume'; sub = `from ${formatTime(position)}`; }
  el.resumeLabel.textContent = label;
  el.resumeSub.textContent = sub;
  el.resumeIcon.setAttribute('href', playing ? '#icon-pause' : '#icon-play');
  el.resumeBtn.setAttribute('aria-label', sub ? `${label} ${sub}` : label);

  const started = position >= 1 && total > 0;
  el.bookProgress.classList.toggle('hidden', !started);
  if (!started) return;
  const idx = book.chapters.length ? chapterAt(book, position) : -1;
  const chapter = idx >= 0 ? ` · Chapter ${idx + 1} of ${book.chapters.length}` : '';
  el.bookProgressPos.textContent = `${formatTime(position)} of ${formatTime(total)}${chapter}`;
  const left = total - position;
  el.bookProgressLeft.textContent = isFinished(saved) && atEnd ? 'Finished'
    : left < 60 ? 'Less than a minute left' : `${formatDurationLong(left)} left`;
  el.bookProgressFill.style.width = `${Math.min(100, (position / total) * 100).toFixed(2)}%`;
}

el.resumeBtn.addEventListener('click', () => {
  const book = state.current;
  if (!book) return;
  if (state.playing?.id !== book.id) { loadIntoPlayer(book); return; }
  const total = effectiveDuration(book) || book.duration || 0;
  if (el.audio.paused && total > 0 && globalTime() >= total - 5) {
    // seekTo only honours autoplay when it has to load a different track
    // (a multi-file book's first file); within the current track, start
    // playback here.
    seekTo(0, { autoplay: true });
    if (el.audio.readyState >= 1 && el.audio.paused) {
      el.audio.play().catch((err) => console.error('playback failed:', err));
    }
    return;
  }
  togglePlayPause();
});

el.descMoreBtn.addEventListener('click', () => {
  const expanded = el.bookDesc.classList.toggle('expanded');
  el.descMoreBtn.textContent = expanded ? 'Less' : 'More';
  el.descMoreBtn.setAttribute('aria-expanded', String(expanded));
});

el.revealBookBtn.addEventListener('click', async () => {
  if (!state.current) return;
  const ok = await window.api.revealBook(state.current.id);
  if (!ok) showToast("Couldn't find this book's files on disk.");
});

/** Show/hide the "via Open Library" provenance badge and the revert action. */
function updateMetadataUI(book) {
  const hasOverride = Boolean(book.metadataSource);
  el.metadataBadge.classList.toggle('hidden', !hasOverride);
  el.metadataBadge.textContent = hasOverride ? `via ${sourceLabel(book.metadataSource)}` : '';
  el.metadataRevertBtn.classList.toggle('hidden', !hasOverride);
}

function sourceLabel(source) {
  return source === 'openlibrary' ? 'Open Library' : source;
}

/** Manually force (or clear) a book's finished status; wins over the auto-computed one. */
async function setBookFinished(book, finished) {
  state.progress = await window.api.setFinished({ bookId: book.id, finished });
  updateFinishedButton(book);
  renderLibrary();
}

/**
 * Long chapter lists (Wind and Truth alone has 212) are unusable by scrolling
 * alone, so #chapterSearch filters this list the same way the library search
 * filters the grid. Rows keep their original array index in dataset.index even
 * when filtered, so highlightChapter() (which matches on that) and click-to-seek
 * keep working unchanged.
 */
function renderChapters(book) {
  el.chapterList.replaceChildren();

  const total = book.chapters.length;
  const query = el.chapterSearch.value.trim().toLowerCase();
  el.chapterSearch.classList.toggle('hidden', total === 0);

  if (!total) {
    el.chapterCount.textContent = '';
    const li = document.createElement('li');
    li.className = 'no-chapters';
    // A still-pending single-file book hasn't had its chapters extracted yet
    // (multi-track books already have theirs after phase 1 of the scan) —
    // distinct from a file that's actually been checked and has none.
    li.textContent = book.detailPending
      ? 'Loading chapters…'
      : 'This file has no embedded chapters — use the 30-second skip buttons to navigate.';
    el.chapterList.append(li);
    return;
  }

  const matches = query
    ? book.chapters
        .map((ch, i) => ({ ch, i }))
        .filter(({ ch, i }) => ch.title.toLowerCase().includes(query) || String(i + 1) === query)
    : book.chapters.map((ch, i) => ({ ch, i }));

  el.chapterCount.textContent = query ? `(${matches.length} of ${total})` : `(${total})`;
  const listened = chaptersListened(book);

  if (!matches.length) {
    const li = document.createElement('li');
    li.className = 'no-chapters';
    li.textContent = `No chapters match "${el.chapterSearch.value.trim()}".`;
    el.chapterList.append(li);
    return;
  }

  for (const { ch, i } of matches) {
    const li = document.createElement('li');
    li.className = 'chapter';
    li.dataset.index = String(i);

    const num = document.createElement('span');
    num.className = 'chapter-num';
    num.textContent = String(i + 1);

    const title = document.createElement('span');
    title.className = 'chapter-title';
    title.textContent = ch.title;

    const time = document.createElement('span');
    time.className = 'chapter-time';
    time.textContent = formatTime(ch.start);

    // Shown only while the row has .done; display:none also hides the
    // "Listened" text from screen readers until then.
    const done = document.createElement('span');
    done.className = 'chapter-done';
    done.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#icon-check"></use></svg><span class="visually-hidden">Listened</span>';

    // Rare — only enhanced audiobooks with an embedded per-chapter artwork
    // track have this (see mp4-chapters.js's readChapterImages).
    if (ch.imageUrl) {
      const thumb = document.createElement('img');
      thumb.className = 'chapter-thumb';
      thumb.src = ch.imageUrl;
      thumb.alt = '';
      li.append(num, thumb, title, done, time);
    } else {
      li.append(num, title, done, time);
    }
    li.classList.toggle('done', i < listened);
    li.addEventListener('click', () => {
      if (state.playing?.id !== book.id) loadIntoPlayer(book);
      seekTo(ch.start, { autoplay: true });
    });
    el.chapterList.append(li);
  }

  // The active-chapter highlight is set by index, so re-apply it after a
  // re-render (e.g. from typing) rather than waiting for the next tick.
  const activeNode = el.chapterList.querySelector(`.chapter[data-index="${state.activeChapter}"]`);
  if (activeNode) activeNode.classList.add('active');
  if (!query) updateChapterCount(book, listened);
}

/**
 * How many chapters, from the start, count as listened: everything before
 * the chapter the book is at (live position when it's the loaded book, else
 * its saved progress), or all of them once the book is finished.
 */
function chaptersListened(book) {
  const total = book?.chapters?.length ?? 0;
  if (!total) return 0;
  const saved = state.progress[book.id];
  if (isFinished(saved)) return total;
  const position = state.playing?.id === book.id ? globalTime() : (saved?.position ?? 0);
  if (!(position > 0)) return 0;
  return Math.max(0, chapterAt(book, position));
}

function updateChapterCount(book, listened) {
  const total = book.chapters.length;
  el.chapterCount.textContent = listened > 0 ? `(${listened} of ${total} listened)` : `(${total})`;
}

/** Re-mark listened chapters in the open book's list without re-rendering it. */
function refreshChapterProgress() {
  const book = state.current;
  if (!book?.chapters?.length) return;
  const listened = chaptersListened(book);
  for (const node of el.chapterList.querySelectorAll('.chapter')) {
    node.classList.toggle('done', Number(node.dataset.index) < listened);
  }
  if (!el.chapterSearch.value.trim()) updateChapterCount(book, listened);
}

/* ---------------- bookmarks ---------------- */

function bookmarksFor(bookId) {
  return [...(state.bookmarks[bookId] ?? [])].sort((a, b) => a.position - b.position);
}

function renderBookmarks(book) {
  const list = bookmarksFor(book.id);
  el.bookmarkList.replaceChildren();
  el.bookmarkCount.textContent = list.length ? `(${list.length})` : '';
  // The automatic "Last stop" isn't exported, so on its own there's nothing to save.
  el.bookmarkExportBtn.classList.toggle('hidden', !list.some((bm) => !bm.auto));

  if (!list.length) {
    const li = document.createElement('li');
    li.className = 'no-bookmarks';
    li.textContent = 'No bookmarks yet — press B or the bookmark button while listening to mark a spot.';
    el.bookmarkList.append(li);
    return;
  }

  for (const bm of list) {
    const row = buildBookmarkRow(book, bm);
    el.bookmarkList.append(row);
    autoGrow(row.querySelector('.bookmark-note')); // needs to be in the DOM for scrollHeight
  }
}

function buildBookmarkRow(book, bm) {
  const li = document.createElement('li');
  li.className = `bookmark${bm.auto ? ' auto' : ''}`;
  li.dataset.id = bm.id;

  const jump = document.createElement('button');
  jump.className = 'bookmark-jump';
  jump.textContent = formatTime(bm.position);
  jump.title = 'Jump to this spot';
  jump.addEventListener('click', () => {
    if (state.playing?.id !== book.id) loadIntoPlayer(book);
    seekTo(bm.position, { autoplay: true });
  });

  const body = document.createElement('div');
  body.className = 'bookmark-body';

  const label = document.createElement('input');
  label.className = 'bookmark-label';
  label.value = bm.label || '';
  label.placeholder = 'Bookmark';
  label.setAttribute('aria-label', 'Bookmark label');
  commitOnEdit(label, () => saveBookmark(book.id, bm.id, { label: label.value }));

  const note = document.createElement('textarea');
  note.className = 'bookmark-note';
  note.rows = 1;
  note.value = bm.note || '';
  note.placeholder = 'Add a note…';
  note.classList.toggle('note-empty', !bm.note);
  note.addEventListener('input', () => { autoGrow(note); note.classList.toggle('note-empty', !note.value); });
  commitOnEdit(note, () => saveBookmark(book.id, bm.id, { note: note.value }), { allowNewline: true });

  body.append(label, note);

  const actions = document.createElement('div');
  actions.className = 'bookmark-actions';
  const clipBtn = document.createElement('button');
  clipBtn.className = 'bookmark-clip';
  clipBtn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#icon-share"></use></svg>';
  clipBtn.title = 'Create a clip from this bookmark';
  clipBtn.setAttribute('aria-label', clipBtn.title);
  clipBtn.addEventListener('click', () => openClipModal(book, bm));
  const del = document.createElement('button');
  del.className = 'bookmark-del';
  del.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#icon-trash"></use></svg>';
  del.title = 'Delete bookmark';
  del.setAttribute('aria-label', del.title);
  del.addEventListener('click', async () => {
    state.bookmarks = await window.api.removeBookmark({ bookId: book.id, id: bm.id });
    refreshBookmarksView();
    showToast('Bookmark deleted.', () => restoreBookmark(book.id, bm));
  });
  actions.append(clipBtn, del);

  li.append(jump, body, actions);
  return li;
}

/** Save on Enter (Shift+Enter allowed for notes) or blur, if the value changed. */
function commitOnEdit(input, save, { allowNewline = false } = {}) {
  let original = input.value;
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !(allowNewline && e.shiftKey)) { e.preventDefault(); input.blur(); }
    if (e.key === 'Escape') { input.value = original; input.blur(); }
    e.stopPropagation(); // don't trigger global player shortcuts while typing
  });
  input.addEventListener('blur', () => {
    if (input.value !== original) { original = input.value; save(); }
  });
}

function autoGrow(textarea) {
  textarea.style.height = 'auto';
  textarea.style.height = `${textarea.scrollHeight}px`;
}

async function saveBookmark(bookId, id, fields) {
  state.bookmarks = await window.api.updateBookmark({ bookId, id, ...fields });
  // Editing promotes an auto bookmark to permanent; reflect that styling.
  refreshBookmarksView();
}

/** Re-render the bookmarks list if its book is the one on screen. */
function refreshBookmarksView() {
  if (state.current) renderBookmarks(state.current);
}

/**
 * Undo side of a bookmark delete: puts the exact same object back (same id,
 * label, note, createdAt) rather than minting a new bookmark via addBookmark.
 */
async function restoreBookmark(bookId, bookmark) {
  state.bookmarks = await window.api.restoreBookmark({ bookId, bookmark });
  refreshBookmarksView();
}

/**
 * Add a bookmark at the current position. Manual bookmarks default their label
 * to the current chapter; the auto "last stop" marker is dropped on manual pause.
 */
async function addBookmark({ auto = false } = {}) {
  const book = state.playing || state.current;
  if (!book) return;
  const position = state.playing?.id === book.id ? globalTime() : (state.progress[book.id]?.position ?? 0);

  let label = '';
  if (auto) {
    label = 'Last stop';
  } else if (book.chapters.length) {
    label = book.chapters[chapterAt(book, position)]?.title ?? '';
  }

  state.bookmarks = await window.api.addBookmark({ bookId: book.id, position, label, note: '', auto });
  refreshBookmarksView();
  if (!auto) flashBookmarkButton();
}

function flashBookmarkButton() {
  el.bookmarkBtn.classList.remove('flash');
  void el.bookmarkBtn.offsetWidth; // restart the animation
  el.bookmarkBtn.classList.add('flash');
}

function highlightChapter(index) {
  if (index === state.activeChapter) return;
  state.activeChapter = index;
  for (const node of el.chapterList.querySelectorAll('.chapter')) {
    node.classList.toggle('active', Number(node.dataset.index) === index);
  }
  refreshChapterProgress();
}

/* ---------------- bookmark clips: export & share cards ----------------
 * Turns a bookmark into either a short mp3 (ffmpeg, main process — see
 * clip.js) or a shareable image card. The card is composited on a <canvas>
 * here in the renderer rather than in the main process: nativeImage (this
 * app's usual decode/resize/encode tool, chosen elsewhere specifically to
 * avoid a third-party image library) can't draw text at all, so compositing
 * has to happen on this side regardless. Both start from the same
 * [start,end) whole-book-seconds span, adjustable via two sliders bounded to
 * a window around the bookmark rather than the whole book.
 */

const CLIP_WINDOW_SECONDS = 120; // how far the sliders can reach before/after the bookmark
const CLIP_DEFAULT_PREROLL = 10;
const CLIP_DEFAULT_POSTROLL = 20;

let clipState = null; // { book, bookmark, windowStart, windowEnd }

function clipSliderToGlobal(value) {
  return clipState.windowStart + Number(value);
}
function clipGlobalToSlider(seconds) {
  return Math.round(seconds - clipState.windowStart);
}

function currentClipRange() {
  return {
    start: clipSliderToGlobal(el.clipStartSlider.value),
    end: clipSliderToGlobal(el.clipEndSlider.value),
  };
}

function updateClipLabels() {
  const { start, end } = currentClipRange();
  el.clipStartLabel.textContent = formatTime(start);
  el.clipEndLabel.textContent = formatTime(end);
  el.clipDuration.textContent = `${formatTime(Math.max(0, end - start))} clip`;
}

/** Concatenates transcript segments overlapping [start,end) — best-effort, empty if none/no transcript. */
async function autoQuoteFor(bookId, start, end) {
  const transcript = await ensureTranscriptLoaded(bookId);
  if (!transcript?.segments?.length) return '';
  return transcript.segments
    .filter((s) => s.end > start && s.start < end)
    .map((s) => s.text)
    .join(' ')
    .trim();
}

function loadImageEl(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    // Same reasoning as el.audio.crossOrigin — ab-media:// responses carry
    // Access-Control-Allow-Origin, so this is what keeps the canvas
    // untainted and toDataURL() from throwing a SecurityError.
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('image failed to load'));
    img.src = url;
  });
}

function wrapCanvasText(ctx, text, maxWidth) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(test).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function truncateForCanvas(ctx, text, maxWidth) {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let t = text;
  while (t.length > 1 && ctx.measureText(`${t}…`).width > maxWidth) t = t.slice(0, -1);
  return `${t}…`;
}

/** Draws the share card onto el.clipCardCanvas and returns it as a PNG data URL. */
async function drawShareCard(book, quoteText, start) {
  const canvas = el.clipCardCanvas;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const pad = 80;

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#12121a';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';

  const coverSize = 260;
  const coverX = (W - coverSize) / 2;
  const coverY = pad;
  const coverUrl = book.coverUrl || book.coverThumbUrl;
  if (coverUrl) {
    try {
      const img = await loadImageEl(coverUrl);
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(coverX, coverY, coverSize, coverSize, 16);
      ctx.clip();
      const scale = Math.max(coverSize / img.width, coverSize / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, coverX - (dw - coverSize) / 2, coverY - (dh - coverSize) / 2, dw, dh);
      ctx.restore();
    } catch {
      // Best-effort, same precedent as everywhere else cover art is shown —
      // a failed load just means no cover on the card, not a failed export.
    }
  }

  const titleY = coverY + coverSize + 56;
  ctx.fillStyle = '#ececf2';
  ctx.font = '600 40px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(truncateForCanvas(ctx, book.title, W - pad * 2), W / 2, titleY);

  const authorY = titleY + 44;
  ctx.fillStyle = '#9a9ab0';
  ctx.font = '28px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(book.author || '', W / 2, authorY);

  // The quote is the one element whose length varies a lot (a short one-line
  // pull vs. several sentences), so it's the one centered within its own
  // space rather than just stacked top-down — otherwise a short quote leaves
  // a large, unbalanced-looking gap above the footer.
  const footerY = H - 90;
  const quoteFont = 'italic 500 38px "Segoe UI", system-ui, sans-serif';
  ctx.font = quoteFont;
  const lineHeight = 52;
  const quoteLines = quoteText ? wrapCanvasText(ctx, `“${quoteText}”`, W - pad * 2).slice(0, 8) : [];

  if (quoteLines.length) {
    const spaceTop = authorY + 40;
    const spaceBottom = footerY - 60;
    const blockHeight = quoteLines.length * lineHeight;
    let y = spaceTop + Math.max(0, (spaceBottom - spaceTop - blockHeight) / 2) + lineHeight * 0.7;
    ctx.fillStyle = '#ececf2';
    for (const line of quoteLines) {
      ctx.fillText(line, W / 2, y);
      y += lineHeight;
    }
  }

  ctx.fillStyle = '#7c6cf5';
  ctx.font = '600 26px "Segoe UI", system-ui, sans-serif';
  const chapterIdx = book.chapters?.length ? chapterAt(book, start) : -1;
  const chapterLabel = chapterIdx >= 0 ? book.chapters[chapterIdx].title : null;
  ctx.fillText([formatTime(start), chapterLabel].filter(Boolean).join(' · '), W / 2, footerY);

  ctx.fillStyle = '#6a6a80';
  ctx.font = '20px "Segoe UI", system-ui, sans-serif';
  ctx.fillText('Midnight Athenaeum', W / 2, H - 40);

  return canvas.toDataURL('image/png');
}

let cardRedrawTimer = null;
function scheduleCardRedraw() {
  clearTimeout(cardRedrawTimer);
  cardRedrawTimer = setTimeout(() => {
    if (!clipState) return;
    const { start } = currentClipRange();
    drawShareCard(clipState.book, el.clipQuote.value.trim(), start);
  }, 120);
}

function showClipTab(tab) {
  const isAudio = tab === 'audio';
  el.clipTabAudio.classList.toggle('active', isAudio);
  el.clipTabImage.classList.toggle('active', !isAudio);
  el.clipTabAudio.setAttribute('aria-selected', String(isAudio));
  el.clipTabImage.setAttribute('aria-selected', String(!isAudio));
  el.clipAudioPane.classList.toggle('hidden', !isAudio);
  el.clipImagePane.classList.toggle('hidden', isAudio);
  if (!isAudio) scheduleCardRedraw();
}

async function openClipModal(book, bookmark) {
  const duration = book.duration || (bookmark.position + CLIP_WINDOW_SECONDS);
  const windowStart = Math.max(0, bookmark.position - CLIP_WINDOW_SECONDS);
  const windowEnd = Math.min(duration, bookmark.position + CLIP_WINDOW_SECONDS);
  clipState = { book, bookmark, windowStart, windowEnd };

  const windowLength = Math.max(1, Math.round(windowEnd - windowStart));
  el.clipStartSlider.min = '0'; el.clipStartSlider.max = String(windowLength);
  el.clipEndSlider.min = '0'; el.clipEndSlider.max = String(windowLength);

  const defaultStart = Math.max(windowStart, bookmark.position - CLIP_DEFAULT_PREROLL);
  const defaultEnd = Math.min(windowEnd, bookmark.position + CLIP_DEFAULT_POSTROLL);
  el.clipStartSlider.value = String(clipGlobalToSlider(defaultStart));
  el.clipEndSlider.value = String(clipGlobalToSlider(defaultEnd));
  updateClipLabels();

  el.clipQuote.value = '';
  el.clipStatus.textContent = '';
  showClipTab('audio');
  el.clipModal.classList.remove('hidden');

  // Auto-fill from a transcript, if one exists — best-effort, doesn't block
  // the modal from being usable while it loads.
  const { start, end } = currentClipRange();
  const quote = await autoQuoteFor(book.id, start, end);
  if (clipState?.bookmark.id === bookmark.id && !el.clipQuote.value) {
    el.clipQuote.value = quote;
    if (!el.clipImagePane.classList.contains('hidden')) scheduleCardRedraw();
  }
}

function closeClipModal() {
  el.clipModal.classList.add('hidden');
  clipState = null;
}

function onClipSliderInput(e) {
  const startVal = Number(el.clipStartSlider.value);
  const endVal = Number(el.clipEndSlider.value);
  if (startVal >= endVal) {
    if (e.target === el.clipStartSlider) el.clipEndSlider.value = String(startVal + 1);
    else el.clipStartSlider.value = String(Math.max(0, endVal - 1));
  }
  updateClipLabels();
  if (!el.clipImagePane.classList.contains('hidden')) scheduleCardRedraw();
}
el.clipStartSlider.addEventListener('input', onClipSliderInput);
el.clipEndSlider.addEventListener('input', onClipSliderInput);
el.clipQuote.addEventListener('input', scheduleCardRedraw);

el.clipTabAudio.addEventListener('click', () => showClipTab('audio'));
el.clipTabImage.addEventListener('click', () => showClipTab('image'));

el.clipModalClose.addEventListener('click', closeClipModal);
el.clipModal.addEventListener('click', (e) => { if (e.target === el.clipModal) closeClipModal(); });
el.clipModal.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { e.stopPropagation(); closeClipModal(); }
});

el.clipExportAudioBtn.addEventListener('click', async () => {
  if (!clipState) return;
  const { start, end } = currentClipRange();
  if (end - start < 1) { showToast('Pick a longer span to export.'); return; }

  el.clipExportAudioBtn.disabled = true;
  el.clipStatus.textContent = 'Exporting audio clip…';
  const suggestedName = `${clipState.book.title} - ${clipState.bookmark.label || formatTime(start)}`;
  const result = await window.api.exportAudioClip({ bookId: clipState.book.id, start, end, suggestedName });
  el.clipExportAudioBtn.disabled = false;
  el.clipStatus.textContent = '';

  if (result.canceled) return;
  if (!result.ok) { showToast(result.error || 'Could not export the clip.'); return; }
  showToast(`Clip saved to ${result.path}`);
});

el.clipExportImageBtn.addEventListener('click', async () => {
  if (!clipState) return;
  const { start } = currentClipRange();

  el.clipExportImageBtn.disabled = true;
  el.clipStatus.textContent = 'Exporting share card…';
  const dataUrl = await drawShareCard(clipState.book, el.clipQuote.value.trim(), start);
  const suggestedName = `${clipState.book.title} - quote`;
  const result = await window.api.exportShareCard({ dataUrl, suggestedName });
  el.clipExportImageBtn.disabled = false;
  el.clipStatus.textContent = '';

  if (result.canceled) return;
  if (!result.ok) { showToast(result.error || 'Could not export the card.'); return; }
  showToast(`Card saved to ${result.path}`);
});

/* ---------------- player ---------------- */

function chapterAt(book, time) {
  if (!book?.chapters.length) return -1;
  for (let i = book.chapters.length - 1; i >= 0; i -= 1) {
    if (time >= book.chapters[i].start - 0.25) return i;
  }
  return 0;
}

/**
 * Multi-track books play as one continuous timeline: a single <audio> element
 * swaps its source as playback crosses file boundaries, while every position we
 * expose (seek bar, chapters, saved progress) is in whole-book seconds.
 */
function trackIndexAt(book, globalTime) {
  const { tracks } = book;
  for (let i = tracks.length - 1; i >= 0; i -= 1) {
    if (globalTime >= tracks[i].offset) return i;
  }
  return 0;
}

function globalTime() {
  const book = state.playing;
  if (!book) return 0;
  const track = book.tracks[state.trackIndex];
  // While a seek is still pending (the track's metadata hasn't loaded yet),
  // el.audio.currentTime reads 0 — report the intended target instead so
  // bookmarks and progress captured during load reflect where we're going.
  const local = state.pendingSeek != null
    ? state.pendingSeek
    : (Number.isFinite(el.audio.currentTime) ? el.audio.currentTime : 0);
  return (track?.offset ?? 0) + local;
}

/**
 * Whole-book length. A handful of files have unreadable headers so the scan
 * stored duration 0; for a single-track book the <audio> element knows the real
 * length once loaded, so fall back to that rather than showing a dead seek bar.
 */
function effectiveDuration(book) {
  if (book?.duration) return book.duration;
  if (book && book.tracks.length === 1 && Number.isFinite(el.audio.duration)) {
    return el.audio.duration;
  }
  return 0;
}

/**
 * Surfaces the book to Windows' media flyout / lock screen (System Media
 * Transport Controls) via the standard mediaSession web API — Chromium wires
 * this up to the OS on its own, no native module needed. `album` starts
 * empty and gets the current chapter name from updateTimeUI once playback
 * reports a position, since that's more useful there than a static field.
 */
function setMediaSessionMetadata(book) {
  if (!('mediaSession' in navigator)) return;
  navigator.mediaSession.metadata = new MediaMetadata({
    title: book.title,
    artist: book.author || '',
    artwork: book.coverUrl ? [{ src: book.coverUrl, sizes: '512x512', type: 'image/jpeg' }] : [],
  });
  state.playingChapterIndex = -1; // force updateTimeUI to (re)set the chapter subtitle
}

function loadIntoPlayer(book) {
  if (state.playing?.id === book.id) return;

  flushProgress();
  state.playing = book;
  state.activeChapter = -1;
  state.trackIndex = -1;
  state.captionIndex = -1;
  el.captionsBar.classList.add('hidden');

  el.player.classList.remove('hidden');
  document.body.classList.add('playing');

  el.miniCover.src = book.coverUrl || '';
  el.nowTitle.textContent = book.title;
  el.nowChapter.textContent = book.author;
  el.timeTotal.textContent = formatTime(book.duration);
  setMediaSessionMetadata(book);

  const saved = state.progress[book.id];
  applySpeed(saved?.speed ?? 1);
  state.pausedAt = 0; // don't auto-rewind on the first play of a freshly opened book
  startNormalization(book);

  const resumeAt = saved && !saved.finished ? saved.position : 0;
  seekTo(resumeAt, { autoplay: false });

  loadSeekWaveform(book);
  renderSeekWaveform();
}

/**
 * A coarse per-book loudness waveform, drawn on a canvas layered behind the
 * plain <input type="range"> seek bar (see .seek-waveform in styles.css) --
 * the range input itself is untouched, so its native keyboard/drag/
 * accessibility behavior is exactly what it always was; only its own track
 * paint is emptied out so the canvas shows through. Generated by the main
 * process (waveform.js) lazily the first time a book is opened and cached to
 * disk; here it's just fetched once per book (over the same ab-media://
 * protocol covers already use), turned into bar heights, and kept in memory.
 */
function loadSeekWaveform(book) {
  if (!book?.waveformUrl || state.waveformCache.has(book.id)) return;
  state.waveformCache.set(book.id, null); // marks "fetch in flight" so a second call doesn't refetch
  fetch(book.waveformUrl)
    .then((res) => res.arrayBuffer())
    .then((buf) => {
      state.waveformCache.set(book.id, waveformHeights(new Uint8Array(buf)));
      if (state.playing?.id === book.id) renderSeekWaveform();
    })
    .catch(() => { state.waveformCache.delete(book.id); }); // allow a retry on next open
}

/**
 * Loudness bytes -> 0-1 bar heights, stretched to this book's own range. A
 * mastered audiobook sits in a narrow loudness band (most of it within a few
 * dB), so drawing the stored values on an absolute scale shows a nearly flat
 * bar; stretching between its 2nd and 98th percentiles makes the quiet
 * passages, pauses and loud scenes actually visible. The percentiles (rather
 * than min/max) keep one stray silent or clipped window from flattening the
 * rest. A book with essentially no variation falls back to the absolute
 * scale instead of amplifying noise into fake structure.
 */
function waveformHeights(levels) {
  const n = levels.length;
  const heights = new Float32Array(n);
  if (!n) return heights;
  const sorted = Array.from(levels).sort((a, b) => a - b);
  const lo = sorted[Math.floor(n * 0.02)];
  const hi = sorted[Math.min(n - 1, Math.floor(n * 0.98))];
  const MIN_H = 0.12;
  for (let i = 0; i < n; i++) {
    const t = hi - lo >= 8
      ? Math.min(1, Math.max(0, (levels[i] - lo) / (hi - lo)))
      : levels[i] / 255;
    heights[i] = MIN_H + (1 - MIN_H) * t;
  }
  return heights;
}

/**
 * Redraws the seek bar's waveform canvas: bar height is relative loudness,
 * colored by played/unplayed relative to the current position (or, while
 * actively dragging, the drag target -- an instant preview of where the
 * "played" boundary would land, without waiting for the real seek), plus
 * thin chapter-boundary ticks along the top. Falls back to a plain thin
 * baseline -- the look the native track had before this feature -- when the
 * waveform hasn't loaded yet, isn't available for this book, or nothing is
 * playing.
 */
function renderSeekWaveform() {
  const canvas = el.seekWaveform;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(1, Math.round(rect.width * dpr));
  const h = Math.max(1, Math.round(rect.height * dpr));
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  ctx.clearRect(0, 0, w, h);
  if (rect.width <= 1 || rect.height <= 1) return;

  const book = state.playing;
  const heights = book ? state.waveformCache.get(book.id) : null;
  const styles = getComputedStyle(document.documentElement);
  // --muted at partial opacity, not --line: --line is a divider colour, barely
  // distinguishable from the light theme's background, and the unplayed
  // portion is usually most of the bar.
  const unplayedColor = styles.getPropertyValue('--muted').trim() || '#888';
  const unplayedAlpha = 0.45;
  const playedColor = styles.getPropertyValue('--accent').trim() || '#7c6cf5';
  const tickColor = styles.getPropertyValue('--muted').trim() || '#999';

  const total = book ? effectiveDuration(book) : 0;
  const progressFrac = total > 0
    ? (state.seeking ? Number(el.seek.value) / 1000 : Math.min(1, Math.max(0, globalTime() / total)))
    : 0;

  const tickZone = Math.round(4 * dpr);
  const barTop = tickZone + Math.round(2 * dpr);
  const barAreaH = Math.max(1, h - barTop);
  const midY = barTop + barAreaH / 2;

  if (!heights) {
    ctx.globalAlpha = unplayedAlpha;
    ctx.fillStyle = unplayedColor;
    ctx.fillRect(0, midY - dpr, w, dpr * 2);
  } else {
    const n = heights.length;
    const barW = w / n;
    const gap = barW > dpr * 3 ? dpr : 0;
    for (let i = 0; i < n; i++) {
      const barH = Math.max(dpr * 2, heights[i] * barAreaH);
      const played = (i / n) <= progressFrac;
      ctx.globalAlpha = played ? 1 : unplayedAlpha;
      ctx.fillStyle = played ? playedColor : unplayedColor;
      ctx.fillRect(i * barW, midY - barH / 2, Math.max(1, barW - gap), barH);
    }
  }
  ctx.globalAlpha = 1;

  if (book?.chapters?.length > 1 && total > 0) {
    ctx.fillStyle = tickColor;
    for (const ch of book.chapters) {
      if (ch.start <= 0.5) continue; // the very start isn't a meaningful boundary
      const x = Math.min(w - dpr, (ch.start / total) * w);
      ctx.fillRect(x, 0, Math.max(1, dpr), tickZone);
    }
  }
}

/** Positions and shows the time tooltip above the seek bar at a given 0-1 fraction of the book. */
function showSeekPreview(fraction) {
  const total = effectiveDuration(state.playing);
  if (!total) return;
  const rect = el.seekWrap.getBoundingClientRect();
  if (rect.width <= 0) return;
  const clamped = Math.max(0, Math.min(1, fraction));
  el.seekPreview.textContent = formatTime(clamped * total);
  el.seekPreview.style.left = `${clamped * rect.width}px`;
  el.seekPreview.classList.remove('hidden');
}

function hideSeekPreview() {
  el.seekPreview.classList.add('hidden');
}

// Canvas backing size must track its rendered CSS size to stay crisp; a
// ResizeObserver catches the window resizing, but also the footer itself
// changing width for reasons that aren't a window resize (e.g. a scrollbar
// appearing/disappearing in the view behind it).
new ResizeObserver(() => renderSeekWaveform()).observe(el.seekWrap);

/**
 * Set the playback speed and remember it. `defaultPlaybackRate` is set too so it
 * survives loading the next track of a multi-file book (loading resets
 * playbackRate to the default).
 */
function applySpeed(rate) {
  const r = Number(rate) || 1;
  state.baseSpeed = r;
  el.speed.value = String(r);
  el.audio.defaultPlaybackRate = r;
  // While skip-silence is actively boosting, leave the momentary rate alone;
  // the controller restores it to baseSpeed when speech resumes.
  if (!state.silenceBoosting) el.audio.playbackRate = r;
}

/**
 * Set the back/forward skip amount (seconds) used by the rewind/forward
 * buttons and the plain arrow-key shortcuts, and update the buttons' number
 * labels to match — so a 15s setting actually shows "15", not a stale "30".
 * Persisted; Shift+arrow's 5-minute jump is a separate, fixed "big skip" and
 * isn't affected.
 */
function applySkipAmount(seconds) {
  const s = SKIP_AMOUNTS.has(Number(seconds)) ? Number(seconds) : 30;
  state.skipAmount = s;
  localStorage.setItem('skipAmount', String(s));
  el.skipAmountSelect.value = String(s);
  el.back30Amount.textContent = s;
  el.back30Btn.title = `Back ${s} seconds`;
  el.back30Btn.setAttribute('aria-label', `Back ${s} seconds`);
  el.fwd30Amount.textContent = s;
  el.fwd30Btn.title = `Forward ${s} seconds`;
  el.fwd30Btn.setAttribute('aria-label', `Forward ${s} seconds`);
}

/* ---------------- skip silence ----------------
 * Route the <audio> through a Web Audio AnalyserNode and, when it detects a
 * sustained quiet gap, briefly raise playbackRate so the gap plays through fast
 * instead of being heard — reclaiming the dead air in a book without a hard cut.
 * The ab-media:// responses carry Access-Control-Allow-Origin and the element is
 * crossOrigin='anonymous', so the analyser isn't tainted (would read zeros).
 */
const SILENCE_RMS = 0.01;     // below this = quiet (speech sits well above, ~0.03+)
// 200ms was too eager: a narrator taking a breath mid-sentence (still
// speaking, just paused to inhale) routinely runs 300-500ms and was getting
// misread as dead air, boosting speed for a moment right in the middle of a
// sentence -- audible as a "cut"/choppiness, reported directly from testing.
// 700ms comfortably clears a normal breath/phrase pause while still catching
// genuine dead air (a beat between chapters, a rough studio edit).
const SILENCE_ENTER_MS = 700; // sustained quiet before boosting (skip pauses, not word/breath gaps)
const SILENCE_BOOST = 3;      // multiply base speed while skipping
const SILENCE_MAX_RATE = 4;   // keep playback intelligible

// Volume normalization. Measure each book's gated loudness and apply a gain so
// books sit at a common level (measured ~7 dB spread across the real library).
const NORM_TARGET_DBFS = -19;  // roughly the library median gated RMS
const NORM_GATE_RMS = 0.02;    // ignore pauses when measuring loudness
const NORM_WARMUP = 200;       // gated samples before a first running estimate (~5s)
const NORM_UPDATE_EVERY = 120; // re-estimate cadence while converging (~3s)
const NORM_LOCK_SAMPLES = 1200; // gated samples to finalise + store (~30s of speech)

// Voice Boost — a speech-tuned EQ for fast listening, where deep-voiced
// narration turns muddy at 2.5-3x: a highpass clears out low rumble that
// eats headroom without carrying intelligibility, and a presence peak lifts
// the consonant/sibilance range that actually separates words at speed.
// Off ramps both filters flat rather than removing them from the graph, the
// same always-connected-just-ramp-the-value approach as normGain/volumeGain.
const VOICE_HIGHPASS_ON_HZ = 100;   // below typical narration fundamentals
const VOICE_HIGHPASS_OFF_HZ = 20;   // effectively no cut — below audible rumble
const VOICE_PRESENCE_HZ = 2800;     // consonant/sibilance range that carries intelligibility
const VOICE_PRESENCE_Q = 1;
const VOICE_PRESENCE_GAIN_DB = 8;   // bumped from 6 -- the highpass alone is subtle on most
                                     // speakers (they already roll off near 100Hz), so the
                                     // presence lift is the lever that needs to be unmistakable

let audioGraph = null;        // graph for the currently active el.audio
let shadowGraph = null;       // graph for the shadow (preloading) element, once one exists
let audioGraphFailed = false;
let sharedCtx = null;         // one AudioContext for both elements

// Gapless multi-track playback: a second real <audio> element, created
// lazily the first time it's needed, that preloads the next file ahead of
// the current track's boundary (see primeNextTrack/promoteShadow below).
// `el.audio` always refers to whichever element is currently the audible,
// active one; `shadowEl` is the other one, either idle or silently buffered
// on deck for the next track.
let shadowEl = null;
let primedForUrl = null; // the track URL currently buffered into shadowEl, or null

/**
 * Build one element's audio graph (a media element can only be sourced once):
 *   source -> analyser -> normGain -> voiceHighpass -> voicePresence -> volumeGain -> destination
 * The analyser taps before any gain/EQ so loudness is measured raw; the user's
 * volume is applied on the element (before the source tap) and compensated for
 * when reading levels, so skip-silence and normalization are volume- and
 * EQ-independent. Used for both the active element and the shadow element
 * that gapless playback (see primeNextTrack/promoteShadow) preloads the next
 * track into — each gets its own full chain, both feeding the same
 * destination, so whichever becomes active already sounds right the instant
 * it starts rather than popping to default EQ/gain.
 */
function buildGraph(ctx, element) {
  const source = ctx.createMediaElementSource(element);
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 1024;
  const normGain = ctx.createGain();
  const voiceHighpass = ctx.createBiquadFilter();
  voiceHighpass.type = 'highpass';
  const voicePresence = ctx.createBiquadFilter();
  voicePresence.type = 'peaking';
  voicePresence.frequency.value = VOICE_PRESENCE_HZ;
  voicePresence.Q.value = VOICE_PRESENCE_Q;
  const volumeGain = ctx.createGain();
  source.connect(analyser);
  analyser.connect(normGain);
  normGain.connect(voiceHighpass);
  voiceHighpass.connect(voicePresence);
  voicePresence.connect(volumeGain);
  volumeGain.connect(ctx.destination);
  const graph = {
    ctx, analyser, normGain, voiceHighpass, voicePresence, volumeGain,
    buf: new Float32Array(analyser.fftSize),
  };
  // Match whatever the active graph is currently at (locked/mid-measurement
  // norm gain, current voice-boost state) rather than defaulting to flat, so
  // a freshly-built shadow graph doesn't pop when it's promoted to active.
  volumeGain.gain.value = Math.max(0, Math.min(1, state.userVolume * state.sleep.fadeGain));
  voiceHighpass.frequency.value = state.voiceBoost ? VOICE_HIGHPASS_ON_HZ : VOICE_HIGHPASS_OFF_HZ;
  voicePresence.gain.value = state.voiceBoost ? VOICE_PRESENCE_GAIN_DB : 0;
  normGain.gain.value = audioGraph ? audioGraph.normGain.gain.value : 1;
  return graph;
}

function ensureAudioGraph() {
  if (audioGraph || audioGraphFailed) return audioGraph;
  try {
    sharedCtx = sharedCtx || new (window.AudioContext || window.webkitAudioContext)();
    audioGraph = buildGraph(sharedCtx, el.audio);
    // Volume now lives in the graph (after the analyser), so the analyser always
    // sees the raw full-scale signal — measurement and silence detection are
    // volume-independent. The element's own volume is pinned to 1.
    el.audio.volume = 1;
  } catch (err) {
    console.error('[audio] graph init failed:', err);
    audioGraphFailed = true;
  }
  return audioGraph;
}

/** Same as ensureAudioGraph, for the shadow element — only meaningful once one exists. */
function ensureShadowGraph() {
  if (!shadowEl || shadowGraph || audioGraphFailed || !sharedCtx) return shadowGraph;
  try {
    shadowGraph = buildGraph(sharedCtx, shadowEl);
    shadowEl.volume = 1;
  } catch (err) {
    console.error('[audio] shadow graph init failed:', err);
  }
  return shadowGraph;
}

function allGraphs() {
  return [audioGraph, shadowGraph].filter(Boolean);
}

/** Raw source-level RMS and peak (the analyser taps before any gain). */
function currentLevel() {
  const buf = audioGraph.buf;
  audioGraph.analyser.getFloatTimeDomainData(buf);
  let sum = 0;
  let peak = 0;
  for (const v of buf) { sum += v * v; const a = Math.abs(v); if (a > peak) peak = a; }
  return { rms: Math.sqrt(sum / buf.length), peak };
}

function setSilenceBoost(on) {
  if (on === state.silenceBoosting) return;
  state.silenceBoosting = on;
  el.audio.playbackRate = on
    ? Math.min(state.baseSpeed * SILENCE_BOOST, SILENCE_MAX_RATE)
    : state.baseSpeed;
  el.skipSilenceBtn.classList.toggle('skipping', on);
}

/**
 * Smoothly move the normalization gain to `gain` over `ramp` seconds, on
 * every graph that currently exists — including the shadow element's, if
 * one's been primed, so it's already at the right gain if/when it gets
 * promoted mid-ramp rather than snapping to it.
 */
function setNormGain(gain, ramp = 0.4) {
  for (const g of allGraphs()) {
    const p = g.normGain.gain;
    const t = g.ctx.currentTime;
    p.cancelScheduledValues(t);
    p.setValueAtTime(p.value, t);
    p.linearRampToValueAtTime(gain, t + ramp);
  }
}

function computeNormGain(m) {
  const rms = Math.sqrt(m.sumMS / m.count);
  const dbfs = 20 * Math.log10(rms || 1e-9);
  const gainDb = Math.max(-12, Math.min(12, NORM_TARGET_DBFS - dbfs));
  let gain = 10 ** (gainDb / 20);
  const clipLimit = m.peak > 0.01 ? 0.98 / m.peak : 4; // never push peaks into clipping
  return Math.max(0.25, Math.min(4, Math.min(gain, clipLimit)));
}

/** Prepare normalization for a freshly loaded book: apply a stored gain, or measure. */
function startNormalization(book) {
  if (!state.normalize) { setNormGain(1, 0.2); state.norm = null; return; }
  ensureAudioGraph();
  const stored = state.normalization[book.id];
  if (typeof stored === 'number') {
    setNormGain(stored, 0.3);
    state.norm = { bookId: book.id, locked: true };
  } else {
    setNormGain(1, 0.1);
    state.norm = { bookId: book.id, sumMS: 0, count: 0, peak: 0, locked: false };
  }
}

let silenceSince = 0;
// A short interval (not requestAnimationFrame): rAF is paused while the window
// is hidden, but a background audiobook must keep skipping silence / measuring.
// Timers are not throttled while the page is playing audio.
function audioTick() {
  if (!audioGraph || el.audio.paused) {
    if (state.silenceBoosting) setSilenceBoost(false);
    silenceSince = 0;
    return;
  }

  // Nothing needs a fresh sample: skip-silence is off (and not mid-boost, so
  // no snap-back to apply), and normalization is either off or already locked
  // onto a gain. Skip the analyser read + RMS/peak loop entirely rather than
  // doing it unconditionally on every 25ms tick.
  const m = state.norm;
  const measuring = state.normalize && m && !m.locked;
  if (!state.skipSilence && !state.silenceBoosting && !measuring) return;

  const { rms, peak } = currentLevel();

  // --- skip silence ---
  if (state.skipSilence) {
    const now = performance.now();
    if (rms < SILENCE_RMS) {
      if (!silenceSince) silenceSince = now;
      setSilenceBoost(now - silenceSince >= SILENCE_ENTER_MS);
    } else {
      silenceSince = 0;
      setSilenceBoost(false); // snap back the instant speech returns
    }
  } else if (state.silenceBoosting) {
    setSilenceBoost(false);
  }

  // --- loudness measurement ---
  if (measuring && rms > NORM_GATE_RMS) {
    m.sumMS += rms * rms;
    m.count += 1;
    if (peak > m.peak) m.peak = peak;

    if (m.count >= NORM_LOCK_SAMPLES) {
      const gain = computeNormGain(m);
      setNormGain(gain, 1.5);
      m.locked = true;
      state.normalization[m.bookId] = gain;
      window.api.saveNormalization({ bookId: m.bookId, gain });
    } else if (m.count >= NORM_WARMUP && m.count % NORM_UPDATE_EVERY === 0) {
      setNormGain(computeNormGain(m), 1.5); // gently converge during the first listen
    }
  }
}
setInterval(audioTick, 25);

/** Turn skip-silence on/off; builds and resumes the audio graph on demand. */
function setSkipSilence(on) {
  state.skipSilence = on;
  localStorage.setItem('skipSilence', on ? '1' : '0');
  el.skipSilenceBtn.setAttribute('aria-pressed', String(on));
  if (on) {
    const g = ensureAudioGraph();
    if (g && g.ctx.state === 'suspended') g.ctx.resume();
  } else {
    setSilenceBoost(false);
  }
}

/** Turn volume normalization on/off. */
function setNormalize(on) {
  state.normalize = on;
  localStorage.setItem('normalize', on ? '1' : '0');
  el.normalizeBtn.setAttribute('aria-pressed', String(on));
  if (on) {
    const g = ensureAudioGraph();
    if (g && g.ctx.state === 'suspended') g.ctx.resume();
    if (state.playing) startNormalization(state.playing);
  } else {
    setNormGain(1, 0.3);
    state.norm = null;
  }
}

/**
 * Smoothly ramp an AudioParam to `value` over `ramp` seconds, on every graph
 * that currently exists — `select` picks the right node out of each graph
 * (e.g. `(g) => g.voiceHighpass.frequency`), same broadcast reasoning as
 * setNormGain: the shadow element's graph, if any, should track the same
 * settings the active one has.
 */
function rampParam(select, value, ramp = 0.3) {
  for (const g of allGraphs()) {
    const param = select(g);
    const t = g.ctx.currentTime;
    param.cancelScheduledValues(t);
    param.setValueAtTime(param.value, t);
    param.linearRampToValueAtTime(value, t + ramp);
  }
}

/** Turn the Voice Boost EQ (highpass + presence lift) on/off. */
function setVoiceBoost(on) {
  state.voiceBoost = on;
  localStorage.setItem('voiceBoost', on ? '1' : '0');
  el.voiceBoostBtn.setAttribute('aria-pressed', String(on));
  const g = ensureAudioGraph();
  if (!g) return;
  if (g.ctx.state === 'suspended') g.ctx.resume();
  rampParam((gr) => gr.voiceHighpass.frequency, on ? VOICE_HIGHPASS_ON_HZ : VOICE_HIGHPASS_OFF_HZ);
  rampParam((gr) => gr.voicePresence.gain, on ? VOICE_PRESENCE_GAIN_DB : 0);
}

/** Sends the current playback snapshot to Discord Rich Presence, if enabled. */
function pushDiscordActivity() {
  if (!state.discordPresence || !state.playing) return;
  window.api.updateDiscordActivity({
    title: state.playing.title,
    chapterLabel: el.nowChapter.textContent || '',
    isPlaying: !el.audio.paused,
  });
}

/** Turn Discord Rich Presence on/off. Off by default — see the state.discordPresence comment. */
function setDiscordPresence(on) {
  state.discordPresence = on;
  localStorage.setItem('discordPresence', on ? '1' : '0');
  el.discordBtn.setAttribute('aria-pressed', String(on));
  window.api.setDiscordPresenceEnabled(on);
  if (on) pushDiscordActivity();
}

/** How far to rewind on resume, based on how long playback was paused. */
function resumeRewindSeconds(pausedMs) {
  const minutes = pausedMs / 60000;
  if (minutes < 0.5) return 0; // barely paused — don't move
  if (minutes < 5) return 3;
  if (minutes < 60) return 10;
  return 20; // came back much later
}

/**
 * Seek to a whole-book position, switching track if needed.
 * `autoplay` keeps playback going when the jump crosses a file boundary.
 */
function seekTo(globalSeconds, { autoplay = null } = {}) {
  const book = state.playing;
  if (!book) return;

  const total = effectiveDuration(book);
  const target = Math.max(0, total ? Math.min(globalSeconds, total - 0.5) : globalSeconds);
  const index = trackIndexAt(book, target);
  const track = book.tracks[index];
  const local = Math.max(0, target - track.offset);
  const shouldPlay = autoplay ?? !el.audio.paused;

  const applyLocal = (seconds) => {
    if (!Number.isFinite(el.audio.duration)) return false;
    el.audio.currentTime = Math.min(seconds, Math.max(0, el.audio.duration - 0.25));
    return true;
  };

  if (index !== state.trackIndex) {
    state.trackIndex = index;
    primeNextTrack(book, index);
    // Read at fire time, so a second seek landing on the same loading track wins.
    state.pendingSeek = local;
    el.audio.src = track.url;
    el.audio.load();
    el.audio.addEventListener('loadedmetadata', () => {
      applyLocal(state.pendingSeek ?? 0);
      state.pendingSeek = null;
      if (shouldPlay) el.audio.play().catch(() => {});
      updateTimeUI();
    }, { once: true });
  } else if (!applyLocal(local)) {
    // Track still loading; let the pending handler place us.
    state.pendingSeek = local;
  }

  updateTimeUI();
}

/**
 * Buffers the next track's file into the idle shadow element ahead of the
 * boundary. What actually stalls a cold track switch isn't disk I/O (these
 * are local files, and fast) but each <audio> element's own demuxer/decoder
 * pipeline startup — so the fix is a second, already-warm element ready to
 * take over outright (see promoteShadow), not just a network/cache prefetch
 * on the same element.
 */
function primeNextTrack(book, index) {
  const next = book.tracks[index + 1];
  if (!next || primedForUrl === next.url) return;

  if (!shadowEl) {
    shadowEl = document.createElement('audio');
    shadowEl.preload = 'auto';
    shadowEl.crossOrigin = 'anonymous';
    shadowEl.preservesPitch = true;
    shadowEl.style.display = 'none';
    document.body.appendChild(shadowEl);
    attachPlaybackListeners(shadowEl);
  }

  primedForUrl = next.url;
  shadowEl.pause();
  shadowEl.defaultPlaybackRate = state.baseSpeed;
  shadowEl.src = next.url;
  shadowEl.load();
  if (audioGraph) ensureShadowGraph();
}

/**
 * Hands playback straight to the shadow element when it's already primed for
 * exactly `book.tracks[index]` — a same-tick swap with no fresh load, which
 * is what makes the boundary gapless. Returns false (nothing changed) if the
 * shadow isn't ready for this exact track, e.g. after a seek/chapter-jump
 * that skipped past the one it had buffered — the caller falls back to the
 * normal (cold) seekTo() path in that case, same as before this existed.
 */
function promoteShadow(book, index) {
  const track = book.tracks[index];
  if (!shadowEl || primedForUrl !== track.url || shadowEl.readyState < 2) return false;

  const prevActive = el.audio;
  const prevGraph = audioGraph;
  el.audio = shadowEl;
  audioGraph = shadowGraph;
  shadowEl = prevActive;
  shadowGraph = prevGraph;
  primedForUrl = null;

  state.trackIndex = index;
  state.pausedAt = 0;
  state.silenceBoosting = false;
  el.audio.currentTime = 0;
  ensureAudioGraph(); // self-heals if a feature was toggled on after this element was primed
  applyVolume();
  el.audio.defaultPlaybackRate = state.baseSpeed;
  el.audio.playbackRate = state.baseSpeed;
  el.audio.play().catch(() => {});

  // Demote the old (just-finished) element back to a clean, idle shadow slot.
  shadowEl.pause();
  shadowEl.removeAttribute('src');
  shadowEl.load();

  primeNextTrack(book, index);
  updateTimeUI();
  return true;
}

function updateTimeUI() {
  const book = state.playing;
  const total = effectiveDuration(book);
  const position = globalTime();

  el.timeCurrent.textContent = formatTime(position);
  el.timeTotal.textContent = formatTime(total);
  if (!state.seeking && total > 0) {
    el.seek.value = String(Math.round((position / total) * 1000));
  }
  if (!state.seeking) renderSeekWaveform();
  if (book && state.current?.id === book.id) updateBookPrimary();

  if (book?.chapters.length) {
    const idx = chapterAt(book, position);
    if (idx >= 0) {
      const ch = book.chapters[idx];
      const prefix = book.kind === 'multi' ? `${idx + 1}/${book.chapters.length}` : `${idx + 1}`;
      el.nowChapter.textContent = `${prefix}. ${ch.title}`;
      if (state.current?.id === book.id) highlightChapter(idx);
      if (idx !== state.playingChapterIndex) {
        state.playingChapterIndex = idx;
        // A handful of enhanced audiobooks embed per-chapter artwork (see
        // mp4-chapters.js's readChapterImages) — show it in the mini-player
        // and OS media flyout while that chapter is active, falling back to
        // the book cover for the (vast majority of) chapters without one.
        const artUrl = ch.imageUrl || book.coverUrl;
        el.miniCover.src = artUrl || '';
        if (navigator.mediaSession?.metadata) {
          navigator.mediaSession.metadata.album = `${prefix}. ${ch.title}`;
          // Match setMediaSessionMetadata's original book-open-time
          // behavior for "nothing to show" ([], not a one-item array with
          // an empty src) -- most books have neither a chapter image nor
          // (rarely) no cover at all.
          navigator.mediaSession.metadata.artwork = artUrl
            ? [{ src: artUrl, sizes: '512x512', type: 'image/jpeg' }]
            : [];
        }
        pushDiscordActivity();
        updateReadAlong(idx);
      }
      updateReadAlongProgress(idx, position);
    }
  }

  if ('mediaSession' in navigator && Number.isFinite(total) && total > 0 && position <= total) {
    try {
      navigator.mediaSession.setPositionState({ duration: total, position, playbackRate: el.audio.playbackRate || 1 });
    } catch {
      // Chromium throws if duration/position momentarily disagree mid-seek — harmless, next tick corrects it.
    }
  }

  updateCaption();
}

function jumpChapter(delta) {
  const book = state.playing;
  const position = globalTime();
  if (!book?.chapters.length) { seekTo(position + delta * 30); return; }

  const idx = chapterAt(book, position);
  // A "previous" press early in a chapter goes back one; later, it restarts the current one.
  if (delta < 0 && position - book.chapters[idx].start > 3) {
    seekTo(book.chapters[idx].start);
    return;
  }
  const target = Math.max(0, Math.min(book.chapters.length - 1, idx + delta));
  seekTo(book.chapters[target].start);
}

// Wall-clock timestamp of the last flushProgress() call, regardless of
// whether it added listening time -- lets each call compute the real time
// elapsed since the previous one. Deliberately wall-clock, not a delta of
// `position`: position-delta would over-count at faster-than-1x speed (2s
// of position per 1 real second at 2x) and go negative on rewind, both
// wrong for "time actually spent listening" as a habit/streak stat.
let lastActivityCheckpoint = Date.now();

function flushProgress() {
  const book = state.playing;
  if (!book) return;
  // Must be read before anything below touches el.audio/state -- this is
  // what stops the *other* four flushProgress() call sites (pause, seek,
  // speed-change, book-switch) from recording phantom listening time when
  // they fire while audio is already paused (e.g. switching books while the
  // old one sits paused). Only the periodic 5s tick is naturally gated on
  // playing state; the others aren't, so this function has to gate itself.
  const wasPlaying = !el.audio.paused;

  const position = globalTime();
  if (!Number.isFinite(position)) return;

  const duration = effectiveDuration(book);
  const speed = Number(el.speed.value) || 1;
  state.progress[book.id] = {
    ...state.progress[book.id],
    position,
    duration,
    finished: window.api.isFinishedByPosition(position, duration),
    speed,
    updatedAt: Date.now(),
  };

  const payload = { bookId: book.id, position, duration, speed };
  if (wasPlaying) {
    // Capped ~10s: tolerates the 5s interval's normal jitter while
    // rejecting a sleep/resume gap or debugger pause being counted as hours
    // of listening. Accepted trade-off, not a bug: the `pause` handler's own
    // flushProgress() call runs *after* audio has already paused, so up to
    // ~5s between the last periodic tick and the pause action goes
    // uncounted here -- a bounded undercount is a much safer failure mode
    // than the overcount this whole gate exists to avoid.
    payload.elapsedSeconds = Math.max(0, Math.min((Date.now() - lastActivityCheckpoint) / 1000, 10));
  }
  window.api.saveProgress(payload);
  lastActivityCheckpoint = Date.now();
}

/* ---------------- sleep timer ---------------- */

/** Actual audio volume is the user's setting scaled by the sleep fade. */
function applyVolume() {
  const v = Math.max(0, Math.min(1, state.userVolume * state.sleep.fadeGain));
  if (audioGraph) {
    // Volume is a graph node once routed; keep the element(s) at unity.
    for (const g of allGraphs()) g.volumeGain.gain.setTargetAtTime(v, g.ctx.currentTime, 0.015);
    el.audio.volume = 1;
    if (shadowEl) shadowEl.volume = 1;
  } else {
    el.audio.volume = v;
    if (shadowEl) shadowEl.volume = v;
  }
}

/**
 * Real-world seconds until the timer should fire, or Infinity when off.
 * Chapter/book modes are measured in book-time and divided by the playback rate
 * so the fade and countdown track wall-clock time, not audio time.
 */
function sleepRemaining() {
  const s = state.sleep;
  if (s.mode === 'off') return Infinity;
  if (s.mode === 'duration') return s.remainingMs / 1000;

  const book = state.playing;
  if (!book) return Infinity;
  const rate = el.audio.playbackRate || 1;
  const position = globalTime();

  if (s.mode === 'book') return (effectiveDuration(book) - position) / rate;

  // End of chapter (falls back to end of book when the book has no chapters).
  if (!book.chapters.length) return (effectiveDuration(book) - position) / rate;
  const idx = chapterAt(book, position);
  const end = book.chapters[idx]?.end ?? effectiveDuration(book);
  return (end - position) / rate;
}

let sleepLastTick = performance.now();

function sleepTick() {
  const now = performance.now();
  const dt = now - sleepLastTick;
  sleepLastTick = now;

  const s = state.sleep;
  if (s.mode === 'off') return;

  // The duration budget only burns down while audio is actually playing.
  if (s.mode === 'duration' && !el.audio.paused) {
    s.remainingMs = Math.max(0, s.remainingMs - dt);
  }

  const remaining = sleepRemaining();

  // The fade only advances while playing, so pausing near the end doesn't
  // silently dim the audio and leave it quiet on resume.
  if (!el.audio.paused) {
    const gain = remaining >= SLEEP_FADE_SEC ? 1 : Math.max(0, remaining / SLEEP_FADE_SEC);
    if (gain !== s.fadeGain) { s.fadeGain = gain; applyVolume(); }
  }

  el.sleep?.classList.toggle('fading', !el.audio.paused && remaining < SLEEP_FADE_SEC);
  updateSleepLabel(remaining);

  if (remaining <= 0.1 && !el.audio.paused) fireSleep();
}

function fireSleep() {
  el.audio.pause();
  state.sleep.firedPaused = true;
  // Restore the fade for next time; audio is paused so nothing jumps.
  state.sleep.fadeGain = 1;
  applyVolume();
  setSleepMode('off', undefined, { keepExtend: true });
}

function updateSleepLabel(remaining) {
  const s = state.sleep;
  if (s.mode === 'off') { el.sleepLabel.textContent = 'Sleep'; return; }
  if (s.mode === 'duration' || Number.isFinite(remaining)) {
    el.sleepLabel.textContent = formatTime(Math.max(0, remaining));
  } else {
    el.sleepLabel.textContent = s.mode === 'chapter' ? 'Chapter' : 'Book';
  }
}

/**
 * @param {'off'|'duration'|'chapter'|'book'} mode
 * @param {number} [seconds] duration in seconds (duration mode only)
 * @param {{keepExtend?: boolean}} [opts]
 */
function setSleepMode(mode, seconds, opts = {}) {
  const s = state.sleep;
  s.mode = mode;
  if (mode === 'duration') s.remainingMs = (seconds || 0) * 1000;
  if (mode === 'off') {
    s.fadeGain = 1;
    applyVolume();
  }
  sleepLastTick = performance.now();

  const active = mode !== 'off';
  el.sleep?.classList.toggle('active', active);
  el.sleep?.classList.remove('fading');
  // Offer "+5 minutes" while a timer runs, or right after one fired.
  el.sleepSnooze?.classList.toggle('hidden', !active && !opts.keepExtend);

  for (const opt of el.sleepMenu.querySelectorAll('.sleep-opt')) {
    const val = opt.dataset.sleep;
    const selected = (mode === 'chapter' && val === 'chapter')
      || (mode === 'book' && val === 'book')
      || (mode === 'duration' && Number(val) * 1000 === s.remainingMs);
    opt.classList.toggle('selected', selected);
  }
  updateSleepLabel(sleepRemaining());
}

function openSleepMenu(open) {
  el.sleepMenu.classList.toggle('hidden', !open);
  el.sleepBtn.setAttribute('aria-expanded', String(open));
}

el.sleepBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  openSleepMenu(el.sleepMenu.classList.contains('hidden'));
});

el.sleepMenu.addEventListener('click', (e) => {
  const opt = e.target.closest('.sleep-opt');
  if (!opt) return;
  const val = opt.dataset.sleep;

  if (val === 'off') setSleepMode('off');
  else if (val === 'chapter') setSleepMode('chapter');
  else if (val === 'book') setSleepMode('book');
  else if (val === 'snooze') {
    // Extend by five minutes; if the timer already fired, pick playback back up.
    setSleepMode('duration', 300);
    if (el.audio.paused && state.playing) el.audio.play().catch(() => {});
  } else {
    setSleepMode('duration', Number(val));
  }
  openSleepMenu(false);
});

// Close the menu when clicking elsewhere.
document.addEventListener('click', (e) => {
  if (!el.sleep?.contains(e.target)) openSleepMenu(false);
});

setInterval(sleepTick, 200);

/* ---------------- events ---------------- */

// Shared by the play button, the OS media keys (mediaSession), and the
// taskbar thumbbar button, so "pause" always behaves the same way everywhere.
function pauseWithBookmark() {
  addBookmark({ auto: true });
  el.audio.pause();
}

function togglePlayPause() {
  if (el.audio.paused) {
    el.audio.play().catch((err) => console.error('playback failed:', err));
  } else {
    pauseWithBookmark();
  }
}

el.playBtn.addEventListener('click', togglePlayPause);

/**
 * Wires the five playback-state listeners this app cares about onto one
 * <audio> element. Called for the primary element below, and again, lazily,
 * for the shadow element the first time gapless priming creates one (see
 * primeNextTrack) — both elements carry the same listeners so whichever one
 * ends up as `el.audio` after a promotion (see promoteShadow) just keeps
 * working, with nothing to re-wire. Each callback bails unless it fired on
 * whichever element `el.audio` currently points to, so events from the
 * other (idle/preloading) element never reach this app's playback-state
 * logic.
 */
function attachPlaybackListeners(element) {
  element.addEventListener('play', (e) => {
    if (e.currentTarget !== el.audio) return;
    el.playIcon.setAttribute('href', '#icon-pause');
    el.playBtn.setAttribute('aria-label', 'Pause');
    updateBookPrimary();
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'playing';
    window.api.setPlayingState(true);
    pushDiscordActivity();

    // A Web Audio graph can only be built during/after a user gesture; first play
    // is our chance. Resume it too — the context suspends when idle. Must check
    // every feature that routes through the graph: missing one here means audio
    // can go completely silent (not just "wrong EQ") whenever the context has
    // suspended and this was the only enabled feature to leave it that way.
    if (state.skipSilence || state.normalize || state.voiceBoost) {
      const g = ensureAudioGraph();
      if (g && g.ctx.state === 'suspended') g.ctx.resume();
    }

    if (state.sleep.firedPaused) {
      // Resuming after the sleep timer stopped us: rewind a fixed amount so you
      // don't wake up having missed the last thing you heard.
      state.sleep.firedPaused = false;
      seekTo(globalTime() - SLEEP_REWIND_SEC);
    } else if (state.pausedAt) {
      // Rewind a little on resume, scaled to how long you were away.
      const rewind = resumeRewindSeconds(Date.now() - state.pausedAt);
      if (rewind > 0) seekTo(globalTime() - rewind);
    }
    state.pausedAt = 0;
  });

  element.addEventListener('pause', (e) => {
    if (e.currentTarget !== el.audio) return;
    el.playIcon.setAttribute('href', '#icon-play');
    el.playBtn.setAttribute('aria-label', 'Play');
    updateBookPrimary();
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused';
    window.api.setPlayingState(false);
    pushDiscordActivity();
    state.pausedAt = Date.now();
    flushProgress();
  });

  element.addEventListener('timeupdate', (e) => {
    if (e.currentTarget === el.audio) updateTimeUI();
  });

  // A track ending mid-book just means the next file starts; only the last
  // one is really "the end". If the next track is already primed in the
  // shadow element, hand off to it directly (promoteShadow) instead of
  // loading fresh — that's what makes the boundary gapless.
  element.addEventListener('ended', (e) => {
    if (e.currentTarget !== el.audio) return;
    const book = state.playing;
    if (book && state.trackIndex < book.tracks.length - 1) {
      const nextIndex = state.trackIndex + 1;
      if (!promoteShadow(book, nextIndex)) {
        seekTo(book.tracks[nextIndex].offset, { autoplay: true });
      }
      return;
    }
    flushProgress();
    renderLibrary();
  });

  // A failed load fires 'error' instead of 'loadedmetadata' — and playback in
  // seekTo() is entirely gated on 'loadedmetadata', so without this the player
  // just sits there silently on a bad file: the click visibly does nothing,
  // with no indication why short of opening DevTools.
  element.addEventListener('error', (e) => {
    if (e.currentTarget !== el.audio) {
      // The shadow element failed while priming ahead of time — drop the
      // stale prime so the boundary falls back to a normal (cold) load
      // instead of promoting a broken element.
      if (e.currentTarget === shadowEl) primedForUrl = null;
      return;
    }
    const err = el.audio.error;
    if (!err) return;
    console.error(`audio error (code ${err.code}):`, err.message);
    // Mirror it into diagnostic.log alongside what the media protocol did.
    // On its own "SRC_NOT_SUPPORTED" says nothing about *why* — pairing it
    // with the protocol's side (403/404/served) is what makes it diagnosable.
    const codeNames = { 1: 'ABORTED', 2: 'NETWORK', 3: 'DECODE', 4: 'SRC_NOT_SUPPORTED' };
    window.api.reportMediaError?.({
      code: err.code,
      codeName: codeNames[err.code] ?? String(err.code),
      message: err.message,
      src: el.audio.currentSrc || el.audio.src || null,
      title: state.playing?.title ?? null,
    });
    if (state.playing) {
      const reason = err.code === MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED
        ? 'unsupported or corrupted file'
        : err.code === MediaError.MEDIA_ERR_DECODE
          ? 'the file could not be decoded'
          : 'could not load the file';
      showToast(`Couldn't play "${state.playing.title}" — ${reason}.`);
    }
  });
}

attachPlaybackListeners(el.audio);

// Persist every 5s while playing so a hard crash loses very little.
setInterval(() => { if (!el.audio.paused) flushProgress(); }, 5000);
window.addEventListener('beforeunload', flushProgress);

el.seek.addEventListener('input', () => {
  state.seeking = true;
  showSeekPreview(Number(el.seek.value) / 1000);
  renderSeekWaveform();
});
el.seek.addEventListener('change', () => {
  const total = effectiveDuration(state.playing);
  state.seeking = false;
  hideSeekPreview();
  if (total > 0) { seekTo((Number(el.seek.value) / 1000) * total); flushProgress(); }
});

// Hover preview (before/without dragging) — mousemove over the wrap covers
// both the canvas and the real input, since the canvas has pointer-events:
// none. Dragging already gets its own live preview from the 'input' handler
// above, which also fires for keyboard-driven dragging (arrow keys) that
// this pointermove handler would never see.
el.seekWrap.addEventListener('pointermove', (e) => {
  if (state.seeking) return;
  const rect = el.seekWrap.getBoundingClientRect();
  if (rect.width <= 0) return;
  showSeekPreview((e.clientX - rect.left) / rect.width);
});
el.seekWrap.addEventListener('pointerleave', () => {
  if (!state.seeking) hideSeekPreview();
});

el.back30Btn.addEventListener('click', () => seekTo(globalTime() - state.skipAmount));
el.fwd30Btn.addEventListener('click', () => seekTo(globalTime() + state.skipAmount));
el.skipAmountSelect.addEventListener('change', () => applySkipAmount(el.skipAmountSelect.value));
el.prevChapterBtn.addEventListener('click', () => jumpChapter(-1));
el.nextChapterBtn.addEventListener('click', () => jumpChapter(1));

el.speed.addEventListener('change', () => { applySpeed(Number(el.speed.value)); flushProgress(); });
el.volume.addEventListener('input', () => { state.userVolume = Number(el.volume.value); applyVolume(); });

el.backBtn.addEventListener('click', goBack);
// Debounced: renderLibrary re-filters/sorts/groups the whole library, which
// on a large one is too expensive to re-run synchronously on every keystroke.
let searchDebounceTimer = null;
el.search.addEventListener('input', () => {
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(renderLibrary, 150);
});

el.chapterSearch.addEventListener('input', () => { if (state.current) renderChapters(state.current); });
el.chapterSearch.addEventListener('keydown', (e) => {
  e.stopPropagation(); // don't let typed letters/space trigger player shortcuts, and
                        // (since the global handler already skips input targets
                        // anyway) keep Escape here from also triggering goBack
  if (e.key === 'Escape') {
    if (el.chapterSearch.value) {
      el.chapterSearch.value = '';
      if (state.current) renderChapters(state.current);
    } else {
      el.chapterSearch.blur();
    }
  }
});

el.groupToggle.addEventListener('click', () => {
  state.groupSeries = !state.groupSeries;
  localStorage.setItem('groupSeries', state.groupSeries ? '1' : '0');
  el.groupToggle.setAttribute('aria-pressed', String(state.groupSeries));
  el.main.scrollTop = 0;
  renderGrid();
});

el.sortSelect.addEventListener('change', () => {
  state.sort = el.sortSelect.value;
  localStorage.setItem('sort', state.sort);
  el.main.scrollTop = 0;
  renderGrid();
});

el.genreSelect.addEventListener('change', () => {
  state.genreFilter = el.genreSelect.value;
  el.main.scrollTop = 0;
  renderGrid();
});

el.skipSilenceBtn.addEventListener('click', () => setSkipSilence(!state.skipSilence));
el.normalizeBtn.addEventListener('click', () => setNormalize(!state.normalize));
el.voiceBoostBtn.addEventListener('click', () => setVoiceBoost(!state.voiceBoost));
el.discordBtn.addEventListener('click', () => setDiscordPresence(!state.discordPresence));

el.filterTabs.addEventListener('click', (e) => {
  const tab = e.target.closest('.filter-tab');
  if (!tab) return;
  state.filter = tab.dataset.filter;
  for (const t of el.filterTabs.querySelectorAll('.filter-tab')) {
    t.classList.toggle('active', t === tab);
  }
  el.main.scrollTop = 0;
  renderLibrary();
});

function reportFolderError(action, err) {
  console.error(`[folders] ${action} failed:`, err);
  showToast(`Could not ${action} — try again.`);
}

el.addFolderBtn.addEventListener('click', () => window.api.addFolder()
  .then((next) => { applyState(next); renderFoldersMenu(); })
  .catch((err) => reportFolderError('add that folder', err)));
el.emptyAddBtn.addEventListener('click', () => window.api.addFolder()
  .then(applyState)
  .catch((err) => reportFolderError('add that folder', err)));
// Doubles as "Cancel scan" while a scan is running (see onScanProgress below)
// rather than sitting disabled — a scan started by accident on a large
// library used to hold this button hostage until it finished.
el.rescanBtn.addEventListener('click', () => {
  if (lastScanProgress.scanning) {
    el.rescanBtn.disabled = true; // until the scan actually stops
    el.rescanBtn.textContent = 'Cancelling…';
    window.api.cancelScan().catch(() => {});
    return;
  }
  window.api.rescan()
    .then(applyState)
    .catch((err) => reportFolderError('rescan the library', err));
});

/** Undo side of "Reset progress": puts the exact prior position/speed back. */
async function restoreProgress(book, previous) {
  state.progress[book.id] = previous;
  await window.api.saveProgress({
    bookId: book.id,
    position: previous.position,
    duration: previous.duration,
    speed: previous.speed,
  });
  // saveProgress only knows position/duration/speed; a manual finished mark
  // needs its own round trip or it'd be lost (the record was just deleted, so
  // there's nothing server-side for saveProgress to carry it forward from).
  if (previous.finishedOverride != null) {
    state.progress = await window.api.setFinished({ bookId: book.id, finished: previous.finishedOverride });
  }
  if (state.playing?.id === book.id) {
    applySpeed(previous.speed ?? 1);
    seekTo(previous.position, { autoplay: false });
  }
  renderLibrary();
  if (state.current?.id === book.id) updateFinishedButton(state.current);
}

el.resetProgressBtn.addEventListener('click', async () => {
  if (!state.current) return;
  const book = state.current;
  const previous = state.progress[book.id];
  if (!previous) return; // nothing was recorded — nothing to reset or undo

  state.progress = await window.api.clearProgress(book.id);
  if (state.playing?.id === book.id) seekTo(0, { autoplay: false });
  renderLibrary();
  updateFinishedButton(book); // clearing progress also clears any manual finished mark

  showToast('Progress reset.', () => restoreProgress(book, previous));
});

el.finishedToggleBtn.addEventListener('click', () => {
  if (!state.current) return;
  const book = state.current;
  const currentlyFinished = isFinished(state.progress[book.id]);
  setBookFinished(book, !currentlyFinished);
});

/**
 * Removes a book from the library, optionally trashing its files too.
 * Shared by the book detail view's buttons (book = state.current) and the
 * grid's right-click context menu (book = whatever card was right-clicked,
 * which may not be open at all). Mirrors removeDuplicateCopy's
 * confirm-then-call-then-toast shape, but applies the returned fresh state
 * directly (applyState) instead of a local row.remove() -- applyState
 * already handles both "was viewing this book -> back to the library" and
 * "was just looking at the grid -> nothing else to do" on its own.
 */
async function deleteBookFlow(book, deleteFiles, button) {
  const msg = deleteFiles
    ? `Delete "${book.title}"?\n\n${book.sourceDir}\n\n`
      + 'Its files will be moved to the Recycle Bin, and all progress, bookmarks, and other '
      + "data for it will be removed. You can restore the files from the Recycle Bin if this "
      + 'was a mistake, but the library data cannot be recovered.'
    : `Remove "${book.title}" from your library?\n\n`
      + 'The files on disk are not touched, but progress, bookmarks, and other data for it '
      + 'will be removed.';
  if (!window.confirm(msg)) return;

  if (button) button.disabled = true;
  const result = await window.api.deleteBook({ bookId: book.id, deleteFiles });
  if (!result.ok) {
    showToast(result.error || 'Could not remove that book.');
    if (button) button.disabled = false;
    return;
  }

  if (state.playing?.id === book.id) {
    el.audio.pause();
    state.playing = null;
    state.trackIndex = -1;
  }
  applyState(result.state);
  showToast(
    result.partial
      ? 'Removed from library (some files could not be moved to the Recycle Bin).'
      : (deleteFiles ? 'Book deleted.' : 'Removed from library.'),
  );
}
el.removeBookBtn.addEventListener('click', () => {
  if (state.current) deleteBookFlow(state.current, false, el.removeBookBtn);
});
el.deleteBookBtn.addEventListener('click', () => {
  if (state.current) deleteBookFlow(state.current, true, el.deleteBookBtn);
});

/* ---------------- library card right-click menu ---------------- */

let contextMenuBookId = null;

function closeCardContextMenu() {
  if (el.cardContextMenu.classList.contains('hidden')) return;
  el.cardContextMenu.classList.add('hidden');
  contextMenuBookId = null;
}

/** Opens the menu at (x, y), clamped so it never renders off the right/bottom edge. */
function openCardContextMenu(bookId, x, y) {
  contextMenuBookId = bookId;
  el.cardContextMenu.classList.remove('hidden');
  // Measure after unhiding -- offsetWidth/Height are 0 on a display:none element.
  const { offsetWidth: w, offsetHeight: h } = el.cardContextMenu;
  el.cardContextMenu.style.left = `${Math.min(x, window.innerWidth - w - 4)}px`;
  el.cardContextMenu.style.top = `${Math.min(y, window.innerHeight - h - 4)}px`;
}

el.grid.addEventListener('contextmenu', (e) => {
  const card = e.target.closest('.card');
  if (!card || !card.dataset.bookId) return; // series tiles have no per-book delete action
  e.preventDefault();
  openCardContextMenu(card.dataset.bookId, e.clientX, e.clientY);
});

el.cardContextRemove.addEventListener('click', () => {
  const bookId = contextMenuBookId;
  closeCardContextMenu();
  const book = state.books.find((b) => b.id === bookId);
  if (book) deleteBookFlow(book, false);
});
el.cardContextDelete.addEventListener('click', () => {
  const bookId = contextMenuBookId;
  closeCardContextMenu();
  const book = state.books.find((b) => b.id === bookId);
  if (book) deleteBookFlow(book, true);
});

document.addEventListener('click', (e) => {
  if (!el.cardContextMenu.contains(e.target)) closeCardContextMenu();
});
el.main.addEventListener('scroll', closeCardContextMenu);

el.bookmarkBtn.addEventListener('click', () => addBookmark());
el.bookmarkHereBtn.addEventListener('click', () => addBookmark());
el.bookmarkExportBtn.addEventListener('click', async () => {
  if (!state.current) return;
  el.bookmarkExportBtn.disabled = true;
  try {
    const result = await window.api.exportBookmarks(state.current.id);
    if (result.canceled) return;
    showToast(result.ok ? `Bookmarks saved to ${result.path}` : result.error || 'Could not export the bookmarks.');
  } finally {
    el.bookmarkExportBtn.disabled = false;
  }
});

/* ----------------
 * Online metadata lookup (Open Library) — opt-in, user-initiated only.
 * Nothing here runs automatically; every network call traces back to a click
 * in this modal. Series-splitting (part of the original roadmap ask) isn't
 * attempted: Open Library's series data is too sparse/inconsistent across
 * this library's real books to build a reliable feature on, so this stays
 * scoped to title/author/description/cover correction.
 * ---------------- */

function closeMetadataModal() {
  el.metadataModal.classList.add('hidden');
  state.metadataResults = [];
  state.metadataPicked = null;
}

function showMetadataResultsPane() {
  el.metadataOptIn.classList.add('hidden');
  el.metadataSearchUI.classList.remove('hidden');
  el.metadataPreview.classList.add('hidden');
  el.metadataResults.classList.remove('hidden');
}

function openMetadataModal() {
  if (!state.current) return;
  el.metadataModal.classList.remove('hidden');
  el.metadataStatus.textContent = '';
  el.metadataResults.replaceChildren();
  state.metadataResults = [];
  state.metadataPicked = null;
  el.metadataPreview.classList.add('hidden');

  if (!state.onlineMetadataEnabled) {
    el.metadataOptIn.classList.remove('hidden');
    el.metadataSearchUI.classList.add('hidden');
    return;
  }

  showMetadataResultsPane();
  el.metadataQuery.value = [state.current.title, state.current.author].filter(Boolean).join(' ');
  el.metadataQuery.focus();
  el.metadataQuery.select();
}

el.metadataLookupBtn.addEventListener('click', openMetadataModal);
el.metadataModalClose.addEventListener('click', closeMetadataModal);
el.metadataOptInCancel.addEventListener('click', closeMetadataModal);
el.metadataModal.addEventListener('click', (e) => {
  if (e.target === el.metadataModal) closeMetadataModal();
});
el.metadataModal.addEventListener('keydown', (e) => {
  // Stop this from also reaching the document-level Escape handler, which
  // would otherwise interpret it as "close the book view" once this modal
  // closes (e.g. when focus is on a button rather than the search input).
  if (e.key === 'Escape') { e.stopPropagation(); closeMetadataModal(); }
});

el.metadataOptInEnable.addEventListener('click', () => {
  state.onlineMetadataEnabled = true;
  localStorage.setItem('onlineMetadataEnabled', '1');
  showMetadataResultsPane();
  el.metadataQuery.value = [state.current.title, state.current.author].filter(Boolean).join(' ');
  el.metadataQuery.focus();
  el.metadataQuery.select();
});

function renderMetadataResults(results) {
  state.metadataResults = results;
  el.metadataResults.replaceChildren();
  for (const [index, r] of results.entries()) {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'metadata-result';
    btn.dataset.index = String(index);

    const img = document.createElement('img');
    img.className = 'metadata-result-thumb';
    img.alt = '';
    if (r.coverThumbUrl) img.src = r.coverThumbUrl;

    const info = document.createElement('div');
    info.className = 'metadata-result-info';
    const title = document.createElement('div');
    title.className = 'metadata-result-title';
    title.textContent = r.title;
    const sub = document.createElement('div');
    sub.className = 'metadata-result-sub';
    sub.textContent = [r.authors.join(', '), r.year].filter(Boolean).join(' · ') || 'Unknown author';
    info.append(title, sub);

    btn.append(img, info);
    li.append(btn);
    el.metadataResults.append(li);
  }
}

el.metadataSearchForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const query = el.metadataQuery.value.trim();
  el.metadataPreview.classList.add('hidden');
  if (!query) return;

  el.metadataStatus.textContent = 'Searching…';
  el.metadataResults.replaceChildren();
  const result = await window.api.searchMetadata(query);

  if (!result.ok) {
    el.metadataStatus.textContent = result.error;
    return;
  }
  if (!result.results.length) {
    el.metadataStatus.textContent = 'No matches found.';
    renderMetadataResults([]);
    return;
  }
  el.metadataStatus.textContent = `${result.results.length} result${result.results.length === 1 ? '' : 's'}`;
  renderMetadataResults(result.results);
});

el.metadataResults.addEventListener('click', async (e) => {
  const btn = e.target.closest('.metadata-result');
  if (!btn) return;
  const candidate = state.metadataResults[Number(btn.dataset.index)];
  if (!candidate) return;

  state.metadataPicked = candidate;
  el.metadataResults.classList.add('hidden');
  el.metadataPreview.classList.remove('hidden');
  el.metadataPreviewCover.src = candidate.coverThumbUrl || '';
  el.metadataPreviewTitle.textContent = candidate.title;
  el.metadataPreviewAuthor.textContent = candidate.authors.join(', ') || 'Unknown author';
  el.metadataPreviewDesc.textContent = 'Loading description…';
  el.metadataApplyBtn.disabled = true;

  const desc = await window.api.previewMetadata(candidate.key);
  // The user may have picked a different candidate (or navigated away) while
  // this was in flight — only apply the result if it's still the active pick.
  if (state.metadataPicked !== candidate) return;
  candidate.description = desc.ok ? desc.description : '';
  el.metadataPreviewDesc.textContent = candidate.description
    || 'No description available from Open Library for this edition.';
  el.metadataApplyBtn.disabled = false;
});

el.metadataBackBtn.addEventListener('click', () => {
  el.metadataPreview.classList.add('hidden');
  el.metadataResults.classList.remove('hidden');
  state.metadataPicked = null;
});

el.metadataApplyBtn.addEventListener('click', async () => {
  const candidate = state.metadataPicked;
  const book = state.current;
  if (!candidate || !book) return;

  el.metadataApplyBtn.disabled = true;
  el.metadataApplyBtn.textContent = 'Applying…';
  try {
    const next = await window.api.applyMetadata({
      bookId: book.id,
      title: candidate.title,
      author: candidate.authors.join(', '),
      description: candidate.description || '',
      coverId: candidate.coverId,
      source: 'openlibrary',
      sourceKey: candidate.key,
    });
    patchBooks(next.book ? [next.book] : []);
    closeMetadataModal();
    showToast(`Applied "${candidate.title}" from Open Library.`);
  } finally {
    el.metadataApplyBtn.disabled = false;
    el.metadataApplyBtn.textContent = 'Apply to this book';
  }
});

el.metadataRevertBtn.addEventListener('click', async () => {
  if (!state.current) return;
  const next = await window.api.clearMetadata(state.current.id);
  patchBooks(next.book ? [next.book] : []);
  showToast('Reverted to the file\'s own tags.');
});

/* ----------------
 * Transcription (local Whisper) — opt-in, per book. transcribe:start returns
 * immediately once accepted; transcribe:progress events carry live updates,
 * and updateTranscribeUI() re-syncs the button states from the main process
 * (rather than trusting only the last progress event) whenever a book is
 * opened, since transcription keeps running in the background regardless of
 * which book is currently shown.
 * ---------------- */

function transcribeStatusText(info) {
  const label = {
    model: 'Downloading speech model…',
    convert: 'Preparing audio…',
    transcribe: 'Transcribing…',
  }[info.phase] || 'Working…';
  return `${label} ${Math.round(info.percent)}%`;
}

async function updateTranscribeUI(book) {
  const status = await window.api.getTranscribeStatus(book.id);
  // The user may have navigated to a different book while this was in flight.
  if (state.current?.id !== book.id) return;

  const mine = status.isTranscribing;
  el.transcribeBtn.classList.toggle('hidden', !status.available || mine || status.hasTranscript);
  el.transcribeBtn.disabled = status.anyTranscribing && !mine;
  el.transcribeBtn.textContent = el.transcribeBtn.disabled ? 'Transcribing another book…' : 'Transcribe this book';
  el.cancelTranscribeBtn.classList.toggle('hidden', !mine);
  el.searchTranscriptBtn.classList.toggle('hidden', !status.hasTranscript);
  el.captionsBtn.classList.toggle('hidden', !status.hasTranscript);
  el.deleteTranscriptBtn.classList.toggle('hidden', !status.hasTranscript);

  el.transcribeStatus.classList.toggle('hidden', !mine);
  if (mine && state.transcribeState.bookId === book.id) {
    el.transcribeStatus.textContent = transcribeStatusText(state.transcribeState);
  } else if (!mine) {
    el.transcribeStatus.textContent = '';
  }
}

el.transcribeBtn.addEventListener('click', async () => {
  if (!state.current) return;
  const book = state.current;
  const result = await window.api.startTranscription(book.id);
  if (!result.ok) {
    showToast(result.error || 'Could not start transcription.');
    return;
  }
  state.transcribeState = { bookId: book.id, phase: 'model', percent: 0 };
  updateTranscribeUI(book);
});

el.cancelTranscribeBtn.addEventListener('click', () => {
  if (state.current) window.api.cancelTranscription(state.current.id);
});

el.deleteTranscriptBtn.addEventListener('click', async () => {
  if (!state.current) return;
  if (!window.confirm("Delete this book's transcript? You can transcribe it again later.")) return;
  const book = state.current;
  await window.api.deleteTranscript(book.id);
  state.transcriptCache.delete(book.id);
  updateTranscribeUI(book);
});

window.api.onTranscribeProgress((info) => {
  state.transcribeState = info;
  if (state.current?.id !== info.bookId) return;

  if (info.phase === 'error') showToast(`Transcription failed: ${info.error || 'unknown error'}`);
  if (info.phase === 'complete') {
    state.transcriptCache.delete(info.bookId); // stale "no transcript" cache entry, if any
    showToast('Transcript ready — search it from the book view.');
  }
  updateTranscribeUI(state.current);
});

/**
 * Loads (and caches) a book's transcript; null means "fetched, has none."
 * De-dupes concurrent callers for the same book — updateCaption() calls this
 * on every timeupdate tick (several times a second) until the cache is
 * populated, which without this would fire that many redundant IPC round
 * trips before the first one even resolves.
 */
const transcriptFetchesInFlight = new Map(); // bookId -> Promise
function ensureTranscriptLoaded(bookId) {
  if (state.transcriptCache.has(bookId)) return Promise.resolve(state.transcriptCache.get(bookId));
  if (transcriptFetchesInFlight.has(bookId)) return transcriptFetchesInFlight.get(bookId);

  const promise = window.api.getTranscript(bookId).then((data) => {
    state.transcriptCache.set(bookId, data);
    transcriptFetchesInFlight.delete(bookId);
    return data;
  });
  transcriptFetchesInFlight.set(bookId, promise);
  return promise;
}

function closeTranscriptModal() {
  el.transcriptModal.classList.add('hidden');
}

el.searchTranscriptBtn.addEventListener('click', async () => {
  if (!state.current) return;
  el.transcriptModal.classList.remove('hidden');
  el.transcriptQuery.value = '';
  el.transcriptResults.replaceChildren();
  el.transcriptStatus.textContent = 'Loading transcript…';
  el.transcriptQuery.focus();

  const data = await ensureTranscriptLoaded(state.current.id);
  el.transcriptStatus.textContent = data
    ? `${data.segments.length.toLocaleString()} lines — type to search.`
    : 'No transcript available.';
});
el.transcriptModalClose.addEventListener('click', closeTranscriptModal);
el.transcriptModal.addEventListener('click', (e) => {
  if (e.target === el.transcriptModal) closeTranscriptModal();
});

/* ----------------
 * Read along (book view "Read along" button) — pairs an EPUB with its
 * audiobook (src/main/ebook-pairing.js) and shows the matching chapter's
 * text in a side panel (src/main/epub.js does the parsing). Auto-advance is
 * best-effort: title-string similarity between an audio chapter and an ebook
 * chapter is close to worthless (audiobook chapters are frequently just
 * "Track 01" with no real title), so confidence instead comes from ordinal
 * correspondence (same chapter count -> direct index mapping) or
 * proportional position (different counts -> a weaker signal); when neither
 * is strong, or the user has manually navigated, the panel stays put rather
 * than jumping to a guess.
 * ---------------- */

const readAlongTocFetchesInFlight = new Map(); // bookId -> Promise, same de-dupe shape as ensureTranscriptLoaded above
function ensureReadAlongToc(bookId) {
  if (state.readAlongTocCache.has(bookId)) return Promise.resolve(state.readAlongTocCache.get(bookId));
  if (readAlongTocFetchesInFlight.has(bookId)) return readAlongTocFetchesInFlight.get(bookId);

  const promise = window.api.getEbookToc(bookId).then((result) => {
    const toc = result?.toc ?? null;
    state.readAlongTocCache.set(bookId, toc);
    readAlongTocFetchesInFlight.delete(bookId);
    return toc;
  });
  readAlongTocFetchesInFlight.set(bookId, promise);
  return promise;
}

async function fetchSpineHtml(bookId, spineHref) {
  const key = `${bookId}::${spineHref}`;
  if (state.readAlongHtmlCache.has(key)) return state.readAlongHtmlCache.get(key);
  const result = await window.api.getEbookSpineHtml({ bookId, spineHref });
  const html = result?.html ?? null;
  // A failed read isn't cached, so a transient error doesn't leave this
  // chapter blank for the rest of the session.
  if (html !== null) state.readAlongHtmlCache.set(key, html);
  return html;
}

function findAnchorElement(doc, anchor) {
  return doc.getElementById(anchor) || doc.querySelector(`[name="${CSS.escape(anchor)}"]`);
}

/**
 * A spine file can hold more than one chapter — an EPUB TOC entry can be a
 * #fragment anchor partway through a file (see epub.js) — so this finds the
 * start/end anchor elements in the parsed DOM and only walks elements
 * between them, rather than always returning the whole file's text.
 *
 * Parsed as 'text/html', not 'application/xhtml+xml': real-world epub prose
 * occasionally has an unescaped `&` or a malformed self-closing tag, which
 * strict XHTML parsing throws on; text/html is what every browser actually
 * uses to render real epub content in the wild and is far more forgiving.
 */
function extractParagraphs(html, startAnchor, endAnchor) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const startEl = startAnchor ? findAnchorElement(doc, startAnchor) : null;
  const endEl = endAnchor ? findAnchorElement(doc, endAnchor) : null;
  const isBefore = (a, b) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

  let nodes = [...doc.body.querySelectorAll('p, h1, h2, h3, h4, h5, h6, blockquote, li')];
  if (startEl) nodes = nodes.filter((n) => n === startEl || isBefore(startEl, n));
  if (endEl) nodes = nodes.filter((n) => n !== endEl && !isBefore(endEl, n));

  const paragraphs = nodes.map((n) => n.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean);
  if (paragraphs.length) return paragraphs;

  // No <p>-like elements found (unusual markup) — fall back to the whole
  // body's text rather than showing nothing.
  const whole = doc.body.textContent.replace(/\s+/g, ' ').trim();
  return whole ? [whole] : [];
}

/** Checks pairing status and updates the book-view button's label — called once per book, on open. */
async function updateReadAlongButton(book) {
  el.readAlongBtn.textContent = 'Read along';
  el.readAlongBtn.disabled = true;
  const result = await window.api.findEbookPairing(book.id);
  if (state.current?.id !== book.id) return; // navigated away while this was in flight
  state.readAlong.pairing = result;
  el.readAlongBtn.disabled = false;
  el.readAlongBtn.textContent = result.status === 'matched' ? 'Read along' : 'Pair ebook…';
}

function closeReadAlong() {
  state.readAlong.open = false;
  state.readAlong.chapterIndex = -1;
  state.readAlong.manualOverride = false;
  state.readAlong.highlightedParagraphIndex = -1;
  el.readAlongPanel.classList.add('hidden');
}

/** Opens the native file picker and persists the choice; returns true once a pairing is ready to show. */
async function pickAndPairEbook(book) {
  const picked = await window.api.pickEbookFile(book.id);
  if (picked.canceled) return false;
  const result = await window.api.setEbookPairing({ bookId: book.id, epubPath: picked.epubPath });
  if (!result.ok) {
    showToast('Could not pair that ebook.');
    return false;
  }
  state.readAlong.pairing = { status: 'matched', epubPath: result.pairing.epubPath, source: 'manual' };
  // A re-pick invalidates everything cached for the old epub: its table of
  // contents and its chapter text. The text cache is keyed by spine href,
  // and two different epubs (e.g. both Calibre conversions) can easily share
  // hrefs like `text/part0005.html`, so stale entries would show the old
  // book's text under the new pairing.
  state.readAlongTocCache.delete(book.id);
  for (const key of [...state.readAlongHtmlCache.keys()]) {
    if (key.startsWith(`${book.id}::`)) state.readAlongHtmlCache.delete(key);
  }
  return true;
}

async function loadReadAlongToc(book) {
  el.readAlongNav.classList.add('hidden');
  el.readAlongChangeBtn.classList.remove('hidden');
  el.readAlongStatus.textContent = 'Loading…';
  el.readAlongText.replaceChildren();

  const toc = await ensureReadAlongToc(book.id);
  if (state.current?.id !== book.id || !state.readAlong.open) return; // navigated or closed while loading

  if (!toc || !toc.chapters.length) {
    el.readAlongStatus.textContent = "Couldn't read this ebook.";
    return;
  }
  el.readAlongStatus.textContent = '';
  el.readAlongNav.classList.remove('hidden');
  el.readAlongChapterSelect.replaceChildren(...toc.chapters.map((ch, i) => {
    const opt = document.createElement('option');
    opt.value = String(i);
    opt.textContent = `${i + 1}. ${ch.title}`;
    return opt;
  }));

  const startIndex = state.readAlong.chapterIndex >= 0 && state.readAlong.chapterIndex < toc.chapters.length
    ? state.readAlong.chapterIndex : 0;
  await showReadAlongChapter(book.id, startIndex);
}

async function showReadAlongChapter(bookId, index) {
  const toc = state.readAlongTocCache.get(bookId);
  if (!toc || index < 0 || index >= toc.chapters.length) return;

  state.readAlong.chapterIndex = index;
  state.readAlong.highlightedParagraphIndex = -1; // new chapter's content -- last chapter's estimate no longer applies
  el.readAlongChapterSelect.value = String(index);
  el.readAlongPrevBtn.disabled = index === 0;
  el.readAlongNextBtn.disabled = index === toc.chapters.length - 1;
  el.readAlongText.replaceChildren();
  el.readAlongStatus.textContent = 'Loading…';

  const chapter = toc.chapters[index];
  const nextSameFile = toc.chapters[index + 1]?.spineHref === chapter.spineHref ? toc.chapters[index + 1] : null;

  const html = await fetchSpineHtml(bookId, chapter.spineHref);
  if (state.current?.id !== bookId || state.readAlong.chapterIndex !== index) return; // stale response

  if (!html) {
    el.readAlongStatus.textContent = "Couldn't read this chapter.";
    return;
  }
  el.readAlongStatus.textContent = '';

  const frag = document.createDocumentFragment();
  for (const text of extractParagraphs(html, chapter.anchorId, nextSameFile?.anchorId ?? null)) {
    const p = document.createElement('p');
    p.textContent = text;
    frag.append(p);
  }
  el.readAlongText.append(frag);
  el.readAlongText.scrollTop = 0;
}

async function openReadAlong() {
  const book = state.current;
  if (!book) return;

  if (state.readAlong.pairing?.status !== 'matched') {
    const picked = await pickAndPairEbook(book);
    if (!picked) return;
    el.readAlongBtn.textContent = 'Read along';
  }

  state.readAlong.open = true;
  state.readAlong.manualOverride = false;
  el.readAlongPanel.classList.remove('hidden');
  el.readAlongTitle.textContent = book.title;
  await loadReadAlongToc(book);
}

el.readAlongBtn.addEventListener('click', () => {
  if (state.current) openReadAlong();
});
el.readAlongChangeBtn.addEventListener('click', async () => {
  const book = state.current;
  if (!book) return;
  if (await pickAndPairEbook(book)) await loadReadAlongToc(book);
});
el.readAlongCloseBtn.addEventListener('click', closeReadAlong);
el.readAlongChapterSelect.addEventListener('change', () => {
  if (!state.current) return;
  state.readAlong.manualOverride = true;
  showReadAlongChapter(state.current.id, Number(el.readAlongChapterSelect.value));
});
el.readAlongPrevBtn.addEventListener('click', () => {
  if (!state.current) return;
  state.readAlong.manualOverride = true;
  showReadAlongChapter(state.current.id, state.readAlong.chapterIndex - 1);
});
el.readAlongNextBtn.addEventListener('click', () => {
  if (!state.current) return;
  state.readAlong.manualOverride = true;
  showReadAlongChapter(state.current.id, state.readAlong.chapterIndex + 1);
});

/**
 * Which ebook chapter corresponds to a given audio chapter, when confident:
 * direct index mapping if both lists are the same length, otherwise
 * proportional position as a weaker signal. Shared by the chapter-level
 * auto-advance and the within-chapter paragraph estimate below, so the two
 * always agree on what "in sync" means.
 */
function matchingEpubChapterIndex(book, toc, audioChapterIdx) {
  const audioTotal = book.chapters.length;
  const epubTotal = toc.chapters.length;
  if (!audioTotal || !epubTotal) return -1;
  return Math.max(0, Math.min(
    epubTotal - 1,
    audioTotal === epubTotal ? audioChapterIdx : Math.round((audioChapterIdx / audioTotal) * epubTotal),
  ));
}

/**
 * Auto-advances the read-along panel to the ebook chapter matching the
 * audio's current chapter, when confident — called from updateTimeUI()
 * alongside the existing chapter-tracking, same "only touch the DOM when it
 * actually changes" shape as updateCaption(). See the section comment above
 * for the confidence reasoning.
 */
function updateReadAlong(audioChapterIdx) {
  if (!state.readAlong.open || state.readAlong.manualOverride) return;
  if (state.current?.id !== state.playing?.id) return; // viewing a different book than the one playing
  const book = state.playing;
  const toc = state.readAlongTocCache.get(book.id);
  if (!toc || !toc.chapters.length) return;

  const target = matchingEpubChapterIndex(book, toc, audioChapterIdx);
  if (target === -1 || target === state.readAlong.chapterIndex) return;
  showReadAlongChapter(book.id, target);
}

/**
 * Best-effort estimate of which paragraph is currently being narrated,
 * within whichever chapter the panel is already confidently showing (see
 * matchingEpubChapterIndex) — not real synced highlighting (that needs the
 * Whisper transcript aligned to text, out of scope here), just proportional
 * position within the current audio chapter's time range mapped onto the
 * ebook chapter's paragraph count. Assumes roughly steady narration pace
 * within a chapter, which is a reasonable approximation, not a guarantee —
 * called every updateTimeUI() tick, so kept cheap and only touches the DOM
 * when the estimated paragraph actually changes.
 */
function updateReadAlongProgress(audioChapterIdx, position) {
  if (!state.readAlong.open || state.readAlong.manualOverride) return;
  if (state.current?.id !== state.playing?.id) return;
  const book = state.playing;
  const toc = state.readAlongTocCache.get(book.id);
  if (!toc || !toc.chapters.length) return;
  if (matchingEpubChapterIndex(book, toc, audioChapterIdx) !== state.readAlong.chapterIndex) return;

  const audioChapter = book.chapters[audioChapterIdx];
  if (!audioChapter || !(audioChapter.end > audioChapter.start)) return;
  const progress = Math.max(0, Math.min(1, (position - audioChapter.start) / (audioChapter.end - audioChapter.start)));

  const paragraphs = el.readAlongText.children;
  if (!paragraphs.length) return;
  const target = Math.min(paragraphs.length - 1, Math.floor(progress * paragraphs.length));
  if (target === state.readAlong.highlightedParagraphIndex) return;

  if (state.readAlong.highlightedParagraphIndex >= 0) {
    paragraphs[state.readAlong.highlightedParagraphIndex]?.classList.remove('read-along-current');
  }
  paragraphs[target].classList.add('read-along-current');
  // Explicit behavior:'smooth' isn't covered by the CSS reduced-motion rule.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  paragraphs[target].scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
  state.readAlong.highlightedParagraphIndex = target;
}
el.transcriptModal.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { e.stopPropagation(); closeTranscriptModal(); }
});

function escapeHtml(s) {
  return s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
}
function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

el.transcriptSearchForm.addEventListener('submit', (e) => e.preventDefault());
el.transcriptQuery.addEventListener('input', () => {
  const book = state.current;
  const data = book && state.transcriptCache.get(book.id);
  if (!data) return;

  const q = el.transcriptQuery.value.trim().toLowerCase();
  el.transcriptResults.replaceChildren();
  if (!q) {
    el.transcriptStatus.textContent = `${data.segments.length.toLocaleString()} lines — type to search.`;
    return;
  }

  const matches = data.segments.filter((s) => s.text.toLowerCase().includes(q));
  el.transcriptStatus.textContent = matches.length
    ? `${matches.length.toLocaleString()} match${matches.length === 1 ? '' : 'es'}`
    : 'No matches found.';

  const highlightRe = new RegExp(`(${escapeRegExp(q)})`, 'ig');
  const frag = document.createDocumentFragment();
  // A very common word could match thousands of lines in a long audiobook —
  // cap the render rather than building an enormous result list.
  for (const seg of matches.slice(0, 300)) {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.className = 'transcript-result';

    const time = document.createElement('span');
    time.className = 'transcript-result-time';
    time.textContent = formatTime(seg.start);

    const text = document.createElement('span');
    text.className = 'transcript-result-text';
    text.innerHTML = escapeHtml(seg.text).replace(highlightRe, '<mark>$1</mark>');

    btn.append(time, text);
    btn.addEventListener('click', () => {
      closeTranscriptModal();
      if (state.playing?.id !== book.id) loadIntoPlayer(book);
      seekTo(seg.start, { autoplay: true });
    });
    li.append(btn);
    frag.append(li);
  }
  el.transcriptResults.append(frag);
});

/** Turn live captions on/off. Off by default; only meaningful for a book that has a transcript. */
function setCaptions(on) {
  state.captionsOn = on;
  localStorage.setItem('captionsOn', on ? '1' : '0');
  el.captionsBtn.setAttribute('aria-pressed', String(on));
  state.captionIndex = -1;
  if (!on) el.captionsBar.classList.add('hidden');
}
el.captionsBtn.addEventListener('click', () => setCaptions(!state.captionsOn));
el.captionsBtn.setAttribute('aria-pressed', String(state.captionsOn));

/**
 * Updates the live caption line for whatever's playing, if captions are on
 * and that book has a (already-loaded) transcript. Called from updateTimeUI
 * alongside the existing chapter-tracking — same "only touch the DOM when
 * the segment actually changes" shape.
 */
function updateCaption() {
  if (!state.captionsOn || !state.playing) return;
  const data = state.transcriptCache.get(state.playing.id);
  if (!data) {
    // Fetch once in the background; nothing to show until it resolves.
    if (data === undefined) ensureTranscriptLoaded(state.playing.id).then(() => updateCaption());
    return;
  }
  const position = globalTime();
  const idx = data.segments.findIndex((s) => position >= s.start && position < s.end);
  if (idx === state.captionIndex) return;
  state.captionIndex = idx;

  const onBookView = state.current?.id === state.playing.id && !el.bookView.classList.contains('hidden');
  if (idx === -1 || !onBookView) {
    el.captionsBar.classList.add('hidden');
    return;
  }
  el.captionsBar.textContent = data.segments[idx].text;
  el.captionsBar.classList.remove('hidden');
}

/* ----------------
 * Audible activation bytes (File > Set Audible activation bytes…) — the one
 * part of the Audible-decrypt feature that needs a renderer UI at all; the
 * actual pick-a-file-and-decrypt flow is entirely main-process-driven (see
 * startAaxDecryptFlow in main.js), reachable straight from the File menu
 * with no modal of its own, and reported here only via toasts.
 * ---------------- */

function closeAudibleActivationModal() {
  el.audibleActivationModal.classList.add('hidden');
}

async function openAudibleActivationModal() {
  el.audibleActivationModal.classList.remove('hidden');
  el.audibleActivationStatus.textContent = '';
  el.audibleActivationInput.value = (await window.api.getAudibleActivationBytes()) || '';
  // Masked by default on every open, even if it was revealed last time —
  // this value is visible in whatever screen recording/screenshot brought
  // you here to begin with, no reason to leave it that way going forward.
  el.audibleActivationInput.type = 'password';
  el.audibleActivationToggle.textContent = 'Show';
  el.audibleActivationToggle.setAttribute('aria-pressed', 'false');
  el.audibleActivationInput.focus();
}
window.api.onOpenAudibleActivation(openAudibleActivationModal);
el.audibleActivationModalClose.addEventListener('click', closeAudibleActivationModal);
el.audibleActivationModal.addEventListener('click', (e) => {
  if (e.target === el.audibleActivationModal) closeAudibleActivationModal();
});
el.audibleActivationToggle.addEventListener('click', () => {
  const revealed = el.audibleActivationInput.type === 'text';
  el.audibleActivationInput.type = revealed ? 'password' : 'text';
  el.audibleActivationToggle.textContent = revealed ? 'Show' : 'Hide';
  el.audibleActivationToggle.setAttribute('aria-pressed', String(!revealed));
});
el.audibleActivationModal.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { e.stopPropagation(); closeAudibleActivationModal(); }
});
el.audibleActivationForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  el.audibleActivationSave?.setAttribute('disabled', 'true');
  const result = await window.api.setAudibleActivationBytes(el.audibleActivationInput.value.trim());
  el.audibleActivationSave?.removeAttribute('disabled');
  if (!result.ok) {
    el.audibleActivationStatus.textContent = result.error;
    return;
  }
  closeAudibleActivationModal();
  showToast('Audible activation bytes saved.');
});

// The actual decrypt job is a single fire-and-forget main-process action
// (File > Decrypt Audible file…) with no button of its own to disable/
// re-enable here -- just report the outcome.
window.api.onAudibleProgress((info) => {
  if (info.phase === 'running') {
    showToast(`Decrypting "${info.fileName}"…`);
  } else if (info.phase === 'complete') {
    showToast(`Decrypted "${info.fileName}" — add it to your library from Folders to play it.`);
  } else if (info.phase === 'error') {
    showToast(`Could not decrypt that file — ${info.error}`);
  }
});

/* ----------------
 * Duplicate books (File > Find duplicate books…) — reads the already-scanned
 * library, no new file access. Grouped server-side by title+author, then
 * split into distinct "recordings" by matching duration/track count; only a
 * recording with 2+ copies is offered for removal, since a different
 * narrator of the same title is a real, deliberate collection, not a
 * duplicate (confirmed against this library — see duplicates.js).
 * ---------------- */

function formatDupeDuration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.round((seconds % 3600) / 60);
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function closeDuplicatesModal() {
  el.duplicatesModal.classList.add('hidden');
}

async function openDuplicatesModal() {
  el.duplicatesModal.classList.remove('hidden');
  el.duplicatesFilter.value = '';
  el.duplicatesList.replaceChildren();
  el.duplicatesStatus.textContent = 'Scanning…';
  state.duplicateReports = await window.api.findDuplicates();
  renderDuplicateReports('');
}
window.api.onOpenDuplicates(openDuplicatesModal);
el.duplicatesModalClose.addEventListener('click', closeDuplicatesModal);
el.duplicatesModal.addEventListener('click', (e) => {
  if (e.target === el.duplicatesModal) closeDuplicatesModal();
});
el.duplicatesModal.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { e.stopPropagation(); closeDuplicatesModal(); }
});
el.duplicatesFilter.addEventListener('input', () => renderDuplicateReports(el.duplicatesFilter.value));

function renderDuplicateReports(query) {
  const q = query.trim().toLowerCase();
  const filtered = q
    ? state.duplicateReports.filter((r) => r.title.toLowerCase().includes(q) || (r.author || '').toLowerCase().includes(q))
    : state.duplicateReports;

  const totalExtra = state.duplicateReports.reduce((sum, r) =>
    sum + r.recordings.reduce((s, rec) => s + Math.max(0, rec.books.length - 1), 0), 0);
  el.duplicatesStatus.textContent = state.duplicateReports.length
    ? `${state.duplicateReports.length.toLocaleString()} title${state.duplicateReports.length === 1 ? '' : 's'} with duplicates, `
      + `${totalExtra.toLocaleString()} removable cop${totalExtra === 1 ? 'y' : 'ies'}`
      + (q ? ` — showing ${filtered.length.toLocaleString()} matching "${query.trim()}"` : '')
    : 'No duplicates found.';

  el.duplicatesList.replaceChildren();
  const frag = document.createDocumentFragment();
  for (const report of filtered) {
    const card = document.createElement('div');
    card.className = 'dupe-group';

    const title = document.createElement('div');
    title.className = 'dupe-group-title';
    title.textContent = report.title;
    const author = document.createElement('div');
    author.className = 'dupe-group-author';
    author.textContent = report.author || 'Unknown author';
    card.append(title, author);

    for (const rec of report.recordings) {
      const recWrap = document.createElement('div');
      recWrap.className = 'dupe-recording';

      const isDup = rec.books.length >= 2;
      const meta = document.createElement('div');
      meta.className = `dupe-recording-meta${isDup ? '' : ' single'}`;
      meta.textContent = isDup
        ? `${rec.books.length} copies · ${formatDupeDuration(rec.duration)} · ${rec.trackCount} file${rec.trackCount === 1 ? '' : 's'}`
        : `Also available: ${formatDupeDuration(rec.duration)}, ${rec.trackCount} file${rec.trackCount === 1 ? '' : 's'} — different recording, not a duplicate`;
      recWrap.append(meta);

      for (const book of rec.books) {
        const row = document.createElement('div');
        row.className = 'dupe-copy';

        const cover = document.createElement('img');
        cover.className = 'dupe-copy-cover';
        cover.src = book.coverUrl || '';
        cover.alt = '';
        row.append(cover);

        const pathEl = document.createElement('div');
        pathEl.className = 'dupe-copy-path';
        pathEl.textContent = book.sourceDir;
        pathEl.title = book.sourceDir;
        row.append(pathEl);

        if (isDup) {
          const removeBtn = document.createElement('button');
          removeBtn.className = 'dupe-copy-remove';
          removeBtn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#icon-trash"></use></svg>';
          removeBtn.title = 'Move this copy to the Recycle Bin';
          removeBtn.setAttribute('aria-label', `Move to Recycle Bin: ${book.sourceDir}`);
          removeBtn.addEventListener('click', () => removeDuplicateCopy(book, removeBtn, row));
          row.append(removeBtn);
        }

        recWrap.append(row);
      }
      card.append(recWrap);
    }
    frag.append(card);
  }
  el.duplicatesList.append(frag);
}

async function removeDuplicateCopy(book, button, row) {
  const proceed = window.confirm(
    `Move this copy of "${book.title}" to the Recycle Bin?\n\n${book.sourceDir}\n\n`
    + "This doesn't affect the other copy/copies, and you can restore it from the Recycle Bin if this was a mistake.",
  );
  if (!proceed) return;

  button.disabled = true;
  const result = await window.api.removeDuplicateBook(book.id);
  if (!result.ok) {
    showToast(result.error || 'Could not remove that copy.');
    button.disabled = false;
    return;
  }
  row.remove();
  showToast(result.partial ? 'Moved to Recycle Bin (some files could not be moved).' : 'Moved to Recycle Bin.');
  state.duplicateReports = await window.api.findDuplicates();
  renderDuplicateReports(el.duplicatesFilter.value);
}

/* ----------------
 * Reorganize library by author (File > Reorganize library by author…) —
 * computePlan()/executePlan()/undoLastReorganization() do the real work in
 * main.js (see reorganize.js); this just drives preview -> confirm ->
 * progress -> done and shows exactly what will move before anything does.
 * ---------------- */

// Keeps the DOM light for a library with thousands of planned moves — the
// status line above the list always reflects the true total regardless.
const REORGANIZE_LIST_CAP = 300;

let reorganizeProgressOff = null;

function closeReorganizeModal() {
  // A move in flight must run to completion (or an explicit Cancel) — closing
  // the modal must never orphan it silently.
  if (state.reorganize.phase === 'running') return;
  el.reorganizeModal.classList.add('hidden');
}

async function openReorganizeModal() {
  el.reorganizeModal.classList.remove('hidden');
  state.reorganize = { phase: 'planning', plan: null, result: null };
  renderReorganizeModal();
  const plan = await window.api.planReorganize();
  state.reorganize = { phase: 'preview', plan, result: null };
  renderReorganizeModal();
}
window.api.onOpenReorganize(openReorganizeModal);
el.reorganizeModalClose.addEventListener('click', closeReorganizeModal);
el.reorganizeModal.addEventListener('click', (e) => {
  if (e.target === el.reorganizeModal) closeReorganizeModal();
});
el.reorganizeModal.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { e.stopPropagation(); closeReorganizeModal(); }
});

/** Last two path segments is plenty of context for a row; the full paths are in the title tooltip. */
function shortDir(dir) {
  return dir.split(/[\\/]/).slice(-2).join('/');
}

function renderReorganizeList(rows) {
  el.reorganizeList.replaceChildren();
  const frag = document.createDocumentFragment();
  for (const entry of rows.slice(0, REORGANIZE_LIST_CAP)) {
    const row = document.createElement('div');
    row.className = 'reorganize-row';
    row.textContent = entry.text;
    row.title = entry.title;
    frag.append(row);
  }
  if (rows.length > REORGANIZE_LIST_CAP) {
    const more = document.createElement('div');
    more.className = 'reorganize-row muted';
    more.textContent = `…and ${(rows.length - REORGANIZE_LIST_CAP).toLocaleString()} more.`;
    frag.append(more);
  }
  el.reorganizeList.append(frag);
}

function renderReorganizeModal() {
  const { phase, plan, result } = state.reorganize;
  const hasMoves = phase === 'preview' && plan?.moves.length > 0;

  el.reorganizeConfirmBtn.classList.toggle('hidden', !hasMoves);
  el.reorganizeCancelBtn.classList.toggle('hidden', phase !== 'running' && !hasMoves);
  el.reorganizeCancelBtn.disabled = false;
  el.reorganizeCloseBtn.classList.toggle('hidden', phase === 'running' || hasMoves || phase === 'planning');
  el.reorganizeProgressTrack.classList.toggle('hidden', phase !== 'running');
  if (phase !== 'running') el.reorganizeProgressFill.style.width = '0%';

  if (phase === 'planning') {
    el.reorganizeStatus.textContent = 'Computing plan…';
    el.reorganizeList.replaceChildren();
  } else if (phase === 'preview') {
    if (!hasMoves) {
      el.reorganizeStatus.textContent = plan.alreadyCorrectCount
        ? `Nothing to do — all ${plan.alreadyCorrectCount.toLocaleString()} book(s) are already organized.`
        : 'Nothing to do.';
      el.reorganizeList.replaceChildren();
    } else {
      el.reorganizeStatus.textContent = `${plan.moves.length.toLocaleString()} book(s) will move`
        + (plan.alreadyCorrectCount ? ` · ${plan.alreadyCorrectCount.toLocaleString()} already organized` : '')
        + (plan.skipped.length ? ` · ${plan.skipped.length.toLocaleString()} skipped` : '');
      renderReorganizeList(plan.moves.map((m) => ({
        text: `${m.title} — ${shortDir(m.fromDir)} → ${shortDir(m.toDir)}`,
        title: `${m.fromDir}\n→ ${m.toDir}`,
      })));
    }
  } else if (phase === 'running') {
    el.reorganizeList.replaceChildren();
    // status/progress bar are updated live by the onReorganizeProgress listener below
  } else {
    const failedCount = result?.failed?.length ?? 0;
    el.reorganizeStatus.textContent = result?.ok === false
      ? (result.error || 'Reorganization failed.')
      : `Moved ${(result?.moved ?? 0).toLocaleString()} book(s).`
        + (result?.cancelledEarly ? ' Cancelled — the rest were left in place.' : '')
        + (failedCount ? ` ${failedCount.toLocaleString()} failed.` : '');
    renderReorganizeList(
      failedCount ? result.failed.map((f) => ({ text: `${f.title} — ${f.error}`, title: f.error })) : [],
    );
  }
}

el.reorganizeConfirmBtn.addEventListener('click', async () => {
  const { plan } = state.reorganize;
  if (!plan?.moves.length) return;
  const proceed = window.confirm(
    `Move ${plan.moves.length.toLocaleString()} book(s) into <library folder>/<Author>/<Title>/ on disk?\n\n`
    + 'This physically moves real files. The whole run can be reversed afterward from File > Undo last reorganization.',
  );
  if (!proceed) return;

  state.reorganize.phase = 'running';
  renderReorganizeModal();
  el.reorganizeStatus.textContent = `Moving 0/${plan.moves.length.toLocaleString()}…`;

  reorganizeProgressOff = window.api.onReorganizeProgress((p) => {
    el.reorganizeProgressFill.style.width = `${p.total ? Math.round((p.done / p.total) * 100) : 0}%`;
    el.reorganizeStatus.textContent = `Moving ${p.done.toLocaleString()}/${p.total.toLocaleString()} — ${p.bookTitle}`;
  });

  const result = await window.api.executeReorganize();
  reorganizeProgressOff?.();
  reorganizeProgressOff = null;

  state.reorganize = { phase: 'done', plan, result };
  renderReorganizeModal();
});

el.reorganizeCancelBtn.addEventListener('click', () => {
  if (state.reorganize.phase === 'running') {
    window.api.cancelReorganize();
    el.reorganizeCancelBtn.disabled = true; // the in-flight move still finishes; avoid a confusing double-cancel
  } else {
    closeReorganizeModal();
  }
});
el.reorganizeCloseBtn.addEventListener('click', closeReorganizeModal);

window.api.onReorganizeUndoRequested(async () => {
  const hasUndo = await window.api.hasReorganizeUndo();
  if (!hasUndo) {
    showToast('No reorganization to undo.');
    return;
  }
  const proceed = window.confirm('Undo the last reorganization? This moves every book back to where it was before.');
  if (!proceed) return;
  showToast('Undoing last reorganization…');
  const result = await window.api.undoReorganize();
  if (result.ok) {
    showToast('Reorganization undone.');
  } else {
    showToast(`Undo finished with ${result.errors.length} error(s) — check the console for details.`);
    console.error('[reorganize] undo errors:', result.errors);
  }
});

/* ----------------
 * Updates — every check is user-initiated (the topbar button or the Help
 * menu), never automatic. electron-updater auto-downloads once it finds a
 * newer version (see src/main/updater.js) and reports progress through
 * update:status events; this just reflects that state into the modal and a
 * small topbar dot so an update sitting ready-to-install isn't easy to miss
 * even if the modal itself has been closed.
 * ---------------- */

function closeUpdatesModal() {
  el.updatesModal.classList.add('hidden');
}

function openUpdatesModal() {
  el.updatesModal.classList.remove('hidden');
  renderUpdateStatus(state.update);
  // Re-check on open unless one's already in flight, or an update is already
  // downloaded and just waiting on Install/Later — nothing to re-check there.
  const s = state.update.state;
  if (s !== 'checking' && s !== 'downloading' && s !== 'downloaded') window.api.checkForUpdates();
}

/** Whether an update is sitting available/downloading/ready — worth a topbar dot even with the modal closed. */
function updateIsPending(status) {
  return status.state === 'available' || status.state === 'downloading' || status.state === 'downloaded';
}

function renderUpdateStatus(status) {
  el.updatesDot.classList.toggle('hidden', !updateIsPending(status));
  // The updates item now lives inside the Settings menu, so mirror the dot on
  // the Settings button itself, where it can be seen with the menu closed.
  el.settingsDot.classList.toggle('hidden', !updateIsPending(status));

  // status is always state.update (merged from every event so far) — a
  // 'downloading' progress tick carries no releaseNotes/version of its own,
  // so the fields from the earlier 'available' event stay put on the object.
  const { releaseNotes: notes, version } = status;
  if (notes) {
    el.updatesNotes.classList.remove('hidden');
    el.updatesNotesTitle.textContent = version ? `What's new in ${version}` : "What's new";
    // electron-updater's releaseNotes is GitHub's HTML rendering of our own
    // CHANGELOG.md section (headings/lists), not arbitrary user input — safe
    // to inject, and the page's CSP (script-src 'self', no unsafe-inline)
    // would block any injected script/inline-handler from running regardless.
    el.updatesNotesBody.innerHTML = notes;
  } else {
    el.updatesNotes.classList.add('hidden');
  }

  el.updatesProgressTrack.classList.toggle('hidden', status.state !== 'downloading');
  el.updatesProgressFill.style.width = `${status.state === 'downloading' ? status.percent ?? 0 : 0}%`;

  const showInstall = status.state === 'downloaded';
  el.updatesInstallBtn.classList.toggle('hidden', !showInstall);
  el.updatesLaterBtn.classList.toggle('hidden', !showInstall);
  el.updatesCheckBtn.classList.toggle('hidden', showInstall);
  el.updatesCheckBtn.disabled = status.state === 'checking' || status.state === 'downloading';

  switch (status.state) {
    case 'checking': el.updatesStatus.textContent = 'Checking for updates…'; break;
    case 'available': el.updatesStatus.textContent = `Update ${status.version} found — downloading…`; break;
    case 'downloading': el.updatesStatus.textContent = `Downloading update… ${status.percent ?? 0}%`; break;
    case 'downloaded': el.updatesStatus.textContent = `Update ${status.version} is ready to install.`; break;
    case 'not-available': el.updatesStatus.textContent = `You're up to date (${state.appVersion ?? 'current version'}).`; break;
    case 'error': el.updatesStatus.textContent = status.error; break;
    default: el.updatesStatus.textContent = '';
  }
}

el.updatesBtn.addEventListener('click', openUpdatesModal);
el.updatesModalClose.addEventListener('click', closeUpdatesModal);
el.updatesLaterBtn.addEventListener('click', closeUpdatesModal);
el.updatesModal.addEventListener('click', (e) => {
  if (e.target === el.updatesModal) closeUpdatesModal();
});
el.updatesModal.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { e.stopPropagation(); closeUpdatesModal(); }
});
el.updatesCheckBtn.addEventListener('click', () => window.api.checkForUpdates());
el.updatesInstallBtn.addEventListener('click', () => window.api.installUpdate());

window.api.onUpdateStatus((status) => {
  // A later 'downloading' progress tick has no releaseNotes/version of its
  // own — carry the ones from the 'available' event forward so the notes
  // panel doesn't blank out mid-download.
  state.update = { ...state.update, ...status };
  renderUpdateStatus(state.update);
});
window.api.onOpenUpdates(() => openUpdatesModal());
window.api.getAppVersion().then((v) => {
  state.appVersion = v;
  el.updatesCurrentVersion.textContent = v;
});

/* ---------------- drag-and-drop a folder onto the window ---------------- */

// dragenter/dragleave fire for every nested element the pointer crosses while
// dragging, not just window boundaries -- a counter (rather than a boolean)
// avoids the overlay flickering as the drag moves over child elements.
let dragDepth = 0;
const isFileDrag = (e) => e.dataTransfer?.types.includes('Files');

window.addEventListener('dragenter', (e) => {
  if (!isFileDrag(e)) return;
  e.preventDefault();
  dragDepth += 1;
  el.dropOverlay.classList.remove('hidden');
});

window.addEventListener('dragover', (e) => {
  // Electron/Chromium's default action for an un-prevented drop is to
  // navigate the window to the dropped file, which would break the app.
  if (isFileDrag(e)) e.preventDefault();
});

window.addEventListener('dragleave', (e) => {
  if (!isFileDrag(e)) return;
  dragDepth = Math.max(0, dragDepth - 1);
  if (dragDepth === 0) el.dropOverlay.classList.add('hidden');
});

window.addEventListener('drop', async (e) => {
  if (!isFileDrag(e)) return;
  e.preventDefault();
  dragDepth = 0;
  el.dropOverlay.classList.add('hidden');

  // File.path was removed from the renderer for security; getPathForFile
  // (exposed from preload via webUtils) is the current replacement. Dropped
  // folders arrive here as File-like entries too, not just individual files.
  const paths = [...e.dataTransfer.files]
    .map((f) => window.api.getPathForFile(f))
    .filter(Boolean);
  if (!paths.length) return;

  const result = await window.api.addFolderPaths(paths);
  applyState(result.state);
  if (!el.foldersMenu.classList.contains('hidden')) renderFoldersMenu();

  if (result.added === 0) {
    showToast("That doesn't look like a folder — drop a folder, not individual files.");
  }
});

// Keys a focused range slider handles itself; the global shortcuts must not
// act on them too.
const SLIDER_KEYS = new Set(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown']);

// Text fields and other controls swallow shortcuts. The seek bar and volume
// slider keep focus after a click, so they only keep their own keys.
function shortcutsBlockedFor(target, key) {
  if (!target.matches('input, select, textarea')) return false;
  if (target === el.seek || target === el.volume) return SLIDER_KEYS.has(key);
  return true;
}

document.addEventListener('keydown', (e) => {
  if (shortcutsBlockedFor(e.target, e.key)) return;
  switch (e.key) {
    case ' ':        e.preventDefault(); el.playBtn.click(); break;
    case 'ArrowLeft':  seekTo(globalTime() - (e.shiftKey ? 300 : state.skipAmount)); break;
    case 'ArrowRight': seekTo(globalTime() + (e.shiftKey ? 300 : state.skipAmount)); break;
    case 'b': case 'B':
      if (state.playing || state.current) addBookmark();
      break;
    case 's': case 'S':
      if (!el.player.classList.contains('hidden')) setSkipSilence(!state.skipSilence);
      break;
    case 'n': case 'N':
      if (!el.player.classList.contains('hidden')) setNormalize(!state.normalize);
      break;
    case 'v': case 'V':
      if (!el.player.classList.contains('hidden')) setVoiceBoost(!state.voiceBoost);
      break;
    case 't': case 'T':
      if (!el.player.classList.contains('hidden')) {
        openSleepMenu(el.sleepMenu.classList.contains('hidden'));
      }
      break;
    case 'Escape':
      if (!el.cardContextMenu.classList.contains('hidden')) closeCardContextMenu();
      else if (!el.sleepMenu.classList.contains('hidden')) openSleepMenu(false);
      else if (!el.foldersMenu.classList.contains('hidden')) openFoldersMenu(false);
      else if (dropdowns.some((d) => d.isOpen())) {
        const open = dropdowns.find((d) => d.isOpen());
        closeDropdowns();
        open.button.focus();
      }
      else if (!el.toast.classList.contains('hidden')) hideToast();
      else if (el.libraryView.classList.contains('hidden')) goBack();
      break;
    default: break;
  }
});

/* ---------------- bootstrap ---------------- */

function applyState(next) {
  el.libraryLoading.classList.add('hidden');
  state.books = next.books;
  state.progress = next.progress;
  state.folders = next.folders;
  if (next.folderCounts) state.folderCounts = next.folderCounts;
  if (next.bookmarks) state.bookmarks = next.bookmarks;
  if (next.normalization) state.normalization = next.normalization;
  updateGenreFilterOptions();
  updateReadProblemsUI();

  // Keep the open book in sync with rescanned data.
  if (state.current) {
    const refreshed = state.books.find((b) => b.id === state.current.id);
    if (refreshed) {
      state.current = refreshed;
      renderBookHeader(refreshed);
      renderChapters(refreshed);
      renderBookmarks(refreshed);
      updateFinishedButton(refreshed);
      updateMetadataUI(refreshed);
    } else {
      showLibrary();
    }
  }
  renderLibrary();
}

/**
 * Patch one or more books in place — metadata:apply/metadata:clear each
 * change a single book, while a phase-2 background detail fill
 * (library:booksUpdated) can arrive in batches — instead of going through
 * applyState's full-library replace, since none of these calls carry (or
 * need) the whole currentState().
 */
function patchBooks(updated) {
  if (!updated?.length) return;
  const byId = new Map(updated.map((b) => [b.id, b]));
  state.books = state.books.map((b) => byId.get(b.id) ?? b);
  updateReadProblemsUI(); // a background detail fill can newly fail (detailFailed) a book

  if (state.current && byId.has(state.current.id)) {
    const refreshed = byId.get(state.current.id);
    state.current = refreshed;
    renderBookHeader(refreshed);
    renderChapters(refreshed);
    renderBookmarks(refreshed);
    updateFinishedButton(refreshed);
    updateMetadataUI(refreshed);
  }
  // Separate from state.current above — the book showing in the book view
  // and the book loaded in the player aren't always the same one. Picks up
  // a freshly-generated waveform (see openBook's waveform:ensure call)
  // whichever book is currently playing.
  if (state.playing && byId.has(state.playing.id)) {
    state.playing = byId.get(state.playing.id);
    loadSeekWaveform(state.playing);
    renderSeekWaveform();
  }
  // A background detail fill can patch dozens of books over a long backlog;
  // skip rebuilding the grid while it's not even visible. showLibrary()
  // already calls renderLibrary() unconditionally on navigation, so it's
  // never stale by the time the user actually looks at it.
  if (!el.libraryView.classList.contains('hidden')) renderLibrary();
}
window.api.onBooksUpdated(patchBooks);

window.api.onLibraryChanged(applyState);

// The app noticed changes in the library folders by itself. Arrives just
// before the matching library:changed.
window.api.onLibraryAutoUpdated(({ added, removed, moved }) => {
  // A renamed folder, or a track added, gives a book a new id. Follow it, so
  // an open book stays open and a playing one saves its place under the new id.
  const newIds = new Map(moved);
  for (const key of ['current', 'playing']) {
    const id = newIds.get(state[key]?.id);
    if (id) state[key] = { ...state[key], id };
  }
  const books = (n) => `${n} book${n === 1 ? '' : 's'}`;
  if (added && removed) showToast(`${books(added)} added, ${removed} removed`);
  else if (added) showToast(`${books(added)} added`);
  else if (removed) showToast(`${books(removed)} removed`);
});
// Two independent progress sources share one status line: a foreground scan
// (phase 1) always wins the text while it's running; a background detail
// fill (phase 2 — cover/chapters, see library.js) shows next, then ebook
// pairing (runPairingFill, main.js — chained to run only after detail fill,
// so the two never overlap) — so a long backlog on either is visible
// instead of silent.
let lastScanProgress = { done: 0, total: 0, scanning: false };
let lastDetailProgress = { done: 0, total: 0, active: false };
let lastPairingProgress = { done: 0, total: 0, active: false };
let lastThumbnailProgress = { done: 0, total: 0, active: false };

function renderScanStatus() {
  if (lastScanProgress.scanning) {
    el.scanStatus.textContent = lastScanProgress.total
      ? `Scanning ${lastScanProgress.done}/${lastScanProgress.total}…`
      : 'Scanning…';
  } else if (lastDetailProgress.active) {
    el.scanStatus.textContent = `Filling in covers & chapters: ${lastDetailProgress.done}/${lastDetailProgress.total}…`;
  } else if (lastPairingProgress.active) {
    el.scanStatus.textContent = `Checking for matching ebooks: ${lastPairingProgress.done}/${lastPairingProgress.total}…`;
  } else if (lastThumbnailProgress.active) {
    el.scanStatus.textContent = `Generating thumbnails: ${lastThumbnailProgress.done}/${lastThumbnailProgress.total}…`;
  } else {
    el.scanStatus.textContent = '';
  }
}

window.api.onScanProgress(({ done, total, scanning, cancelled }) => {
  const wasScanning = lastScanProgress.scanning;
  lastScanProgress = { done, total, scanning };
  renderScanStatus();
  if (scanning && !wasScanning) {
    el.rescanBtn.disabled = false;
    el.rescanBtn.textContent = 'Cancel scan';
    el.rescanBtn.title = 'Stop this scan — your library is left exactly as it was';
  } else if (!scanning) {
    el.rescanBtn.disabled = false;
    el.rescanBtn.textContent = 'Rescan';
    el.rescanBtn.title = '';
    if (cancelled) showToast('Scan cancelled — your library was left as it was.');
  }

  el.scanProgressBar.classList.toggle('hidden', !scanning);
  el.scanProgressBar.classList.toggle('indeterminate', scanning && !total);
  el.scanProgressFill.style.width = total ? `${Math.min(100, (done / total) * 100)}%` : '0%';
});
window.api.onDetailProgress(({ done, total, active }) => {
  lastDetailProgress = { done, total, active };
  renderScanStatus();
});
window.api.onPairingProgress(({ done, total, active }) => {
  lastPairingProgress = { done, total, active };
  renderScanStatus();
});
window.api.onThumbnailProgress(({ done, total, active }) => {
  lastThumbnailProgress = { done, total, active };
  renderScanStatus();
});

el.groupToggle.setAttribute('aria-pressed', String(state.groupSeries));
el.sortSelect.value = state.sort;
applySkipAmount(state.skipAmount);

/* ---------------- theme ---------------- */

const lightMedia = window.matchMedia('(prefers-color-scheme: light)');

/** The theme currently in effect: an explicit override, else the OS preference. */
function effectiveTheme() {
  return document.documentElement.getAttribute('data-theme')
    || (lightMedia.matches ? 'light' : 'dark');
}

function updateThemeButton() {
  // Show the sun in dark mode (click for light) and the moon in light mode.
  el.themeIcon.setAttribute('href', effectiveTheme() === 'dark' ? '#icon-sun' : '#icon-moon');
}

function toggleTheme() {
  const next = effectiveTheme() === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeButton();
}

el.themeBtn.addEventListener('click', toggleTheme);
// Follow OS changes when the user hasn't chosen an explicit override.
lightMedia.addEventListener('change', () => {
  if (!localStorage.getItem('theme')) updateThemeButton();
});
updateThemeButton();

// Needed before the first src assignment so the Web Audio analyser (skip
// silence) can read the ab-media:// stream instead of a tainted, all-zero one.
el.audio.crossOrigin = 'anonymous';
el.audio.preservesPitch = true;
el.skipSilenceBtn.setAttribute('aria-pressed', String(state.skipSilence));
el.normalizeBtn.setAttribute('aria-pressed', String(state.normalize));
el.voiceBoostBtn.setAttribute('aria-pressed', String(state.voiceBoost));
el.discordBtn.setAttribute('aria-pressed', String(state.discordPresence));
// The main process's enabled flag starts false regardless of what was
// persisted last session — sync it once at startup rather than waiting for
// the user to click the button again.
window.api.setDiscordPresenceEnabled(state.discordPresence);

/* ---------------- OS media integration ----------------
 * mediaSession action handlers are set once here rather than per-book — they
 * close over live state (state.playing, state.skipAmount) so they stay
 * correct as playback moves between books. This is what makes the Windows
 * media flyout, lock screen, and hardware/keyboard media keys work; the
 * taskbar thumbbar buttons (main process, src/main/taskbar.js) are a
 * separate native Shell feature and route through media:control instead,
 * since only this renderer knows how to actually drive playback.
 * ---------------- */

if ('mediaSession' in navigator) {
  navigator.mediaSession.setActionHandler('play', () => { el.audio.play().catch(() => {}); });
  navigator.mediaSession.setActionHandler('pause', () => pauseWithBookmark());
  navigator.mediaSession.setActionHandler('previoustrack', () => jumpChapter(-1));
  navigator.mediaSession.setActionHandler('nexttrack', () => jumpChapter(1));
  navigator.mediaSession.setActionHandler('seekbackward', () => seekTo(globalTime() - state.skipAmount));
  navigator.mediaSession.setActionHandler('seekforward', () => seekTo(globalTime() + state.skipAmount));
}

window.api.onMediaControl((action) => {
  if (action === 'prev') jumpChapter(-1);
  else if (action === 'next') jumpChapter(1);
  else if (action === 'playpause') togglePlayPause();
});

/** Opens a book by id if it's actually in the loaded library — used for both a jump-list launch and a jump-list click while already running. */
function openBookIfExists(bookId) {
  if (bookId && state.books.some((b) => b.id === bookId)) openBook(bookId);
}
window.api.onOpenBook(openBookIfExists);

window.api.getState().then((s) => {
  applyState(s);
  // One-shot: only set when this launch came from a taskbar jump-list click.
  window.api.getInitialOpenBook().then(openBookIfExists);
});
