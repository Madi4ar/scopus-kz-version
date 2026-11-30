import type { APIRoute } from 'astro';
import { getAuthorKeys } from '../lib/data';
import { AUTHORS_PER_SITEMAP, xml } from '../lib/sitemap';

export const GET: APIRoute = async ({ site }) => {
  const parts = Math.max(1, Math.ceil((await getAuthorKeys()).length / AUTHORS_PER_SITEMAP));
  const maps = ['/sitemap-pages.xml', ...Array.from({ length: parts }, (_, i) => `/sitemap-authors-${i + 1}.xml`)];
  return xml(
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      maps.map(m => `<sitemap><loc>${new URL(m, site)}</loc></sitemap>`).join('\n') +
      `\n</sitemapindex>`,
  );
};
