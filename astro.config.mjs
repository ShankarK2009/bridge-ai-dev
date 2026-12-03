// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const base = process.env.PAGES_BASE || '/';
// Astro does not add the base path to redirect destinations.
const projects = `${base.replace(/\/$/, '')}/projects`;

export default defineConfig({
  site: process.env.PAGES_SITE || 'https://www.bridgeaide.org',
  base,
  integrations: [sitemap()],
  build: { format: 'file' },
  trailingSlash: 'never',
  devToolbar: { enabled: false },
  // The Events section was removed; send old links to Projects instead of a 404.
  redirects: {
    '/events': projects,
    '/event-details/bridge-ai-code4change-virtual-ai-workshop': projects,
    '/event-details/workshop-intro-to-numpy': projects,
    '/event-details/workshop-understanding-backpropogation': projects,
    '/event-details/workshop-bias-in-algorithms': projects,
    '/event-details/workshop-introduction-to-responsible-ai': projects,
  },
});
