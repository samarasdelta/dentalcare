// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Served from GitHub Pages at https://samarasdelta.github.io/dentalcare/.
// When the clinic moves to its own domain: set `site` to that domain and `base` to '/'.
export default defineConfig({
  site: 'https://samarasdelta.github.io',
  base: '/dentalcare',
  trailingSlash: 'always',
  // Inline all CSS into each page: no render-blocking stylesheet requests.
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'el', locales: { el: 'el-GR', en: 'en' } },
    }),
  ],
});
