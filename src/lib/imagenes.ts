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

/** Busca una foto por su ruta sin extensión, por ejemplo "flota/camion-2-ejes-miniexcavadora-zaragoza". */
export function buscarImagen(ruta: string | string[]): ImageMetadata | undefined {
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
