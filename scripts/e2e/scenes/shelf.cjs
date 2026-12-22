'use strict';

// Continue-listening shelf: hidden scrollbar, prev/next buttons and fades,
// wheel scrolling, focus ring, reduced motion.
// Callbacks passed to page.evaluate run in the renderer, against its globals.

module.exports = async ({ check, newPage, shot }) => {
  const st = (p) => p.evaluate(() => {
    const r = document.getElementById('continueRow'); const nav = document.getElementById('continueNav');
    const prev = document.getElementById('continuePrev'); const next = document.getElementById('continueNext');
    return { sb: getComputedStyle(r).scrollbarWidth, nav: nav ? !nav.classList.contains('hidden') : false,
      prev: prev ? prev.getAttribute('aria-disabled') === 'true' : null, next: next ? next.getAttribute('aria-disabled') === 'true' : null,
      fs: r.classList.contains('fade-start'), fe: r.classList.contains('fade-end'), sl: r.scrollLeft, sw: r.scrollWidth, cw: r.clientWidth };
  });
  const wheel = (p) => p.evaluate(() => { const r = document.getElementById('continueRow'); const before = r.scrollLeft;
    const notPrevented = r.dispatchEvent(new WheelEvent('wheel', { deltaY: 120, bubbles: true, cancelable: true })); return { notPrevented, grew: r.scrollLeft > before }; });

  for (const theme of ['dark', 'light']) {
    const p = await newPage({ viewport: { width: 800, height: 700 }, localStorage: { theme }, colorScheme: theme, settle: 3000 });
    if (theme === 'light') { await shot(p, 'shelf-light-800', { clip: { x: 0, y: 60, width: 800, height: 400 } }); await p.close(); continue; }
    let s = await st(p);
    check('scrollbar hidden', s.sb === 'none', s);
    check('nav visible', s.nav);
    check('prev disabled at start', s.prev === true);
    check('next enabled', s.next === false);
    check('fade-end only', s.fe && !s.fs);
    await shot(p, 'shelf-dark-800', { clip: { x: 0, y: 60, width: 800, height: 400 } });
    await p.click('#continueNext').catch(() => {}); await p.waitForTimeout(600); s = await st(p);
    check('scrolled', s.sl > 0, s); check('prev enabled', s.prev === false); check('fade-start present', s.fs);
    await p.evaluate(() => { const r = document.getElementById('continueRow'); r.scrollLeft = r.scrollWidth; }); await p.waitForTimeout(200); s = await st(p);
    check('next disabled at end', s.next === true, s); check('fade-end absent at end', !s.fe);
    let w = await wheel(p); check('wheel at end passes through', w.notPrevented === true, w);
    await p.evaluate(() => { document.getElementById('continueRow').scrollLeft = 0; }); await p.waitForTimeout(200);
    w = await wheel(p); check('wheel at start scrolls shelf', w.notPrevented === false && w.grew, w);
    await p.waitForTimeout(600); s = await st(p); check('prev enabled after wheel', s.prev === false, s);
    await p.focus('#continuePrev').catch(() => {}); await p.keyboard.press('Tab');
    const ring = await p.evaluate(() => { const b = document.activeElement; return b.id + '|' + b.matches(':focus-visible') + '|' + getComputedStyle(b).outlineStyle; });
    check('next has visible focus ring', ring === 'continueNext|true|solid', ring);
    // Review fixes: small wheel steps move the row; Ctrl+wheel is left for zoom; focus survives reaching the end.
    const small = await p.evaluate(async () => { const r = document.getElementById('continueRow'); r.scrollLeft = 0; await new Promise((f) => setTimeout(f, 100));
      for (let i = 0; i < 10; i++) { r.dispatchEvent(new WheelEvent('wheel', { deltaY: 4, bubbles: true, cancelable: true })); await new Promise((f) => setTimeout(f, 30)); }
      await new Promise((f) => setTimeout(f, 300)); return r.scrollLeft; });
    check('small wheel steps move the shelf', small >= 30, small);
    const ctrl = await p.evaluate(() => { const ev = new WheelEvent('wheel', { deltaY: 40, ctrlKey: true, bubbles: true, cancelable: true }); document.getElementById('continueRow').dispatchEvent(ev); return !ev.defaultPrevented; });
    check('ctrl+wheel not swallowed', ctrl === true);
    for (let i = 0; i < 12; i++) { await p.keyboard.press('Enter'); await p.waitForTimeout(120); }
    await p.waitForTimeout(500);
    const endFocus = await p.evaluate(() => document.activeElement.id + '|' + document.getElementById('continueNext').getAttribute('aria-disabled'));
    check('focus stays on next at the end', endFocus === 'continueNext|true', endFocus);
    await p.evaluate(() => { document.getElementById('continueRow').scrollLeft = 0; }); await p.waitForTimeout(300);
    await p.focus('#continuePrev').catch(() => {}); await p.keyboard.press('Tab');
    await shot(p, 'shelf-dark-800-focus', { clip: { x: 0, y: 60, width: 800, height: 120 } });
    await p.evaluate(() => { const keep = state.books.filter((b) => bookStatus(b.id) === 'progress').slice(0, 3); state.books = keep; renderContinueShelf(); });
    await p.waitForTimeout(100); s = await st(p);
    check('re-render with 3 books hides nav', !s.nav, s);
    await p.close();
  }
  let p = await newPage({ viewport: { width: 1440, height: 700 }, localStorage: { theme: 'dark' }, settle: 3000 });
  let s = await st(p); check('nav hidden when it fits', !s.nav, s); await p.close();
  p = await newPage({ viewport: { width: 800, height: 700 }, localStorage: { theme: 'dark' }, settle: 3000, reducedMotion: 'reduce' });
  await p.click('#continueNext', { timeout: 2000 }).catch(() => {});
  await p.waitForTimeout(50); s = await st(p); check('reduced motion jumps', s.sl > 0, s); await p.close();
};
