// Lista todos los datos pendientes (marcadores entre corchetes, por ejemplo [EMAIL]).
// Uso: npm run pendientes
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const raiz = new URL('..', import.meta.url).pathname;
const carpeta = join(raiz, 'src');
const patron = /\[[A-ZÁÉÍÓÚÑÜ][A-ZÁÉÍÓÚÑÜ0-9 ,.\-–]*\]/g;
const encontrados = new Map();

function recorrer(dir) {
  for (const nombre of readdirSync(dir)) {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) recorrer(ruta);
    else if (/\.(json|astro|md|mdx|ts|yml)$/.test(nombre)) {
      readFileSync(ruta, 'utf8')
        .split('\n')
        .forEach((linea, i) => {
          if (/^\s*(\/\/|\*|\/\*)/.test(linea)) return; // los comentarios no cuentan
          for (const m of linea.match(patron) ?? []) {
            if (!encontrados.has(m)) encontrados.set(m, []);
            encontrados.get(m).push(`${relative(raiz, ruta)}:${i + 1}`);
          }
        });
    }
  }
}

recorrer(carpeta);
if (encontrados.size === 0) {
  console.log('No queda ningún dato pendiente.');
} else {
  console.log(`Quedan ${encontrados.size} datos pendientes:\n`);
  for (const [marcador, sitios] of [...encontrados].sort()) {
    console.log(`${marcador}\n   ${sitios.join('\n   ')}\n`);
  }
}
