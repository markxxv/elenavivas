// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Netlify provides URL at build time; set SITE_URL once a custom domain exists.
const site = process.env.SITE_URL || process.env.URL || 'https://elenavivas.netlify.app';

export default defineConfig({
  site,
  trailingSlash: 'always',
  i18n: { defaultLocale: 'es', locales: ['es', 'en'], routing: { prefixDefaultLocale: false } },
  integrations: [sitemap()],
});
