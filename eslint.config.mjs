import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactPlugin from 'eslint-plugin-react';

export default tseslint.config(
  {
    ignores: ['dist/**', 'node_modules/**', 'storybook-static/**'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: {
      react: reactPlugin,
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      // ── Security: Ban XSS & Code-Execution Sinks ──
      'react/no-danger': 'error',
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
      'no-script-url': 'error',
      'no-restricted-globals': [
        'error',
        { name: 'fetch', message: 'UI library components must not make network calls.' },
        { name: 'XMLHttpRequest', message: 'UI library components must not make network calls.' },
      ],
      'no-restricted-imports': [
        'error',
        { paths: [{ name: 'axios', message: 'UI library components must not import HTTP clients.' }] },
      ],
      'no-restricted-properties': [
        'error',
        { property: 'innerHTML', message: 'Use React JSX instead of innerHTML.' },
        { property: 'outerHTML', message: 'Use React JSX instead of outerHTML.' },
        { object: 'document', property: 'write', message: 'document.write is forbidden.' },
        { object: 'navigator', property: 'sendBeacon', message: 'UI library components must not send beacons.' },
        { object: 'process', property: 'env', message: 'UI library must not read process.env.' },
      ],

      // ── Code Quality ──
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  }
);
