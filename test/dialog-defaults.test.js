'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { firstExistingDir, bookFolder } = require('../src/main/dialog-defaults');

test('returns first existing dir', async () => {
  assert.equal(await firstExistingDir(['A', 'B'], (p) => p === 'B'), 'B');
});

test('skips missing dirs and empty values', async () => {
  assert.equal(await firstExistingDir([undefined, '', null, 'X', 'M'], (p) => p === 'M'), 'M');
});

test('returns undefined when none exist', async () => {
  assert.equal(await firstExistingDir(['A'], () => false), undefined);
});

test('default exists rejects files', async () => {
  assert.equal(await firstExistingDir([__filename]), undefined);
  assert.equal(await firstExistingDir([__dirname]), __dirname);
});

test('a folder that never answers is skipped after the timeout', async () => {
  const hang = (p) => (p === 'slow' ? new Promise(() => {}) : p === 'M');
  assert.equal(await firstExistingDir(['slow', 'M'], hang, 50), 'M');
});

test('bookFolder prefers sourceDir', () => {
  assert.equal(bookFolder({ sourceDir: 'D', tracks: [{ filePath: 'T/a.mp3' }] }), 'D');
});

test('bookFolder falls back to first track', () => {
  assert.equal(bookFolder({ tracks: [{ filePath: path.join('T', 'a.mp3') }] }), 'T');
});

test('bookFolder handles nothing', () => {
  assert.equal(bookFolder(null), undefined);
  assert.equal(bookFolder({ tracks: [] }), undefined);
});
