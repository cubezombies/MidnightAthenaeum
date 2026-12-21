'use strict';
// Starting folders for native file pickers. No Electron import, so the
// unit tests run under plain Node.
const fs = require('node:fs');
const path = require('node:path');

async function isDir(p) {
  try {
    return (await fs.promises.stat(p)).isDirectory();
  } catch {
    return false;
  }
}

// A library folder on a sleeping drive or a disconnected network share can
// take seconds to answer; past this, treat it as missing and try the next.
const CHECK_TIMEOUT_MS = 1500;

function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((resolve) => { timer = setTimeout(() => resolve(false), ms); });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

// First candidate that exists as a directory, or undefined (Electron then
// falls back to its own default). Async, so a slow drive never blocks the
// main process.
async function firstExistingDir(candidates, exists = isDir, timeoutMs = CHECK_TIMEOUT_MS) {
  for (const c of candidates || []) {
    if (typeof c === 'string' && c && await withTimeout(Promise.resolve(exists(c)), timeoutMs)) return c;
  }
  return undefined;
}

// The folder a book's files live in: sourceDir, else the first track's folder.
function bookFolder(book) {
  if (!book) return undefined;
  if (typeof book.sourceDir === 'string' && book.sourceDir) return book.sourceDir;
  const first = Array.isArray(book.tracks) ? book.tracks[0] : null;
  return first && first.filePath ? path.dirname(first.filePath) : undefined;
}

module.exports = { firstExistingDir, bookFolder };
