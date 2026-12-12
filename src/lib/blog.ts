import { getCollection, type CollectionEntry } from 'astro:content';
import { buscarImagen } from './imagenes';

export type Articulo = CollectionEntry<'blog'>;

/** Categorías del blog (las mismas que se eligen en el panel). */
export const CATEGORIAS = ['Trabajos realizados', 'Consejos', 'Noticias', 'Historia'] as const;

/** Foto que se usa si un artículo no tiene foto principal. */
const FOTO_POR_DEFECTO = 'flota/flota-camiones-gruas-aisa';

/** Artículos publicados, del más nuevo al más antiguo. Los borradores solo se ven en local. */
export async function articulosPublicados(): Promise<Articulo[]> {
  const todos = await getCollection('blog', ({ data }) => (import.meta.env.PROD ? !data.borrador : true));
  return todos.sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime());
}

export const urlArticulo = (a: Articulo) => `/blog/${a.id}`;

export function fotoArticulo(a: Articulo) {
  return a.data.imagen ?? buscarImagen(FOTO_POR_DEFECTO)!;
}

export function altFotoArticulo(a: Articulo) {
  return a.data.imagenAlt?.trim() || a.data.titulo;
}

const formatoFecha = new Intl.DateTimeFormat('es-ES', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** 12 de diciembre de 2026 */
export const fechaLarga = (d: Date) => formatoFecha.format(d);

/** 2026-12-12 (para la etiqueta <time>) */
export const fechaIso = (d: Date) => d.toISOString().slice(0, 10);

/** Minutos de lectura aproximados (unas 200 palabras por minuto). */
export function minutosLectura(texto = '') {
  const palabras = texto.replace(/[#>*_`[\]()!-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palabras / 200));
}

export function contarPalabras(texto = '') {
  return texto.replace(/[#>*_`[\]()!-]/g, ' ').split(/\s+/).filter(Boolean).length;
}
