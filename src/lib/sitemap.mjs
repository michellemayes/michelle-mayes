const escape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function pagePaths(files) {
  return files
    .map((file) => file.replace(/^\.\//, '').replace(/\.astro$/, ''))
    .filter((name) => !name.includes('[') && !/^(404|500)$/.test(name) && !name.split('/').some((part) => part.startsWith('_')))
    .map((name) => (name === 'index' ? '/' : `/${name.replace(/\/index$/, '')}`));
}

export function buildSitemap(site, entries) {
  const urls = [...entries]
    .sort((a, b) => a.path.localeCompare(b.path))
    .map(({ path, lastmod }) => {
      const loc = `<loc>${escape(new URL(path, site).href)}</loc>`;
      return `<url>${loc}${lastmod ? `<lastmod>${lastmod.toISOString()}</lastmod>` : ''}</url>`;
    });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}
