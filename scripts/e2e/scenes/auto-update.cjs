'use strict';

// What the window does when the app notices changes in the library folders:
// says so briefly, and keeps following a book whose id changed.
// Callbacks passed to page.evaluate run in the renderer, against its globals.

module.exports = async ({ check, newPage, shot }) => {
  const p = await newPage({ viewport: { width: 1100, height: 800 }, localStorage: { theme: 'dark' }, settle: 2500 });
  const toast = async (payload) => {
    await p.evaluate((x) => { hideToast(); window.__emit('onLibraryAutoUpdated', { added: 0, removed: 0, moved: [], ...x }); }, payload);
    return p.evaluate(() => (el.toast.classList.contains('hidden') ? '' : el.toastMsg.textContent));
  };
  let text = await toast({ added: 1 });
  check('says one book was added', text === '1 book added', text);
  if (shot) await shot(p, 'auto-update-toast');
  text = await toast({ removed: 2 });
  check('says two books were removed', text === '2 books removed', text);
  text = await toast({ added: 3, removed: 1 });
  check('says both at once', text === '3 books added, 1 removed', text);

  const ids = await p.evaluate(() => {
    const book = state.books[0];
    openBook(book.id);
    state.playing = book;
    const snapshot = { books: state.books.map((b) => (b.id === book.id ? { ...b, id: 'moved' } : b)), progress: state.progress, folders: state.folders };
    window.__emit('onLibraryAutoUpdated', { added: 0, removed: 0, moved: [[book.id, 'moved']] });
    window.__emit('onLibraryChanged', snapshot);
    return [state.current?.id, state.playing?.id, el.toast.classList.contains('hidden') || el.toastMsg.textContent];
  });
  check('an open book stays open when its folder is renamed', ids[0] === 'moved', ids);
  check('a playing book is followed too', ids[1] === 'moved', ids);
  await p.close();
};
