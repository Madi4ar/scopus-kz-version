// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.SITE_URL || 'https://dereksci.kz',
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  // Разметка перенесена из статических HTML — сжимаем без потерь, а не по JSX-правилам Astro 7,
  // иначе пропадают пробелы между инлайн-элементами.
  compressHTML: true,
  trailingSlash: 'never',
  redirects: {
    '/index.html': '/',
    '/landing.html': '/landing',
    '/privacy.html': '/privacy',
    '/terms.html': '/terms',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
