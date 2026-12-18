'use strict';
// Starting folders for native file pickers. No Electron import, so the
// unit tests run under plain Node.
const fs = require('node:fs');
const path = require('node:path');

function isDir(p) {
  try {
    return fs.statSync(p).isDirectory();
  } catch {
    return false;
  }
}

// First candidate that exists as a directory, or undefined (Electron then
// falls back to its own default).
function firstExistingDir(candidates, exists = isDir) {
  for (const c of candidates || []) {
    if (typeof c === 'string' && c && exists(c)) return c;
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
