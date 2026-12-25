'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { SHELF_LIMIT, continueListening, createPrefetcher } = require('../src/main/waveform-prefetch');

const books = ['a', 'b', 'c', 'd', 'e'].map((id) => ({ id }));
const progress = {
  a: { position: 100, updatedAt: 1 },
  b: { position: 100, updatedAt: 3 },
  c: { position: 10, updatedAt: 9 }, // barely started
  d: { position: 100, updatedAt: 8, finished: true },
  e: { position: 100, updatedAt: 2, finished: true, finishedOverride: false }, // marked not finished
};

function setup({ idle = true, cached = [] } = {}) {
  const s = { idle, cached: new Set(cached), jobs: [] };
  s.prefetcher = createPrefetcher({
    getBooks: () => books, getProgress: () => progress,
    hasWaveform: (id) => s.cached.has(id), isIdle: () => s.idle,
    request: (book, onDone) => { s.jobs.push({ id: book.id, onDone }); return true; },
  });
  s.finish = (ok, cancelled = false) => {
    const job = s.jobs.at(-1);
    if (ok) s.cached.add(job.id);
    job.onDone(job.id, ok, cancelled);
  };
  s.ids = () => s.jobs.map((j) => j.id).join('');
  return s;
}

test('shelf: in-progress books, most recent first, capped', () => {
  assert.deepEqual(continueListening(books, progress).map((b) => b.id), ['b', 'e', 'a']);
  const many = Array.from({ length: 40 }, (_, i) => ({ id: `x${i}` }));
  const all = Object.fromEntries(many.map((b, i) => [b.id, { position: 99, updatedAt: i }]));
  assert.equal(continueListening(many, all).length, SHELF_LIMIT);
});

test('works through the shelf one at a time', () => {
  const s = setup({ cached: ['e'] });
  s.prefetcher.tick(); s.prefetcher.tick();
  assert.equal(s.ids(), 'b');
  s.finish(true); assert.equal(s.ids(), 'ba');
  s.finish(true); s.prefetcher.tick(); assert.equal(s.ids(), 'ba');
});

test('does nothing unless idle, and stops when no longer idle', () => {
  const s = setup({ idle: false });
  s.prefetcher.tick(); assert.equal(s.ids(), '');
  s.idle = true; s.prefetcher.tick(); assert.equal(s.ids(), 'b');
  s.idle = false; s.finish(true); assert.equal(s.ids(), 'b');
});

test('a failed book is skipped, a cancelled one is tried again', () => {
  const s = setup();
  s.prefetcher.tick(); s.finish(false, true);
  s.prefetcher.tick(); assert.equal(s.ids(), 'bb');
  s.finish(false); s.prefetcher.tick(); assert.equal(s.ids(), 'bbe');
});
