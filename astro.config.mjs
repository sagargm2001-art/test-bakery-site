// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL in Cloudflare Pages env (production domain); falls back for previews.
const site = process.env.SITE_URL || 'https://test-bakery-site.pages.dev';

// BASE_PATH is set by the GitHub Pages preview workflow (e.g. /<repo>/hero-a/); '/' elsewhere.
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  // Multilingual sites (multilingual-in modifier): uncomment and adjust.
  // i18n: { locales: ['mr', 'en'], defaultLocale: 'mr', routing: { prefixDefaultLocale: false } },
});
