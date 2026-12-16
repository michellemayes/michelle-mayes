// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

import vercel from '@astrojs/vercel';
import { createSerializer } from './src/lib/sitemap.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://michellemayes.me',
  integrations: [
    mdx(),
    sitemap({
      serialize: createSerializer(fileURLToPath(new URL('./src/content/blog', import.meta.url))),
    }),
  ],
  redirects: {
    '/sitemap.xml': '/sitemap-index.xml',
  },
  adapter: vercel(),
  output: 'server', // Enables SSR for dynamic pages
});
