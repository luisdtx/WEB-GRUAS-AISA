// Genera /robots.txt al construir la web. Deja entrar a los buscadores en toda la web, salvo el panel del blog
// y la entrada de su inicio de sesión, e indica dónde está el mapa del sitio. La dirección sale de empresa.json.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const mapa = new URL('/sitemap-index.xml', site).href;
  const texto = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /oauth/

Sitemap: ${mapa}
`;
  return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
