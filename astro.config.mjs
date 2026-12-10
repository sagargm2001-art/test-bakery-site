// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL in Cloudflare Pages env (production domain); falls back for previews.
const site = process.env.SITE_URL || 'https://test-bakery-site.pages.dev';

export default defineConfig({
  site,
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  // Multilingual sites (multilingual-in modifier): uncomment and adjust.
  // i18n: { locales: ['mr', 'en'], defaultLocale: 'mr', routing: { prefixDefaultLocale: false } },
});
