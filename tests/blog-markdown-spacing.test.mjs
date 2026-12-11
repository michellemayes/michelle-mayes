import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(repoRoot, file), 'utf8');
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const requiredSelectors = ['.prose p', '.prose h2', '.prose h3', '.prose ul', '.prose ol', '.prose li', '.prose hr'];

test('prose stylesheet styles rendered markdown elements', () => {
  const stylesheet = read('src/styles/prose.css');
  for (const selector of requiredSelectors) {
    assert.match(stylesheet, new RegExp(`${escape(selector)}\\s*[,{]`), `missing ${selector}`);
  }
});

test('post page wraps markdown content in the prose class', () => {
  const post = read('src/pages/blog/[...slug].astro');
  assert.match(post, /class(?::list)?=[^>]*\bprose\b[^>]*>\s*<Content \/>/);
});

test('the prose stylesheet is loaded on every page', () => {
  assert.match(read('src/components/BaseHead.astro'), /import '\.\.\/styles\/prose\.css';/);
});
