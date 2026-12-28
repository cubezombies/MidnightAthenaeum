'use strict';

/**
 * Notices changes in the library folders while the app is open and hands them
 * over in settled batches (see library-update.js for what happens to them).
 *
 * Windows reports a whole folder tree through one handle, so watching costs
 * nothing per file and never touches the drive. What it reports is only a
 * hint, though: events arrive in bursts, while files are still being written,
 * and can be lost altogether. So nothing is acted on until the part of the
 * library concerned has been quiet for a while, and when Windows says it lost
 * track, or a drive comes back, a normal scan settles it.
 *
 * Time, the file system and the actions are passed in, so all of this can be
 * tested without waiting for any of them.
 */

const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');

const { isSkippedDir } = require('./group');

const QUIET_MS = 30_000;
const RETRY_FOLDER_MS = 60_000;
// A change that still can't be read after this many tries is left for the
// next full scan. Finishing a copy raises a new event, which starts over.
const MAX_ATTEMPTS = 20;

function watchFolder(folder, onEvent, onError) {
  const watcher = fs.watch(folder, { recursive: true }, onEvent);
  watcher.on('error', onError);
  return watcher;
}

async function isReadable(folder) {
  try {
    await fsp.readdir(folder);
    return true;
  } catch {
    return false;
  }
}

/**
 * `onChanges(events)` gets `{ path, type }` items and resolves false to be
 * asked again later. `onRescan()` starts a normal scan. Call `tick()` every
 * few seconds.
 */
function createLibraryWatcher({
  onChanges, onRescan, isBusy, watch = watchFolder, readable = isReadable, now = Date.now, quietMs = QUIET_MS,
}) {
  const watchers = new Map(); // folder -> watcher
  const lost = new Map(); // folder -> when to try it again
  // First-level entry of a library folder -> its pending changes. Kept apart
  // so one long download doesn't delay a book that has already arrived.
  const pending = new Map(); // key -> { folder, events: Map<path, type>, lastAt, attempts }
  let rescanAt = null;
  let running = false;

  function onEvent(folder, type, filename) {
    if (!filename) {
      rescanAt = now() + quietMs; // the event buffer overflowed: anything may have changed
      return;
    }
    const name = String(filename);
    const parts = name.split(path.sep);
    if (parts.some(isSkippedDir)) return;
    const key = path.join(folder, parts[0]).toLowerCase();
    let entry = pending.get(key);
    if (!entry) pending.set(key, entry = { folder, events: new Map() });
    const full = path.join(folder, name);
    // 'rename' (appeared or disappeared) says more than 'change': keep it.
    if (entry.events.get(full) !== 'rename') entry.events.set(full, type);
    entry.lastAt = now();
    entry.attempts = 0;
  }

  function start(folder) {
    try {
      const watcher = watch(
        folder,
        (type, filename) => { if (watchers.get(folder) === watcher) onEvent(folder, type, filename); },
        (err) => {
          if (watchers.get(folder) !== watcher) return;
          console.warn(`[watch] stopped watching ${folder}: ${err.message}`);
          stop(folder);
          lost.set(folder, now() + RETRY_FOLDER_MS);
        },
      );
      watchers.set(folder, watcher);
      return true;
    } catch (err) {
      console.warn(`[watch] cannot watch ${folder}: ${err.message}`);
      return false;
    }
  }

  function stop(folder) {
    const watcher = watchers.get(folder);
    watchers.delete(folder);
    watcher?.close();
  }

  /** Watch exactly these folders. */
  async function sync(folders) {
    for (const folder of [...watchers.keys()]) if (!folders.includes(folder)) stop(folder);
    for (const folder of [...lost.keys()]) if (!folders.includes(folder)) lost.delete(folder);
    for (const [key, entry] of pending) if (!folders.includes(entry.folder)) pending.delete(key);
    const added = folders.filter((f) => !watchers.has(f) && !lost.has(f));
    for (const f of added) lost.set(f, Infinity); // claimed, so an overlapping sync() can't start it twice
    for (const folder of added) {
      const ok = await readable(folder);
      if (!lost.has(folder)) continue; // removed again meanwhile
      if (ok && start(folder)) lost.delete(folder);
      else lost.set(folder, now() + RETRY_FOLDER_MS);
    }
  }

  async function retryLost() {
    for (const [folder, retryAt] of [...lost]) {
      if (now() < retryAt) continue;
      const ok = await readable(folder);
      if (!lost.has(folder)) continue;
      if (ok && start(folder)) {
        lost.delete(folder);
        rescanAt = now() + quietMs; // whatever happened meanwhile went unseen
      } else {
        lost.set(folder, now() + RETRY_FOLDER_MS);
      }
    }
  }

  async function deliver() {
    const settled = [...pending].filter(([, e]) => now() - e.lastAt >= quietMs);
    if (!settled.length) return;
    for (const [key] of settled) pending.delete(key);
    const events = settled.flatMap(([, e]) => [...e.events].map(([p, type]) => ({ path: p, type })));
    let ok = false;
    try {
      ok = await onChanges(events);
    } catch (err) {
      console.error('[watch] update failed:', err);
    }
    if (ok) return;
    for (const [key, entry] of settled) {
      const attempts = entry.attempts + 1;
      if (attempts >= MAX_ATTEMPTS) {
        console.warn(`[watch] giving up on ${key} until the next scan`);
        continue;
      }
      const newer = pending.get(key); // more may have happened during the attempt
      const merged = new Map([...entry.events, ...(newer?.events ?? [])]);
      pending.set(key, { folder: entry.folder, events: merged, lastAt: now(), attempts: newer ? 0 : attempts });
    }
  }

  async function tick() {
    if (running) return;
    running = true;
    try {
      await retryLost();
      if (isBusy()) return;
      if (rescanAt !== null && now() >= rescanAt) {
        rescanAt = null;
        onRescan();
        return;
      }
      await deliver();
    } finally {
      running = false;
    }
  }

  function close() {
    for (const folder of [...watchers.keys()]) stop(folder);
    lost.clear();
    pending.clear();
    rescanAt = null;
  }

  return { sync, tick, close };
}

module.exports = { createLibraryWatcher };
