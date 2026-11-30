import type { APIRoute } from 'astro';
import { getJournals } from '../lib/data';
import { urlset } from '../lib/sitemap';

export const GET: APIRoute = async ({ site }) => {
  const journals = await getJournals();
  const paths = ['/', '/landing', '/privacy', '/terms', ...journals.map(j => `/journal/${j.id}`)];
  return urlset(paths.map(p => new URL(p, site).href));
};
