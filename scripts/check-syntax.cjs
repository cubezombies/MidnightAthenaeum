'use strict';

// `node --check` every tracked .js/.cjs/.mjs file under src/, scripts/ and
// test/. Catches syntax errors in files no test loads (renderer, workers).
const { execFileSync } = require('node:child_process');

const files = execFileSync('git', ['ls-files', '--', 'src', 'scripts', 'test'], { encoding: 'utf8' })
  .split('\n')
  .filter((f) => /\.(c|m)?js$/.test(f));

let failed = 0;
for (const f of files) {
  try {
    execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' });
  } catch (err) {
    failed++;
    console.error(`FAIL ${f}\n${err.stderr}`);
  }
}
console.log(`checked ${files.length} files, ${failed} failed`);
process.exit(failed ? 1 : 0);
