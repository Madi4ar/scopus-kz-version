import type { APIRoute } from 'astro';
import { getAuthorKeys } from '../lib/data';
import { keyToSlug } from '../lib/authorKey';
import { AUTHORS_PER_SITEMAP, urlset } from '../lib/sitemap';

export const GET: APIRoute = async ({ params, site }) => {
  const n = Number(params.n);
  const keys = (await getAuthorKeys()).slice((n - 1) * AUTHORS_PER_SITEMAP, n * AUTHORS_PER_SITEMAP);
  if (!Number.isInteger(n) || n < 1 || !keys.length) return new Response(null, { status: 404 });
  return urlset(keys.map(k => new URL(`/author/${keyToSlug(k)}`, site).href));
};
