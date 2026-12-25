'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { exportable, toMarkdown, toCsv } = require('../src/main/bookmark-export');

const book = {
  title: 'Dune *Deluxe*', author: 'Frank Herbert',
  chapters: [{ title: 'One', start: 0 }, { title: '=HYPERLINK("x")', start: 3600 }],
};
const bookmarks = [
  { id: '2', position: 3725.9, label: 'Fear, the "litany"', note: 'line 1\n\nline 2', createdAt: Date.UTC(2026, 0, 2) },
  { id: '1', position: 65, label: 'One', note: '', createdAt: Date.UTC(2026, 0, 1) },
  { id: '3', position: 5000, label: 'Last stop', note: '', auto: true, createdAt: 1 },
];

test('sorted by position, without the automatic last stop', () => {
  assert.deepEqual(exportable(bookmarks).map((b) => b.id), ['1', '2']);
  assert.deepEqual(exportable(undefined), []);
});

test('markdown', () => {
  assert.equal(toMarkdown(book, bookmarks), [
    '# Dune \\*Deluxe\\*', '', 'by Frank Herbert', '',
    '## 1:05 - One', '',
    '## 1:02:05 - Fear, the "litany"', '', '*=HYPERLINK("x")*', '',
    '> line 1', '>', '> line 2', '',
  ].join('\n'));
});

test('csv: quoting, formula guard, UTF-8 mark', () => {
  assert.equal(toCsv(book, bookmarks), '\uFEFF' + [
    'Position,Seconds,Chapter,Label,Note,Created',
    '1:05,65,One,One,,2026-01-01T00:00:00.000Z',
    '1:02:05,3725,"\'=HYPERLINK(""x"")","Fear, the ""litany""","line 1\n\nline 2",2026-01-02T00:00:00.000Z',
    '',
  ].join('\r\n'));
});

test('a book with no chapters and a bookmark with no date still export', () => {
  const bare = { title: 'X', chapters: [] };
  assert.match(toMarkdown(bare, [{ position: 5 }]), /^# X\n\n## 0:05\n$/);
  assert.match(toCsv(bare, [{ position: 5 }]), /\r\n0:05,5,,,,\r\n$/);
});
