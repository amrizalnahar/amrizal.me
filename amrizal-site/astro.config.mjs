// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output for GitLab Pages:
// - static/  -> assets copied as-is (Astro "public" dir)
// - public/  -> build output (folder name required by GitLab Pages)
export default defineConfig({
  site: 'https://amrizal.site',
  output: 'static',
  publicDir: './static',
  outDir: './public',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  i18n: {
    defaultLocale: 'id',
    locales: ['id', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'id', locales: { id: 'id-ID', en: 'en-US' } },
    }),
  ],
});
