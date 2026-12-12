import type { ImageMetadata } from 'astro';

/**
 * Registro de todas las fotos de src/assets/images.
 * Para cambiar una foto, deja tu archivo con el MISMO nombre en la misma carpeta
 * (vale .jpg, .jpeg, .png o .webp). La web la convierte sola a WebP al construirse.
 */
const archivos = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

const EXTENSIONES = ['jpg', 'jpeg', 'png', 'webp', 'avif', 'JPG', 'JPEG', 'PNG', 'WEBP'];

/** Una foto: su ruta sin extensión, una lista de rutas (se usa la primera que exista) o una foto ya importada. */
export type FuenteImagen = string | string[] | ImageMetadata;

/** Busca una foto por su ruta sin extensión, por ejemplo "flota/camion-2-ejes-miniexcavadora-zaragoza". */
export function buscarImagen(ruta: FuenteImagen): ImageMetadata | undefined {
  if (typeof ruta === 'object' && !Array.isArray(ruta)) return ruta;
  if (Array.isArray(ruta)) {
    for (const r of ruta) {
      const encontrada = buscarImagen(r);
      if (encontrada) return encontrada;
    }
    return undefined;
  }
  for (const ext of EXTENSIONES) {
    const encontrada = archivos[`/src/assets/images/${ruta}.${ext}`];
    if (encontrada) return encontrada.default;
  }
  return undefined;
}

/**
 * Todas las fotos de una carpeta (sin subcarpetas), ordenadas por nombre.
 * Se usa en el álbum de fotos antiguas: basta con dejar las fotos en la carpeta.
 */
export function imagenesDeCarpeta(carpeta: string): { ruta: string; nombre: string; imagen: ImageMetadata }[] {
  const prefijo = `/src/assets/images/${carpeta}/`;
  return Object.entries(archivos)
    .filter(([ruta]) => ruta.startsWith(prefijo) && !ruta.slice(prefijo.length).includes('/'))
    .sort(([a], [b]) => a.localeCompare(b, 'es', { numeric: true }))
    .map(([ruta, m]) => {
      const nombre = ruta.slice(prefijo.length).replace(/\.[^.]+$/, '');
      return { ruta: `${carpeta}/${nombre}`, nombre, imagen: m.default };
    });
}
