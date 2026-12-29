// @ts-check

import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';

import vercel from '@astrojs/vercel';
import { SITE_URL } from './src/consts.ts';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  integrations: [mdx()],
  redirects: {
    '/sitemap-index.xml': '/sitemap.xml',
    '/sitemap-0.xml': '/sitemap.xml',
  },
  adapter: vercel(),
  output: 'server', // Enables SSR for dynamic pages
});
