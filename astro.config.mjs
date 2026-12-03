// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const base = process.env.PAGES_BASE || '/';
// Astro does not add the base path to redirect destinations.
const home = `${base.replace(/\/$/, '')}/`;

export default defineConfig({
  site: process.env.PAGES_SITE || 'https://www.bridgeaide.org',
  base,
  integrations: [sitemap()],
  build: { format: 'file' },
  trailingSlash: 'never',
  devToolbar: { enabled: false },
  // The About content moved to the homepage mission section.
  redirects: {
    '/about': `${home}#about`,
  },
});
