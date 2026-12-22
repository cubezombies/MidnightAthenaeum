'use strict';

/* global window, document -- used only inside code that runs in the page */

// End-to-end UI checks: serves the real, unmodified renderer over HTTP (so the
// CSP's 'self' allows media), stubs window.api (normally the preload bridge)
// with a Proxy that returns a synthetic library, and drives it with Playwright
// in headless Edge (installed on Windows, including GitHub's runners).
//
//   npm run e2e                       all scenes
//   node scripts/e2e/run.cjs shelf    named scenes (scripts/e2e/scenes/<name>.cjs)
//
// Env: E2E_CHANNEL (default msedge; "chromium" uses Playwright's own build),
// E2E_SHOTS (screenshot dir, default dist/e2e-shots). Exits 1 on any failed
// check, scene error or page error.

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const { makeState } = require('./fixture.cjs');

const ROOT = path.resolve(__dirname, '..', '..');
const RENDERER = path.join(ROOT, 'src', 'renderer');
const SCENES = path.join(__dirname, 'scenes');
const outDir = path.resolve(process.env.E2E_SHOTS || path.join(ROOT, 'dist', 'e2e-shots'));

const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
};

function serve(stateJson, mediaFiles) {
  return http.createServer((req, res) => {
    const u = new URL(req.url, 'http://x');
    if (u.pathname === '/state.json') {
      res.writeHead(200, { 'content-type': 'application/json' });
      return res.end(stateJson);
    }
    let file;
    if (u.pathname === '/media') {
      file = u.searchParams.get('p');
      if (!mediaFiles.has(file)) { res.writeHead(403); return res.end(); }
    } else {
      file = path.join(RENDERER, decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname));
      if (!file.startsWith(RENDERER)) { res.writeHead(403); return res.end(); }
    }
    fs.stat(file, (err, st) => {
      if (err || !st.isFile()) { res.writeHead(404); return res.end(); }
      const type = TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream';
      const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
      if (m) {
        const start = m[1] ? +m[1] : 0;
        const end = m[2] ? +m[2] : st.size - 1;
        res.writeHead(206, { 'content-type': type, 'accept-ranges': 'bytes', 'content-range': `bytes ${start}-${end}/${st.size}`, 'content-length': end - start + 1 });
        return fs.createReadStream(file, { start, end }).pipe(res);
      }
      res.writeHead(200, { 'content-type': type, 'accept-ranges': 'bytes', 'content-length': st.size });
      fs.createReadStream(file).pipe(res);
    });
  });
}

// Runs in the page before any app script: stands in for the preload bridge.
function stubApi() {
  const listeners = {};
  window.__emit = (name, ...a) => (listeners[name] || []).forEach((cb) => cb(...a));
  const special = {
    getState: () => fetch('/state.json').then((r) => r.json()),
    getAppVersion: async () => '0.0.0-e2e',
    getInitialOpenBook: async () => null,
    hasReorganizeUndo: async () => false,
    getPathForFile: () => '',
    reportJank: () => {},
    reportMediaError: () => {},
    getStats: async () => null,
    getTranscribeStatus: async () => ({ available: false, isTranscribing: false, hasTranscript: false, anyTranscribing: false }),
    findEbookPairing: async () => ({ status: 'unmatched' }),
  };
  window.api = new Proxy({}, {
    get(_t, k) {
      if (k in special) return special[k];
      if (typeof k === 'string' && /^on[A-Z]/.test(k)) return (cb) => { (listeners[k] ||= []).push(cb); return () => {}; };
      return async () => null;
    },
  });
}

(async () => {
  const wanted = process.argv.slice(2);
  const names = wanted.length ? wanted : fs.readdirSync(SCENES).filter((f) => f.endsWith('.cjs')).map((f) => f.slice(0, -4)).sort();
  fs.mkdirSync(outDir, { recursive: true });
  for (const f of fs.readdirSync(outDir)) if (f.endsWith('.png')) fs.rmSync(path.join(outDir, f));

  const mediaFiles = new Set();
  const mediaUrl = (p) => { mediaFiles.add(p); return `/media?p=${encodeURIComponent(p)}`; };
  const server = serve(JSON.stringify(makeState(mediaUrl)), mediaFiles);
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}/`;
  const channel = process.env.E2E_CHANNEL || 'msedge';
  const browser = await chromium.launch({ headless: true, ...(channel === 'chromium' ? {} : { channel }) });
  console.log(`browser ${channel} ${browser.version()}`);

  let failed = 0;
  let passed = 0;
  for (const name of names) {
    console.log(`\n# ${name}`);
    const errors = [];
    const ctx = {
      base,
      check(label, ok, info) {
        if (ok) passed++; else failed++;
        console.log(`${ok ? 'PASS' : 'FAIL'} ${label}${!ok && info !== undefined ? ` ${JSON.stringify(info)}` : ''}`);
      },
      async newPage(opts = {}) {
        const context = await browser.newContext({
          viewport: opts.viewport || { width: 1440, height: 900 }, colorScheme: opts.colorScheme || 'dark',
          reducedMotion: opts.reducedMotion || 'no-preference',
        });
        if (opts.localStorage) {
          await context.addInitScript((ls) => { for (const [k, v] of Object.entries(ls)) localStorage.setItem(k, v); }, opts.localStorage);
        }
        await context.addInitScript(stubApi);
        const page = await context.newPage();
        page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
        page.on('console', (m) => {
          // HTTP failures are reported below with their URL instead.
          if (m.type() === 'error' && !m.text().startsWith('Failed to load resource')) errors.push(`console: ${m.text().slice(0, 300)}`);
        });
        page.on('response', (r) => { if (r.status() >= 400) errors.push(`HTTP ${r.status()} ${r.url().replace(base, '/')}`); });
        await page.goto(base);
        await page.waitForFunction(() => document.querySelector('#libraryLoading')?.classList.contains('hidden') ?? true, null, { timeout: 30000 });
        await page.waitForTimeout(opts.settle ?? 1500);
        return page;
      },
      async shot(page, label, o = {}) {
        await page.screenshot({ path: path.join(outDir, `${label.startsWith(name) ? label : `${name}-${label}`}.png`), ...o });
      },
    };
    try {
      await require(path.join(SCENES, `${name}.cjs`))(ctx);
    } catch (err) {
      failed++;
      console.log(`FAIL scene threw: ${err && err.stack ? err.stack : err}`);
    }
    for (const e of [...new Set(errors)]) {
      failed++;
      console.log(`FAIL ${e}`);
    }
  }

  await browser.close();
  server.close();
  console.log(`\n${passed} passed, ${failed} failed (screenshots in ${outDir})`);
  process.exit(failed ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
