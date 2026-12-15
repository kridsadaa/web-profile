// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { CONFIG } from './src/data/config.ts';

export default defineConfig({
  site: CONFIG.site.url,
  trailingSlash: 'never',
  vite: { plugins: [tailwindcss()] },
  integrations: [react(), mdx(), sitemap()],
});
