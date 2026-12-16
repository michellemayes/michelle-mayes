import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createSerializer } from '../src/lib/sitemap.mjs';

function blogDir(posts) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sitemap-'));
  for (const [file, frontmatter] of Object.entries(posts)) {
    fs.writeFileSync(path.join(dir, file), `---\n${frontmatter}\n---\n\nBody`);
  }
  return dir;
}

const serialize = createSerializer(
  blogDir({
    'old.md': "title: 'Old'\npubDate: 'Oct 01 2020'",
    'edited.mdx': "title: 'Edited'\npubDate: 'Jan 01 2025'\nupdatedDate: 'Mar 05 2026'",
  }),
);

test('strips trailing slashes to match canonical URLs, keeping the root', () => {
  assert.equal(serialize({ url: 'https://example.com/' }).url, 'https://example.com/');
  assert.equal(serialize({ url: 'https://example.com/about/' }).url, 'https://example.com/about');
});

test('uses updatedDate over pubDate for a post lastmod', () => {
  assert.equal(serialize({ url: 'https://example.com/blog/old/' }).lastmod, new Date('Oct 01 2020').toISOString());
  assert.equal(serialize({ url: 'https://example.com/blog/edited/' }).lastmod, new Date('Mar 05 2026').toISOString());
});

test('dates the blog index by its newest post and leaves other pages undated', () => {
  assert.equal(serialize({ url: 'https://example.com/blog/' }).lastmod, new Date('Mar 05 2026').toISOString());
  assert.equal('lastmod' in serialize({ url: 'https://example.com/resume/' }), false);
});
