// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import empresa from './src/data/empresa.json' with { type: 'json' };

/** Fotos de los artículos: varios tamaños y el ancho real de la columna de texto (44rem). */
function fotosArticulos() {
  return {
    name: 'fotos-articulos',
    element: {
      filter: ['img'],
      visit(node, ctx) {
        ctx.setProperty(node, 'layout', 'constrained');
        ctx.setProperty(node, 'sizes', '(min-width: 768px) 704px, calc(100vw - 2.5rem)');
      },
    },
  };
}

// La dirección de la web se toma de src/data/empresa.json (campo web.url).
export default defineConfig({
  site: empresa.web.url,
  trailingSlash: 'never',
  // El panel del blog se abre en /admin
  redirects: { '/admin': '/admin/index.html' },
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin') && !page.includes('/presupuesto-enviado') && !page.includes('/no-contar-mis-visitas'),
    }),
  ],
  image: {
    // Todas las fotos se convierten solas a WebP al construir la web.
    responsiveStyles: false,
  },
  markdown: {
    // Las fotos de dentro de los artículos del blog se generan en varios tamaños (móvil, tablet y ordenador)
    processor: satteri({ hastPlugins: [fotosArticulos()] }),
  },
  fonts: [
    {
      provider: fontProviders.npm({ remote: false }),
      name: 'Barlow Condensed',
      cssVariable: '--fuente-titulos',
      weights: [600, 700, 800],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Arial Narrow', 'sans-serif'],
    },
    {
      provider: fontProviders.npm({ remote: false }),
      name: 'Barlow',
      cssVariable: '--fuente-texto',
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
