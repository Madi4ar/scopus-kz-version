// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

// Один код для двух площадок: на Vercel (переменная VERCEL есть при сборке) — serverless-адаптер,
// на VPS — standalone Node-сервер (deploy/ecosystem.config.cjs).
const onVercel = Boolean(process.env.VERCEL);

// Домен для canonical и sitemap: явный SITE_URL, иначе production-домен Vercel.
const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  'https://dereksci.kz';

export default defineConfig({
  site,
  output: 'server',
  // Холодный sitemap авторов без миграции sitemap_author_keys собирается до минуты.
  adapter: onVercel ? vercel({ maxDuration: 60 }) : node({ mode: 'standalone' }),
  // Разметка перенесена из статических HTML — сжимаем без потерь, а не по JSX-правилам Astro 7,
  // иначе пропадают пробелы между инлайн-элементами.
  compressHTML: true,
  trailingSlash: 'never',
  redirects: {
    '/index.html': '/',
    '/web/index.html': '/',
    '/landing.html': '/landing',
    '/privacy.html': '/privacy',
    '/terms.html': '/terms',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
