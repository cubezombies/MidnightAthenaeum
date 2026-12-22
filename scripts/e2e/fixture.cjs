'use strict';

// Synthetic library for the end-to-end scenes, shaped like the state main.js
// sends the renderer (see currentState). No real library data: titles are
// generated and every track points at one ffmpeg-made tone file.
//
// Shape the scenes rely on:
// - books 0-5 in progress (6 x 150px cards: overflows the Continue shelf at
//   800px wide, fits at 1440px), each with 8+ chapters
// - books 6-8 finished, the rest never started
// - every book is a single 600 s track with evenly spaced chapters

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const TRACK_SECONDS = 600;
const BOOKS = 40;
const IN_PROGRESS = 6;
const FINISHED = 3;
const FOLDER = path.join(os.tmpdir(), 'ma-e2e-library');

function makeToneFile() {
  const file = path.join(os.tmpdir(), `ma-e2e-tone-${TRACK_SECONDS}s.mp3`);
  if (fs.existsSync(file) && fs.statSync(file).size > 0) return file;
  const ffmpeg = require('ffmpeg-static');
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-f', 'lavfi', '-i', `sine=frequency=220:duration=${TRACK_SECONDS}`,
    '-ac', '1', '-b:a', '32k', file]);
  return file;
}

function makeState(mediaUrl) {
  const tone = makeToneFile();
  const now = Date.now();
  const books = [];
  const progress = {};
  for (let i = 0; i < BOOKS; i++) {
    const id = `fixture${String(i).padStart(2, '0')}`;
    const n = 8 + (i % 20);
    const len = TRACK_SECONDS / n;
    books.push({
      id, kind: 'single', title: `Fixture Book ${i + 1}`, author: `Author ${String.fromCharCode(65 + (i % 7))}`,
      narrator: `Narrator ${(i % 5) + 1}`, fullCast: i % 9 === 0, genres: [['Fantasy'], ['Mystery'], ['Science Fiction']][i % 3],
      year: 1990 + i, description: `Generated test book ${i + 1}.`, duration: TRACK_SECONDS,
      chapters: Array.from({ length: n }, (_, c) => ({ title: `Chapter ${c + 1}`, start: c * len, end: (c + 1) * len })),
      tracks: [{ url: mediaUrl(tone), title: `Fixture Book ${i + 1}`, duration: TRACK_SECONDS, offset: 0 }],
      coverUrl: null, coverThumbUrl: null, waveformUrl: null, mtimeMs: now - i * 86400000,
      fileName: `fixture-${i + 1}.mp3`, trackCount: 1, metadataSource: null, detailPending: false,
      tagsFailed: false, detailFailed: false, hasEbook: false, isAudibleOrigin: false,
      sourceDir: path.join(FOLDER, `Fixture Book ${i + 1}`),
    });
    if (i < IN_PROGRESS) progress[id] = { position: 100 + i * 60, updatedAt: now - i * 60000 };
    else if (i < IN_PROGRESS + FINISHED) progress[id] = { position: TRACK_SECONDS, finished: true, updatedAt: now - i * 3600000 };
  }
  return {
    folders: [FOLDER], folderCounts: { [FOLDER]: books.length },
    books, progress, bookmarks: {}, normalization: {}, scanning: false,
  };
}

module.exports = { makeState, TRACK_SECONDS };
