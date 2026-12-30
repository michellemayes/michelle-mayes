import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSitemap, pagePaths } from '../src/lib/sitemap.mjs';

test('maps page files to routes, skipping dynamic, error and private pages', () => {
  const files = ['./index.astro', './about.astro', './blog/index.astro', './blog/[...slug].astro', './404.astro', './_draft.astro'];
  assert.deepEqual(pagePaths(files), ['/', '/about', '/blog']);
});

test('builds a urlset on the site host with sorted URLs and lastmod where known', () => {
  const xml = buildSitemap('https://www.example.com', [
    { path: '/blog/post', lastmod: new Date('2026-03-05T00:00:00Z') },
    { path: '/' },
  ]);
  assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>\n<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/);
  assert.ok(xml.indexOf('<loc>https://www.example.com/</loc></url>') < xml.indexOf('/blog/post'));
  assert.match(xml, /<url><loc>https:\/\/www.example.com\/blog\/post<\/loc><lastmod>2026-03-05T00:00:00.000Z<\/lastmod><\/url>/);
});

test('escapes XML special characters in URLs', () => {
  assert.match(buildSitemap('https://www.example.com', [{ path: '/a?b=1&c=2' }]), /b=1&amp;c=2/);
});
