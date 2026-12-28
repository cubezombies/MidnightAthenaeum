'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const Module = require('node:module');
const { execFileSync } = require('node:child_process');

// paths.js asks Electron where the app's data lives; nothing else here needs it.
const load = Module._load;
Module._load = (name, ...rest) => (name === 'electron' ? { app: { getPath: () => os.tmpdir() } } : load(name, ...rest));
const mp4 = require('../src/main/mp4-chapters');
const realDuration = mp4.readMp4Duration;
let opened = 0;
let pretendDuration = null; // seconds; the files themselves last one
mp4.readMp4Duration = async (f) => { opened += 1; return pretendDuration ?? realDuration(f); }; // before library.js picks it up
const { scanLibrary, findReidentified, hashId } = require('../src/main/library');
const { updateLibrary } = require('../src/main/library-update');
Module._load = load;

const base = fs.mkdtempSync(path.join(os.tmpdir(), 'ma-update-'));
test.after(() => fs.rmSync(base, { recursive: true, force: true }));
const tone = {};
for (const ext of ['mp3', 'm4b']) {
  tone[ext] = path.join(base, `tone.${ext}`);
  execFileSync(require('ffmpeg-static'), ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=220:duration=1', tone[ext]]);
}

let libs = 0;
let clock = 1_700_000_000;
async function library(files) {
  libs += 1;
  const root = path.join(base, `lib${libs}`);
  const lib = { root, at: (...p) => path.join(root, ...p) };
  lib.add = (rel) => {
    const file = lib.at(rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.copyFileSync(tone[path.extname(rel).slice(1)], file);
    clock += 1; // distinct dates, as real files have
    fs.utimesSync(file, clock, clock);
    return file;
  };
  files.forEach(lib.add);
  lib.scan = (opts) => scanLibrary([root], lib.books ?? [], undefined, opts);
  lib.books = await lib.scan();
  lib.update = async (...events) => {
    const r = await updateLibrary([root], lib.books, events.map((e) => (Array.isArray(e)
      ? { path: lib.at(e[0]), type: e[1] } : { path: lib.at(e), type: 'rename' })), { settleMs: 5 });
    const gone = new Set([...r.removedIds, ...r.upserts.map((b) => b.id)]);
    lib.after = [...lib.books.filter((b) => !gone.has(b.id)), ...r.upserts];
    return r;
  };
  lib.assertLikeFullScan = async () => {
    const shape = (books) => books.map((b) => [b.id, b.kind, b.sourceDir, b.title, b.tracks.map((t) => t.filePath)])
      .sort((a, b) => a[0].localeCompare(b[0]));
    assert.deepEqual(shape(lib.after), shape(await scanLibrary([root], [])));
  };
  return lib;
}

test('adds a copied-in folder, leaving other books alone', async () => {
  const lib = await library(['A/1.mp3', 'A/2.mp3', 'B/b.m4b']);
  lib.add('C/1.mp3'); lib.add('C/2.mp3');
  const r = await lib.update('C');
  assert.equal(r.upserts.length, 1);
  assert.deepEqual(r.removedIds, []);
  assert.ok(r.upserts[0].dirSig);
  await lib.assertLikeFullScan();
});

test('adds a file dropped straight into the library folder', async () => {
  const lib = await library(['A/1.mp3', 'x.m4b']);
  lib.add('y.m4b');
  await lib.update('y.m4b');
  await lib.assertLikeFullScan();
});

test('removes a deleted book, and a deleted folder of books', async () => {
  const lib = await library(['A/1.mp3', 'Series/One/1.mp3', 'Series/Two/2.m4b']);
  fs.rmSync(lib.at('Series'), { recursive: true });
  const r = await lib.update('Series');
  assert.equal(r.removedIds.length, 2);
  assert.deepEqual(r.moved, []);
  await lib.assertLikeFullScan();
});

test('a renamed folder is the same book, so its data can follow', async () => {
  const lib = await library(['A/1.mp3', 'Old/1.mp3', 'Old/2.mp3']);
  const old = lib.books.find((b) => b.sourceDir === lib.at('Old'));
  fs.renameSync(lib.at('Old'), lib.at('New'));
  const r = await lib.update('Old', 'New');
  assert.deepEqual(r.moved, [[old.id, r.upserts[0].id]]);
  assert.deepEqual(r.removedIds, [old.id]);
  await lib.assertLikeFullScan();
});

test('a track added to a book keeps it the same book', async () => {
  const lib = await library(['A/1.mp3', 'A/2.mp3']);
  const old = lib.books[0];
  lib.add('A/3.mp3');
  const r = await lib.update('A/3.mp3', ['A', 'change']);
  assert.deepEqual(r.moved, [[old.id, r.upserts[0].id]]);
  await lib.assertLikeFullScan();
});

test('copies of one book are never mistaken for a move', async () => {
  const lib = await library(['Old/1.mp3']);
  const stat = fs.statSync(lib.at('Old/1.mp3'));
  for (const d of ['New1', 'New2']) { lib.add(`${d}/1.mp3`); fs.utimesSync(lib.at(d, '1.mp3'), stat.atime, stat.mtime); }
  fs.rmSync(lib.at('Old'), { recursive: true });
  const r = await lib.update('Old', 'New1', 'New2');
  assert.deepEqual(r.moved, []);
  await lib.assertLikeFullScan();
});

test('a second part or disc joins the one already there', async () => {
  const lib = await library(['Saga (1 of 2)/1.mp3', 'Set/Disc 1/1.mp3', 'Z/1.mp3']);
  lib.add('Saga (2 of 2)/1.mp3'); lib.add('Set/Disc 2/1.mp3');
  const r = await lib.update('Saga (2 of 2)', 'Set/Disc 2');
  assert.equal(r.moved.length, 2);
  await lib.assertLikeFullScan();
  lib.books = lib.after;
  fs.rmSync(lib.at('Set/Disc 1'), { recursive: true });
  await lib.update('Set/Disc 1');
  await lib.assertLikeFullScan();
});

test('a file edited in place is read again under the same id', async () => {
  const lib = await library(['A/a.m4b']);
  lib.add('A/a.m4b');
  const r = await lib.update(['A/a.m4b', 'change']);
  assert.equal(r.upserts[0].id, lib.books[0].id);
  assert.deepEqual(r.removedIds, []);
});

test('covers, text files and folder timestamps change nothing', async () => {
  const lib = await library(['A/1.mp3']);
  fs.writeFileSync(lib.at('A/cover.jpg'), 'x');
  const r = await lib.update('A/cover.jpg', ['A', 'change']);
  assert.deepEqual([r.retry, r.upserts, r.removedIds], [false, [], []]);
});

test('keeps every book when the library folder is gone or lists as empty', async () => {
  const lib = await library(['A/1.mp3', 'B/b.m4b']);
  fs.renameSync(lib.root, `${lib.root}-off`);
  let r = await lib.update('A', 'B');
  assert.deepEqual([r.retry, r.removedIds], [true, []]);
  fs.mkdirSync(lib.root);
  r = await lib.update('A', 'B');
  assert.deepEqual([r.retry, r.removedIds], [true, []]);
});

test('keeps a book whose folder exists but cannot be read', async () => {
  const lib = await library(['A/1.mp3', 'B/1.mp3']);
  const fsp = require('node:fs/promises');
  const { readdir } = fsp;
  fsp.readdir = (d, ...rest) => (d === lib.at('A') ? Promise.reject(Object.assign(new Error('denied'), { code: 'EPERM' })) : readdir(d, ...rest));
  try {
    const r = await lib.update('A');
    assert.deepEqual([r.retry, r.removedIds], [true, []]);
  } finally {
    fsp.readdir = readdir;
  }
});

test('a book taken out of the library but kept on disk stays out', async (t) => {
  pretendDuration = 9 * 3600; // book-length, so files side by side are separate books
  t.after(() => { pretendDuration = null; });
  const lib = await library(['a.m4b', 'b.m4b']);
  lib.books = lib.books.filter((b) => !b.tracks[0].filePath.endsWith('a.m4b'));
  lib.add('c.m4b');
  const r = await lib.update('c.m4b');
  assert.deepEqual(r.upserts.map((b) => path.basename(b.tracks[0].filePath)), ['c.m4b']);
});

test('waits for a file that is still being written', async () => {
  const lib = await library(['A/1.mp3']);
  const file = lib.add('B/b.m4b');
  const timer = setInterval(() => fs.appendFileSync(file, 'x'), 1);
  const r = await updateLibrary([lib.root], lib.books, [{ path: lib.at('B'), type: 'rename' }], { settleMs: 150 });
  clearInterval(timer);
  assert.deepEqual([r.retry, r.upserts], [true, []]);
});

test('ignores changes outside the library and in skipped folders', async () => {
  const lib = await library(['A/1.mp3']);
  lib.add('.stash/1.mp3');
  const r = await updateLibrary([lib.root], lib.books, [
    { path: path.join(base, 'elsewhere'), type: 'rename' }, { path: lib.at('.stash'), type: 'rename' },
  ], { settleMs: 5 });
  assert.deepEqual([r.retry, r.upserts, r.removedIds], [false, [], []]);
});

test('a routine scan opens no files to regroup an unchanged folder', async () => {
  const lib = await library(['Parts/001.m4b', 'Parts/002.m4b', 'Parts/003.m4b']);
  assert.equal(lib.books.length, 1);
  lib.books = lib.books.map((b) => ({ ...b, detailPending: false }));
  opened = 0;
  const again = await lib.scan();
  assert.equal(opened, 0);
  assert.deepEqual(again, lib.books);
  await lib.scan({ deep: true });
  assert.equal(opened, 3, 'a deep scan still looks');
  opened = 0;
  lib.add('Parts/004.m4b');
  assert.equal((await lib.scan())[0].tracks.length, 4);
  assert.ok(opened >= 4, 'so does a scan after a change');
});

const SERRANO = ['Hunting Party', 'Sporting Chance'].flatMap((t) => [1, 2].map((n) => `GA/${t} (${n} of 2)/1.mp3`));

test('books in parts side by side with equally many files are all kept', async () => {
  const lib = await library([...SERRANO, 'GA/loose1.mp3', 'GA/loose2.mp3']);
  assert.equal(lib.books.length, 3);
  assert.equal(new Set(lib.books.map((b) => b.id)).size, 3);
  // Adding a third later leaves the ids of the others alone.
  lib.add('GA/Winning Colors (1 of 2)/1.mp3'); lib.add('GA/Winning Colors (2 of 2)/1.mp3');
  const r = await lib.update('GA/Winning Colors (1 of 2)', 'GA/Winning Colors (2 of 2)');
  assert.deepEqual([r.upserts.length, r.removedIds.length], [1, 0]);
  await lib.assertLikeFullScan();
});

test('the one that used to show keeps its data under its new id', async () => {
  const lib = await library([...SERRANO, 'A/1.mp3', 'A/2.mp3']);
  const shown = lib.books.find((b) => b.title === 'Sporting Chance');
  const oldId = hashId(`${lib.at('GA')}::2`); // how 0.27.0 and earlier named it
  const before = lib.books.filter((b) => b.sourceDir !== lib.at('GA')).concat({ ...shown, id: oldId });
  lib.books = before;
  const after = await lib.scan();
  assert.equal(after.length, 3);
  assert.deepEqual(findReidentified(before, after), [[oldId, shown.id]]);
  assert.deepEqual(findReidentified(after, after), []);
  // The same when a change is noticed before any scan has finished.
  const r = await lib.update('GA/Sporting Chance (2 of 2)');
  assert.deepEqual(r.moved, [[oldId, shown.id]]);
});
