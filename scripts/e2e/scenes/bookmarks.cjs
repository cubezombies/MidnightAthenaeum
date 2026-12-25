'use strict';

// The bookmarks Export button: only offered when there is something to export,
// sends the open book's id, and reports how it went.
// Callbacks passed to page.evaluate run in the renderer, against its globals.

module.exports = async ({ check, newPage, shot }) => {
  const p = await newPage({ viewport: { width: 1100, height: 800 }, localStorage: { theme: 'dark' }, settle: 2500 });
  const id = await p.evaluate(() => {
    window.__exports = [];
    window.__result = { ok: true, path: 'C:\\out\\notes.md' };
    const api = window.api;
    window.api = new Proxy(api, {
      get: (t, k) => (k === 'exportBookmarks' ? async (bookId) => { window.__exports.push(bookId); return window.__result; } : t[k]),
    });
    openBook(state.books[0].id);
    return state.books[0].id;
  });
  await p.waitForTimeout(300);
  const setBookmarks = (list) => p.evaluate((l) => { state.bookmarks = { [state.current.id]: l }; refreshBookmarksView(); }, list);
  const visible = () => p.isVisible('#bookmarkExportBtn');
  const toast = async () => { await p.waitForTimeout(200); return p.evaluate(() => el.toast.textContent); };

  check('no export without bookmarks', !(await visible()));
  await setBookmarks([{ id: 'a', position: 50, label: 'Last stop', note: '', auto: true }]);
  check('no export for only the automatic last stop', !(await visible()));
  await setBookmarks([{ id: 'b', position: 60, label: 'Chapter 1', note: 'A note', auto: false }]);
  check('export offered with a bookmark', await visible());
  if (shot) await shot(p, 'bookmarks-export');

  await p.click('#bookmarkExportBtn');
  let text = await toast();
  check('exports the open book and says where', text.includes('notes.md') && (await p.evaluate(() => window.__exports.join())) === id, text);
  await p.evaluate(() => { window.__result = { ok: false, error: 'Disk is full' }; });
  await p.click('#bookmarkExportBtn');
  text = await toast();
  check('a failed export shows the reason', text.includes('Disk is full'), text);
  check('button usable again afterwards', await p.isEnabled('#bookmarkExportBtn'));
  await p.close();
};
