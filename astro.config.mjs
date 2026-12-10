// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import empresa from './src/data/empresa.json' with { type: 'json' };

// La dirección de la web se toma de src/data/empresa.json (campo web.url).
export default defineConfig({
  site: empresa.web.url,
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin') && !page.includes('/contacto/gracias'),
    }),
  ],
  image: {
    // Todas las fotos se convierten solas a WebP al construir la web.
    responsiveStyles: false,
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
