// Genera formulario/config.php al construir la web: los datos que necesita enviar-presupuesto.php
// (email de destino, delegaciones y opciones del formulario), sacados de src/data/empresa.json y
// src/data/formulario.ts. Así nunca hay que tocar el archivo PHP para cambiar un dato.
import type { APIRoute } from 'astro';
import empresa from '../../data/empresa.json';
import { esMarcador, listaDelegaciones } from '../../lib/contacto';
import { OTRA, pesos, tiposMaquina, URL_GRACIAS } from '../../data/formulario';

const emailReal = (email: string) => (email && !esMarcador(email) ? email : '');

export const GET: APIRoute = () => {
  const config = {
    empresa: empresa.nombre,
    telefono: empresa.telefono.mostrar,
    emailEmpresa: emailReal(empresa.email),
    // Cada delegación puede tener su propio email; si no, se usa el de la empresa
    delegaciones: Object.fromEntries(listaDelegaciones.map((d) => [d.nombre, emailReal(d.email) || emailReal(empresa.email)])),
    tiposMaquina,
    pesos,
    otra: OTRA,
    paginaGracias: URL_GRACIAS,
    paginaContacto: '/contacto',
  };
  // Texto JSON dentro de una cadena PHP entre comillas simples
  const json = JSON.stringify(config).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  const php = `<?php
// Archivo generado automáticamente al construir la web (src/pages/formulario/config.php.ts).
// No lo cambies a mano: los datos salen de src/data/empresa.json y src/data/formulario.ts.
return json_decode('${json}', true);
`;
  return new Response(php, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
