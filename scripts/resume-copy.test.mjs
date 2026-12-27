import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('../src/pages/resume.astro', import.meta.url), 'utf8');

test('the resume page carries no em dash, so the page and its PDF print the same text', () => {
  const lines = source.split('\n').filter((line) => line.includes('\u2014'));
  assert.deepEqual(lines, []);
});

test('a job may group its bullets under labels: no group is empty, and flat bullets still render', () => {
  const groups = [...source.matchAll(/label: '([^']+)',\s+bullets: \[([^\]]*)\]/g)];
  assert.ok(groups.length > 0, 'the page has no labelled bullet group');
  for (const [, label, body] of groups) {
    assert.ok(body.trim().length > 0, `the group "${label}" has no bullets`);
  }
  assert.ok(source.includes("job.groups ?? [{ label: '', bullets: job.bullets ?? [] }]"));
  assert.ok(source.includes('{group.label && <p class="resume-group-label'));
});
