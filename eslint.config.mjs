// ESLint flat config: recommended rules, Node globals for the main process,
// scripts and tests, browser globals for the renderer. Run with `npm run lint`
// (CI runs it on every pull request).
import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['dist/**', 'node_modules/**', 'build/**'] },
  js.configs.recommended,
  {
    files: ['src/main/**/*.js', 'scripts/**/*.{js,cjs}', 'test/**/*.js', '*.{js,cjs}'],
    languageOptions: { sourceType: 'commonjs', ecmaVersion: 2024, globals: { ...globals.node } },
  },
  {
    files: ['**/*.mjs'],
    languageOptions: { sourceType: 'module', ecmaVersion: 2024, globals: { ...globals.node } },
  },
  {
    files: ['src/renderer/**/*.js'],
    languageOptions: { sourceType: 'script', ecmaVersion: 2024, globals: { ...globals.browser } },
  },
  {
    // Callbacks passed to page.evaluate run in the renderer, against its globals.
    files: ['scripts/e2e/scenes/**/*.cjs'],
    languageOptions: { globals: { ...globals.browser } },
    rules: { 'no-undef': 'off' },
  },
  {
    linterOptions: { reportUnusedDisableDirectives: 'error' },
    rules: { 'no-empty': ['error', { allowEmptyCatch: true }] },
  },
];
