'use strict';

/**
 * Brings the library up to date with a batch of changes seen by
 * library-watch.js, reading only the parts of the disk they touched.
 *
 * Books are grouped by looking at their neighbours (discs of a set, parts of
 * a split production, several books in one folder), so a changed file can't be
 * looked at alone. Everything already known about the rest of the library is
 * used as that context instead of being read again, which is what makes the
 * result the same as a full scan's without the cost of one.
 *
 * Nothing is written here: the caller gets a list of differences to apply.
 */

const fsp = require('node:fs/promises');
const path = require('node:path');

const { isSkippedDir, groupIntoBooks, consolidatePartedFolders } = require('./group');
const library = require('./library');

const SETTLE_MS = 1500;

const fold = (p) => p.toLowerCase();
const isAudio = (p) => library.AUDIO_EXTENSIONS.has(path.extname(p).toLowerCase());
const isInside = (dir, p) => p === dir || p.startsWith(dir.endsWith(path.sep) ? dir : dir + path.sep);

async function statOrNull(p) {
  try {
    return await fsp.stat(p);
  } catch (err) {
    if (err.code === 'ENOENT') return null;
    throw err;
  }
}

/** The folders to read again. A `recursive` scope covers everything below it. */
class Scopes {
  #flat = new Map(); // folded dir -> dir
  #trees = new Map();

