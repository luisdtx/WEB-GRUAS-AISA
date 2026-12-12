import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Artículos del blog: un archivo .md por artículo en src/content/blog/.
 * Se escriben desde el panel (/admin) o a mano. El nombre del archivo es la dirección del artículo:
 * src/content/blog/mi-articulo.md  →  /blog/mi-articulo
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      /** Resumen para Google y para las tarjetas del blog (entre 70 y 160 caracteres) */
      descripcion: z.string(),
      fecha: z.coerce.date(),
      /** Fecha de la última revisión importante (opcional) */
      actualizado: z.coerce.date().optional(),
      categoria: z.string().default('Noticias'),
      /** Foto principal. Si no se pone, se usa una foto de la flota. */
      imagen: image().optional(),
      imagenAlt: z.string().optional(),
      /** true = no se publica (solo se ve al trabajar en local) */
      borrador: z.boolean().default(false),
    }),
});

export const collections = { blog };
