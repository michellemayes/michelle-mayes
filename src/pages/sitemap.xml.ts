import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { buildSitemap, pagePaths } from '../lib/sitemap.mjs';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection('blog')).map((post) => ({
    path: `/blog/${post.slug}`,
    lastmod: post.data.updatedDate ?? post.data.pubDate,
  }));
  const newestPost = posts.map((post) => post.lastmod).sort((a, b) => b.valueOf() - a.valueOf())[0];
  const pages = pagePaths(Object.keys(import.meta.glob('./**/*.astro'))).map((path) => ({
    path,
    lastmod: path === '/blog' ? newestPost : undefined,
  }));

  return new Response(buildSitemap(site!, [...pages, ...posts]), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
