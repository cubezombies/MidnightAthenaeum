'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { createLibraryWatcher } = require('../src/main/library-watch');

const ROOT = path.resolve('/lib');
const at = (...p) => path.join(ROOT, ...p);

function setup({ result = true, unreadable = [] } = {}) {
  const s = {
    now: 0, busy: false, result, batches: [], rescans: 0, watchers: new Map(), closed: [], unreadable: new Set(unreadable),
  };
  s.watcher = createLibraryWatcher({
    onChanges: async (events) => { s.batches.push(events.map((e) => e.path).sort()); return s.result; },
    onRescan: () => { s.rescans += 1; },
    isBusy: () => s.busy,
    now: () => s.now,
    readable: async (f) => !s.unreadable.has(f),
    watch: (folder, onEvent, onError) => {
      s.watchers.set(folder, { onEvent, onError });
      return { close: () => s.closed.push(folder) };
    },
  });
  s.emit = (rel, type = 'rename', folder = ROOT) => s.watchers.get(folder).onEvent(type, rel);
  s.tickAt = async (seconds) => { s.now = seconds * 1000; await s.watcher.tick(); };
  return s;
}

test('a change is reported once its folder has been quiet for 30 s', async () => {
  const s = setup();
  await s.watcher.sync([ROOT]);
  s.emit(path.join('Book', '1.mp3'));
  s.now = 20_000;
  s.emit(path.join('Book', '2.mp3'));
  await s.tickAt(45);
  assert.deepEqual(s.batches, []);
  await s.tickAt(50);
  assert.deepEqual(s.batches, [[at('Book', '1.mp3'), at('Book', '2.mp3')]]);
  await s.tickAt(90);
  assert.equal(s.batches.length, 1);
});

test('one busy folder does not hold up another', async () => {
  const s = setup();
  await s.watcher.sync([ROOT]);
  s.emit('Done');
  s.now = 29_000;
  s.emit(path.join('Downloading', 'x.m4b'), 'change');
  await s.tickAt(31);
  assert.deepEqual(s.batches, [[at('Done')]]);
});

test('waits while the app is busy, and tries again when told to', async () => {
  const s = setup({ result: false });
  await s.watcher.sync([ROOT]);
  s.emit('Book');
  s.busy = true;
  await s.tickAt(31);
  assert.equal(s.batches.length, 0);
  s.busy = false;
  await s.tickAt(32);
  assert.equal(s.batches.length, 1);
  s.result = true;
  await s.tickAt(40);
  assert.equal(s.batches.length, 1, 'waits a full quiet period before retrying');
  await s.tickAt(63);
  assert.equal(s.batches.length, 2);
  await s.tickAt(120);
  assert.equal(s.batches.length, 2);
});

test('gives up on a change that never becomes readable', async () => {
  const s = setup({ result: false });
  await s.watcher.sync([ROOT]);
  s.emit('Book');
  for (let i = 1; i <= 60; i += 1) await s.tickAt(i * 31);
  assert.equal(s.batches.length, 20);
});

test('a throwing handler counts as "try again"', async () => {
  const s = setup();
  let calls = 0;
  const w = createLibraryWatcher({
    onChanges: async () => { calls += 1; throw new Error('boom'); },
    onRescan() {}, isBusy: () => false, now: () => s.now, readable: async () => true,
    watch: (f, onEvent) => { s.fire = onEvent; return { close() {} }; },
  });
  await w.sync([ROOT]);
  s.fire('rename', 'Book');
  s.now = 31_000; await w.tick();
  s.now = 62_000; await w.tick();
  assert.equal(calls, 2);
});

test('when Windows loses track of changes, a normal scan runs once things are quiet', async () => {
  const s = setup();
  await s.watcher.sync([ROOT]);
  s.emit(null);
  await s.tickAt(10);
  assert.equal(s.rescans, 0);
  await s.tickAt(31);
  await s.tickAt(70);
  assert.equal(s.rescans, 1);
});

test('ignores folders the scanner skips', async () => {
  const s = setup();
  await s.watcher.sync([ROOT]);
  s.emit(path.join('.trash', 'a.mp3'));
  s.emit(path.join('Book', 'node_modules', 'a.mp3'));
  s.emit(path.join('$RECYCLE.BIN', 'S-1', 'a.mp3'));
  await s.tickAt(31);
  assert.deepEqual(s.batches, []);
});

test('a drive that disappears is watched again, and rescanned, when it returns', async () => {
  const s = setup();
  await s.watcher.sync([ROOT]);
  s.unreadable.add(ROOT);
  const first = s.watchers.get(ROOT);
  first.onError(new Error('EPERM'));
  assert.deepEqual(s.closed, [ROOT]);
  await s.tickAt(61);
  assert.equal(s.watchers.get(ROOT), first);
  s.unreadable.clear();
  await s.tickAt(125);
  assert.notEqual(s.watchers.get(ROOT), first);
  await s.tickAt(160);
  assert.equal(s.rescans, 1);
});

test('a folder missing at launch is picked up later', async () => {
  const s = setup({ unreadable: [ROOT] });
  await s.watcher.sync([ROOT]);
  assert.equal(s.watchers.size, 0);
  s.unreadable.clear();
  await s.tickAt(61);
  assert.equal(s.watchers.size, 1);
});

test('follows the folder list', async () => {
  const other = path.resolve('/other');
  const s = setup();
  await s.watcher.sync([ROOT]);
  s.emit('Book');
  await s.watcher.sync([other]);
  assert.deepEqual(s.closed, [ROOT]);
  await s.tickAt(31);
  assert.deepEqual(s.batches, [], 'changes under a removed folder are dropped');
  s.watcher.close();
  assert.deepEqual(s.closed, [ROOT, other]);
});
