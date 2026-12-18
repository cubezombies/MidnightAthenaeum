'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { firstExistingDir, bookFolder } = require('../src/main/dialog-defaults');

test('returns first existing dir', () => {
  assert.equal(firstExistingDir(['A', 'B'], (p) => p === 'B'), 'B');
});

test('skips missing dirs and empty values', () => {
  assert.equal(firstExistingDir([undefined, '', null, 'X', 'M'], (p) => p === 'M'), 'M');
});

test('returns undefined when none exist', () => {
  assert.equal(firstExistingDir(['A'], () => false), undefined);
});

test('default exists rejects files', () => {
  assert.equal(firstExistingDir([__filename]), undefined);
  assert.equal(firstExistingDir([__dirname]), __dirname);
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
