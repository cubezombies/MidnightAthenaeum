'use strict';

// Chapter progress: chapters before the saved position are marked listened,
// the count reads "(N of M listened)", search and Mark-as-finished keep it right.
// Callbacks passed to page.evaluate run in the renderer, against its globals.

// Chapter progress: chapters before the saved position are marked listened.
module.exports = async ({ check, newPage, shot }) => {
  const st = (p) => p.evaluate(() => {
    const rows = [...document.querySelectorAll('#chapterList .chapter')];
    const done = rows.filter((r) => r.classList.contains('done'));
    const firstDone = done[0];
    const firstOpen = rows.find((r) => !r.classList.contains('done'));
    const vis = (r) => r && getComputedStyle(r.querySelector('.chapter-done')).display !== 'none';
    return {
      rows: rows.length, done: done.length, count: document.getElementById('chapterCount').textContent,
      contiguous: done.every((r) => Number(r.dataset.index) < done.length),
      tickShown: vis(firstDone), tickHiddenOnOpen: firstOpen ? !vis(firstOpen) : true,
      srText: firstDone ? firstDone.querySelector('.visually-hidden')?.textContent : null,
      dimmed: firstDone && firstOpen ? getComputedStyle(firstDone.querySelector('.chapter-title')).color !== getComputedStyle(firstOpen.querySelector('.chapter-title')).color : null,
    };
  });

  for (const theme of ['dark', 'light']) {
    const p = await newPage({ viewport: { width: 1100, height: 800 }, localStorage: { theme }, colorScheme: theme, settle: 3000 });
    // An in-progress book with plenty of chapters, opened without playing it.
    const pick = await p.evaluate(() => {
      const b = state.books.filter((x) => bookStatus(x.id) === 'progress' && x.chapters.length >= 8 && x.id !== state.playing?.id)
        .sort((a, c) => c.chapters.length - a.chapters.length)[0];
      if (!b) return null;
      const pos = state.progress[b.id].position;
      openBook(b.id);
      return { id: b.id, title: b.title, n: b.chapters.length, pos, expect: chapterAt(b, pos) };
    });
    if (!pick) { check('found an in-progress book with chapters', false); await p.close(); continue; }
    await p.waitForTimeout(400);
    let s = await st(p);
    if (theme === 'dark') {
      check('listened = chapters before saved position', s.done === pick.expect, { s, pick });
      check('listened rows are a prefix', s.contiguous, s);
      check('count shows listened', pick.expect > 0 ? s.count === `(${pick.expect} of ${pick.n} listened)` : s.count === `(${pick.n})`, s);
      check('tick shown on listened, hidden on unlistened', s.tickShown && s.tickHiddenOnOpen, s);
      check('screen-reader text', s.srText === 'Listened', s);
      check('listened titles dimmed', s.dimmed === true, s);

      // Filtering keeps the marks and shows the match count instead.
      await p.fill('#chapterSearch', '1'); await p.waitForTimeout(200);
      const f = await p.evaluate(() => ({ count: document.getElementById('chapterCount').textContent,
        ok: [...document.querySelectorAll('#chapterList .chapter')].every((r) => r.classList.contains('done') === (Number(r.dataset.index) < chaptersListened(state.current))) }));
      check('search keeps marks, shows match count', f.ok && /^\(\d+ of \d+\)$/.test(f.count), f);
      await p.fill('#chapterSearch', ''); await p.waitForTimeout(200);

      // Mark finished -> every chapter listened; mark not finished -> back.
      await p.evaluate(() => { const b = state.current; state.progress[b.id] = { ...state.progress[b.id], finishedOverride: true }; updateFinishedButton(b); });
      s = await st(p); check('finished marks all', s.done === pick.n && s.count === `(${pick.n} of ${pick.n} listened)`, s);
      await p.evaluate(() => { const b = state.current; state.progress[b.id] = { ...state.progress[b.id], finishedOverride: false }; updateFinishedButton(b); });
      s = await st(p); check('unfinished restores', s.done === pick.expect, s);

      // A book with no progress at all -> nothing listened.
      const none = await p.evaluate(() => { const b = state.books.find((x) => x.chapters.length >= 3 && !state.progress[x.id] && x.id !== state.playing?.id); return b ? chaptersListened(b) : null; });
      check('no progress -> none listened', none === 0, { none });
      // The loaded book follows the live player position, not saved progress.
      const live = await p.evaluate(() => { const b = state.playing; if (!b?.chapters?.length) return null; openBook(b.id);
        return { done: document.querySelectorAll('#chapterList .chapter.done').length, expect: Math.max(0, chapterAt(b, globalTime())), t: globalTime() }; });
      check('loaded book uses live position', live === null || live.done === live.expect, live);
      await p.evaluate((id) => openBook(id), pick.id); await p.waitForTimeout(200);
      await p.evaluate((pos) => { const b = state.current; state.progress[b.id] = { position: pos, updatedAt: Date.now() }; updateFinishedButton(b); }, pick.pos);
    }
    await p.evaluate(() => { const done = document.querySelector('#chapterList .chapter.done:last-of-type, #chapterList .chapter.done'); const all = document.querySelectorAll('#chapterList .chapter.done'); (all[all.length - 1] || done)?.scrollIntoView({ block: 'center' }); });
    await p.waitForTimeout(200);
    await shot(p, `chapters-${theme}`);
    await p.close();
  }
};
