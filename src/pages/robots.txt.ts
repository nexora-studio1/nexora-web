import type { APIRoute } from 'astro';

// Le dice a los buscadores que pueden recorrer toda la web y dónde está el mapa.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain' },
  });
