'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { isBookId, isCoverId } = require('../src/main/ids');
const { hashId } = require('../src/main/parse-core');

test('real book ids pass', () => {
  assert.equal(isBookId(hashId('E:\\Books\\Some Book.m4b')), true);
  assert.equal(isBookId('0123456789abcdef'), true);
});

test('book ids that could leave the cover folder are rejected', () => {
  for (const bad of ['../../evil', '..\\x', 'a/b', '0123456789ABCDEF', '0123456789abcde', '0123456789abcdef0', '', null, undefined, 42, {}]) {
    assert.equal(isBookId(bad), false, String(bad));
  }
});

test('cover ids must be positive integers', () => {
  for (const ok of [1, 8231856, '8231856']) assert.equal(isCoverId(ok), true, String(ok));
  for (const bad of [0, -1, 1.5, NaN, '0', '12a', '1/../x', '', null, undefined, '12345678901234567', {}]) {
    assert.equal(isCoverId(bad), false, String(bad));
  }
});
