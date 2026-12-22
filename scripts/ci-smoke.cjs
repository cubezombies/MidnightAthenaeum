'use strict';

/**
 * Packaged-build smoke test, run by CI after `electron-builder --dir`.
 * It must be run by the packaged exe as Node, so the native modules load
 * against the shipped Electron ABI and through the real app.asar:
 *
 *   set ELECTRON_RUN_AS_NODE=1
 *   "dist\win-unpacked\Midnight Athenaeum.exe" scripts\ci-smoke.cjs dist\win-unpacked
 *
 * It catches what `npm test` can't: a native module built for the wrong ABI
 * (e.g. after an Electron bump), a module missing from asarUnpack, or app
 * files left out of the package.
 */

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const appDir = path.resolve(process.argv[2] || 'dist/win-unpacked');
const asar = path.join(appDir, 'resources', 'app.asar');
const fromApp = (p) => require(path.join(asar, p));

let failed = 0;
async function check(name, fn) {
  try {
    const detail = await fn();
    console.log(`ok   ${name}${detail ? ` (${detail})` : ''}`);
  } catch (err) {
    failed++;
    console.error(`FAIL ${name}: ${err && err.stack ? err.stack : err}`);
  }
}

(async () => {
  if (!process.versions.electron) {
    console.error('Run this with the packaged exe and ELECTRON_RUN_AS_NODE=1, not plain node.');
    process.exit(2);
  }
  console.log(`electron ${process.versions.electron}, node ${process.versions.node}, modules ${process.versions.modules}`);

  await check('app.asar has package.json and main entry', () => {
    const pkg = fromApp('package.json');
    require.resolve(path.join(asar, pkg.main));
    return `${pkg.name} ${pkg.version}`;
  });

  await check('@vscode/sqlite3 loads and round-trips', () => new Promise((resolve, reject) => {
    const sqlite3 = fromApp('node_modules/@vscode/sqlite3');
    const db = new sqlite3.Database(':memory:');
    db.serialize(() => {
      db.run('create table t (v text)');
      db.run('insert into t values (?)', ['ok']);
      db.get('select v, sqlite_version() as sv from t', (err, row) => {
        db.close();
        if (err) return reject(err);
        if (!row || row.v !== 'ok') return reject(new Error(`unexpected row ${JSON.stringify(row)}`));
        resolve(`sqlite ${row.sv}`);
      });
    });
  }));

  await check('ffmpeg resolves to the unpacked binary and runs', () => {
    const { ffmpegPath } = fromApp('src/main/ffmpeg-path.js');
    if (!ffmpegPath) throw new Error('ffmpegPath is null');
    if (!ffmpegPath.includes('app.asar.unpacked')) throw new Error(`not unpacked: ${ffmpegPath}`);
    const out = execFileSync(ffmpegPath, ['-version'], { encoding: 'utf8' });
    return out.split('\n')[0].trim();
  });

  await check('@kutalia/whisper-node-addon loads', () => {
    const w = fromApp('node_modules/@kutalia/whisper-node-addon');
    if (typeof w.transcribe !== 'function') throw new Error('transcribe export missing');
  });

  await check('packaged parse-core reads tags + duration (music-metadata ESM)', async () => {
    const { ffmpegPath } = fromApp('src/main/ffmpeg-path.js');
    const mp3 = path.join(os.tmpdir(), `ma-ci-smoke-${process.pid}.mp3`);
    execFileSync(ffmpegPath, ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=2',
      '-metadata', 'title=CI Smoke', '-metadata', 'artist=Midnight Athenaeum', mp3]);
    try {
      const { readTags } = fromApp('src/main/parse-core.js');
      const { common, format } = await readTags(mp3, false);
      if (common.title !== 'CI Smoke') throw new Error(`title ${JSON.stringify(common.title)}`);
      if (!(format.duration > 1.5 && format.duration < 2.5)) throw new Error(`duration ${format.duration}`);
      return `${format.duration.toFixed(2)} s`;
    } finally {
      fs.rmSync(mp3, { force: true });
    }
  });

  if (failed) {
    console.error(`${failed} smoke check(s) failed`);
    process.exit(1);
  }
  console.log('all smoke checks passed');
})();
