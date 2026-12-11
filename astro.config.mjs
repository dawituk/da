// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static build for Cloudflare Pages (no adapter needed).
// build.format 'file' + trailingSlash 'never' keeps the existing URLs exactly:
// /wordpress-developer, /wordpress-support-services (no trailing slash).
export default defineConfig({
  site: 'https://dawit.co.uk',
  trailingSlash: 'never',
  build: {
    format: 'file',
    // Inline the (small) stylesheet so there is no render-blocking CSS request.
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/thank-you'),
      serialize: (item) => ({ ...item, lastmod: new Date().toISOString() }),
    }),
  ],
  devToolbar: { enabled: false },
});
