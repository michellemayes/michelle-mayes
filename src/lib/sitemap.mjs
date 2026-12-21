import fs from 'node:fs';
import path from 'node:path';

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---/;

function readDate(frontmatter, key) {
  const match = frontmatter.match(new RegExp(`^${key}:\\s*['"]?([^'"\\n]+)['"]?\\s*$`, 'm'));
  if (!match) return undefined;
  const date = new Date(match[1]);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export function blogLastModified(blogDir) {
  const dates = new Map();
  for (const file of fs.readdirSync(blogDir)) {
    if (!/\.mdx?$/.test(file)) continue;
    const frontmatter = fs.readFileSync(path.join(blogDir, file), 'utf8').match(FRONTMATTER)?.[1] ?? '';
    const date = readDate(frontmatter, 'updatedDate') ?? readDate(frontmatter, 'pubDate');
    if (date) dates.set(`/blog/${file.replace(/\.mdx?$/, '')}`, date);
  }
  return dates;
}

export function createSerializer(blogDir) {
  const lastModified = blogLastModified(blogDir);
  const newest = [...lastModified.values()].sort((a, b) => b - a)[0];

  return (item) => {
    const url = new URL(item.url);
    if (url.pathname !== '/') url.pathname = url.pathname.replace(/\/+$/, '');

    const lastmod = url.pathname === '/blog' ? newest : lastModified.get(url.pathname);
    return { ...item, url: url.href, ...(lastmod && { lastmod: lastmod.toISOString() }) };
  };
}
