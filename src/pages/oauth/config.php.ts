// Genera oauth/config.php al construir la web: la dirección de la web que usa oauth/github.php (el inicio de
// sesión del panel del blog). Sale de src/data/empresa.json (web.url), así nunca hay que tocar el PHP.
// Las claves de GitHub NO van aquí: están en config-github.php, fuera de public_html.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const origen = new URL(site!).origin;
  const php = `<?php
// Archivo generado automáticamente al construir la web (src/pages/oauth/config.php.ts). No lo cambies a mano.
return ['origen' => '${origen}', 'vuelta' => '${origen}/oauth/github.php'];
`;
  return new Response(php, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
