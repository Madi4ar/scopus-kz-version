import type { APIRoute } from 'astro';

// Внутренний поиск (/?q=…) закрыт от индексации тегом noindex в index.astro, а не здесь:
// запрет в robots.txt помешал бы роботу увидеть noindex и пройти по ссылкам на авторов.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site)}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