  addFolder(dir) { this.#flat.set(fold(dir), dir); }

  addTree(dir) { this.#trees.set(fold(dir), dir); }

  covers(file) {
    const f = fold(file);
    if (this.#flat.has(path.dirname(f))) return true;
    for (const dir of this.#trees.keys()) if (isInside(dir, f)) return true;
    return false;
  }

  async* files(folders) {
    const depthOf = (dir) => {
      const root = folders.find((f) => isInside(fold(f), fold(dir)));
      const rel = root ? path.relative(root, dir) : '';
      return rel ? rel.split(path.sep).length : 0;
    };
    const strict = true;
    for (const dir of this.#trees.values()) yield* library.walk(dir, depthOf(dir), { strict });
    for (const dir of this.#flat.values()) yield* library.walk(dir, depthOf(dir), { strict, recursive: false });
  }
}

/** Turns events into folders to read, plus a test for "was this file itself reported". */
async function readEvents(events, folders) {
  const scopes = new Scopes();
  const touched = new Set();
  const touchedTrees = [];
  for (const { path: p, type } of events) {
    if (!folders.some((f) => isInside(fold(f), fold(p)))) continue;
    const stat = await statOrNull(p);
    if (!stat || (stat.isDirectory() && type === 'rename')) {
      // Gone (file or folder, there's no telling which), or a folder that
      // appeared: moving one in is a single event for all of its contents.
      scopes.addTree(p);
      touchedTrees.push(fold(p));
    } else if (stat.isFile() && isAudio(p)) {
      scopes.addFolder(path.dirname(p));
      touched.add(fold(p));
    }
    // Anything else is a cover, a text file, or the folder entry's own
    // timestamp moving along with its contents.
  }
  return { scopes, isTouched: (f) => touched.has(fold(f)) || touchedTrees.some((d) => isInside(d, fold(f))) };
}

/**
 * True if any library folder looks unavailable. A folder that suddenly lists
 * as empty counts: that's a drive or share failing, not every book deleted.
 */
async function folderUnavailable(folders, books) {
  for (const folder of folders) {
    let entries;
    try {
      entries = await fsp.readdir(folder);
    } catch {
      return true;
    }
    if (!entries.length && books.some((b) => isInside(fold(folder), fold(b.sourceDir)))) return true;
  }
  return false;
}

async function fileKeys(files) {
  const keys = [];
  for (const file of files) {
    const handle = await fsp.open(file, 'r'); // fails while a copy still holds the file
    try {
      const { size, mtimeMs } = await handle.stat();
      keys.push(`${size}:${mtimeMs}`);
    } finally {
      await handle.close();
    }
  }
  return keys.join('|');
}

/** False if any of these files is locked, gone, or still being written. */
async function isSettled(files, settleMs) {
  if (!files.length) return true;
  try {
    const before = await fileKeys(files);
    await new Promise((resolve) => { setTimeout(resolve, settleMs); });
    return before === await fileKeys(files);
  } catch {
    return false;
  }
}

/** A book's files regardless of where they are: sizes and dates survive a rename. */
function contentKey(book) {
  return book.signature.split('|').map((s) => s.split(':').slice(-2).join(':')).join('|');
}

/**
 * Pairs a removed book with the added book it turned into, so what's stored
 * under its id can follow: the same files somewhere else (a rename), or some
 * of the same files in a different set (a track added or removed). Only when
 * there's exactly one candidate on both sides.
 */
function findMoved(removed, added) {
  const moved = [];
  const match = (keysOf) => {
    const byKey = (books) => {
      const map = new Map();
      for (const b of books) {
        if (moved.some((pair) => pair.includes(b.id))) continue;
        for (const key of new Set(keysOf(b))) map.set(key, (map.get(key) ?? new Set()).add(b));
      }
      return map;
    };
    const olds = byKey(removed);
    const news = byKey(added);
    const partners = new Map(); // book -> Set of books on the other side
    for (const [key, os] of olds) {
      for (const o of os) {
        for (const n of news.get(key) ?? []) {
          partners.set(o, (partners.get(o) ?? new Set()).add(n));
          partners.set(n, (partners.get(n) ?? new Set()).add(o));
        }
      }
    }
    for (const o of removed) {
      const [n, ...more] = partners.get(o) ?? [];
      if (n && !more.length && partners.get(n).size === 1) moved.push([o.id, n.id]);
    }
  };
  match((b) => [contentKey(b)]);
  match((b) => b.tracks.map((t) => fold(t.filePath)));
  return moved;
}

/**
 * @returns {Promise<{ retry: boolean, upserts: object[], removedIds: string[], moved: [string, string][] }>}
 * `retry` means something couldn't be read yet and nothing should be applied.
 * `moved` pairs an id in `removedIds` with the id in `upserts` that replaces it.
 */
async function updateLibrary(folders, books, events, { settleMs = SETTLE_MS } = {}) {
  const outcome = (retry, changes) => ({ retry, upserts: [], removedIds: [], moved: [], ...changes });

  let scopes;
  let isTouched;
  let affected;
  const onDisk = new Map(); // folded path -> path
  try {
    ({ scopes, isTouched } = await readEvents(events, folders));

    // A book with one file in scope needs all of its folders in scope, and
    // those may hold further books.
    affected = new Set();
    for (let grew = true; grew;) {
      grew = false;
      for (const book of books) {
        if (affected.has(book) || !book.tracks.some((t) => scopes.covers(t.filePath))) continue;
        affected.add(book);
        for (const t of book.tracks) if (!scopes.covers(t.filePath)) scopes.addFolder(path.dirname(t.filePath));
        grew = true;
      }
    }

    for await (const file of scopes.files(folders)) {
      const inner = path.relative(folders.find((f) => isInside(fold(f), fold(file))) ?? '', path.dirname(file));
      if (!inner.split(path.sep).some(isSkippedDir)) onDisk.set(fold(file), file);
    }
  } catch (err) {
    console.warn(`[library] update postponed: ${err.message}`);
    return outcome(true);
  }

  if (!affected.size && !onDisk.size) return outcome(false);
  // Checked after reading, so a drive that vanished half-way is caught too.
  if (await folderUnavailable(folders, books)) return outcome(true);

  const context = [];
  for (const book of books) if (!affected.has(book)) for (const t of book.tracks) context.push(t.filePath);
  const grouped = consolidatePartedFolders(groupIntoBooks([...context, ...onDisk.values()]));
  const units = await library.consolidateSelfContainedParts(
    grouped.filter((u) => u.files.some((f) => onDisk.has(fold(f)))),
  );

  const byId = new Map(books.map((b) => [b.id, b]));
  const ownedFiles = new Set([...affected].flatMap((b) => b.tracks.map((t) => fold(t.filePath))));
  const wanted = units.filter((u) => byId.has(library.unitId(u))
    // Files nobody reported and no book owns belong to a book the user took
    // out of the library but kept on disk. It stays out.
    || u.files.some((f) => isTouched(f) || ownedFiles.has(fold(f))));

  const fresh = wanted.flatMap((u) => u.files).filter(isTouched);
  if (!await isSettled(fresh, settleMs)) return outcome(true);

  const kept = new Set();
  const usedFiles = new Set();
  const upserts = [];
  for (const unit of wanted) {
    const id = library.unitId(unit);
    const { book, cacheHit } = await library.buildUnit(unit, {
      id, cached: byId.get(id), dirSig: await library.dirSignature(unit),
    });
    if (!book) return outcome(true);
    kept.add(id);
    for (const f of unit.files) usedFiles.add(fold(f));
    if (!cacheHit) upserts.push(book);
  }

  // Gone from disk, or absorbed into one of the books just built.
  const removed = books.filter((b) => !kept.has(b.id)
    && (affected.has(b) || b.tracks.some((t) => usedFiles.has(fold(t.filePath)))));
  return outcome(false, {
    upserts,
    removedIds: removed.map((b) => b.id),
    moved: findMoved(removed, upserts.filter((b) => !byId.has(b.id))),
  });
}

module.exports = { updateLibrary };
