import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('../src/pages/resume.astro', import.meta.url), 'utf8');

test('the resume page carries no em dash, so the page and its PDF print the same text', () => {
  const lines = source.split('\n').filter((line) => line.includes('\u2014'));
  assert.deepEqual(lines, []);
});
