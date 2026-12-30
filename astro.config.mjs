import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL, IS_LIVE } from './site-url.mjs';

if (!IS_LIVE) {
  console.warn('\n[site] Not a production build. Building a PREVIEW: every page is noindex and robots.txt blocks crawlers.\n');
}

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
