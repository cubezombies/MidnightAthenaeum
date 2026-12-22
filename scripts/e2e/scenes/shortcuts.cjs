'use strict';

// Keyboard shortcuts keep working after clicking the seek and volume sliders,
// and stay off while typing in search or using the clip slider.
// Callbacks passed to page.evaluate run in the renderer, against its globals.

module.exports = async ({ check, newPage }) => {
  const p = await newPage({ viewport: { width: 1440, height: 900 }, localStorage: { theme: 'dark' }, settle: 2500 });
  await (await p.$('#continueSection .card')).click(); await p.waitForTimeout(1500);
  await p.evaluate(() => {
    el.audio.muted = true;
    window.__bm = 0; window.__play = 0;
    addBookmark = async () => { window.__bm++; };
    el.playBtn.addEventListener('click', () => { window.__play++; });
  });
  const c = () => p.evaluate(() => ({ bm: window.__bm, play: window.__play, t: globalTime(), skip: state.skipAmount, seek: Number(el.seek.value), active: document.activeElement?.id }));

  await p.click('#seek'); await p.waitForTimeout(300);
  let a = await c(); await p.keyboard.press('b'); await p.waitForTimeout(200); let b = await c();
  check('B after seek click', b.bm === a.bm + 1, { a, b });

  a = await c(); await p.keyboard.press(' '); await p.waitForTimeout(800); b = await c();
  check('Space after seek click', b.play === a.play + 1, { a, b });

  a = await c(); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(400); b = await c();
  check('Arrow on seek is native only', b.seek > a.seek && (b.t - a.t) < a.skip, { a, b });

  await p.click('#volume'); await p.waitForTimeout(200);
  a = await c(); await p.keyboard.press(' '); await p.waitForTimeout(800); b = await c();
  check('Space after volume click', b.play === a.play + 1 && b.active === 'volume', { a, b });

  await p.evaluate(() => { goBack?.(); }); await p.waitForTimeout(500);
  await p.focus('#search');
  a = await c(); await p.keyboard.type('b'); await p.waitForTimeout(200); b = await c();
  check('Typing in search is still ignored', b.bm === a.bm, { a, b });
  await p.fill('#search', '');

  await p.evaluate(() => openClipModal(state.current || state.playing, { id: 'x', position: 120, label: '', note: '' }));
  await p.waitForTimeout(800);
  await p.focus('#clipStartSlider');
  a = await c(); await p.keyboard.press(' '); await p.waitForTimeout(400); b = await c();
  check('Clip slider still swallows shortcuts', b.play === a.play && b.active === 'clipStartSlider', { a, b });
};
