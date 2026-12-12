/**
 * Dirección "limpia" de la página actual, sin ".html" ni "index", tal como se enlaza y aparece en Google.
 * Al construir la web, Astro pasa la dirección con ".html" (por ejemplo /blog.html o /index.html).
 */
export function rutaLimpia(url: URL): string {
  return (
    url.pathname
      .replace(/\.html$/, '')
      .replace(/(^|\/)index$/, '$1')
      .replace(/\/$/, '') || '/'
  );
}
