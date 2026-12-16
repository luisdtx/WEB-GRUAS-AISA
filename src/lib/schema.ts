import empresa from '../data/empresa.json';
import { esMarcador, type ClaveDelegacion } from './contacto';

/** Quita los datos pendientes ([ASÍ]) para no enviar marcadores a Google. */
const real = (v: string) => (esMarcador(v) ? undefined : v);

export function idOrganizacion(site: URL) {
  return new URL('/#organizacion', site).href;
}

/** Datos estructurados LocalBusiness de una delegación (dirección, teléfono, horario, zona de servicio). */
export function negocioLocal(clave: ClaveDelegacion, site: URL, imagen?: string) {
  const d = empresa.delegaciones[clave];
  const url = new URL(d.url, site).href;
  const redes = Object.values(empresa.redes).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${url}#negocio`,
    name: d.nombre,
    description: d.descripcionCorta,
    url,
    telephone: d.telefonoEnlace,
    email: real(d.email),
    image: imagen,
    address: {
      '@type': 'PostalAddress',
      streetAddress: real(d.direccion),
      postalCode: d.codigoPostal,
      addressLocality: d.localidad,
      addressRegion: d.provincia,
      addressCountry: 'ES',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: empresa.horario.dias,
        opens: empresa.horario.abre,
        closes: empresa.horario.cierra,
      },
    ],
    areaServed: d.areaServicioSchema.map((name) => ({ '@type': 'AdministrativeArea', name })),
    parentOrganization: { '@id': idOrganizacion(site) },
    sameAs: redes.length ? redes : undefined,
  };
}

/** Datos estructurados de la empresa (Organization): nombre, logotipo, fundación y delegaciones. */
export function organizacion(site: URL, logo?: string) {
  const redes = Object.values(empresa.redes).filter(Boolean);
  const fundador = real(empresa.historia.fundador);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': idOrganizacion(site),
    name: empresa.nombre,
    alternateName: empresa.historia.nombreOriginal,
    legalName: real(empresa.razonSocial),
    url: new URL('/', site).href,
    logo,
    telephone: empresa.telefono.enlace,
    email: real(empresa.email),
    foundingDate: String(empresa.historia.anoFundacion),
    founder: fundador ? { '@type': 'Person', name: fundador } : undefined,
    foundingLocation: {
      '@type': 'Place',
      name: `${empresa.delegaciones.zaragoza.localidad} (${empresa.delegaciones.zaragoza.provincia})`,
    },
    subOrganization: Object.values(empresa.delegaciones).map((d) => ({
      '@id': `${new URL(d.url, site).href}#negocio`,
    })),
    sameAs: redes.length ? redes : undefined,
  };
}

/**
 * Datos estructurados del sitio web (WebSite): con ellos Google muestra "Grúas AISA" como nombre del sitio
 * encima del resultado, en vez de "gruasaisa.es".
 */
export function sitioWeb(site: URL) {
  const url = new URL('/', site).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${url}#sitio`,
    name: empresa.nombre,
    alternateName: ['Gruas Aisa', empresa.web.dominio],
    url,
    inLanguage: 'es-ES',
    publisher: { '@id': idOrganizacion(site) },
  };
}

/**
 * Datos estructurados de la portada (WebPage). primaryImageOfPage le indica a Google qué imagen prefiere
 * como miniatura del resultado (aquí, el logotipo).
 */
export function paginaInicio(site: URL, p: { titulo: string; descripcion: string; imagen: string }) {
  const url = new URL('/', site).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#pagina`,
    url,
    name: p.titulo,
    description: p.descripcion,
    inLanguage: 'es-ES',
    isPartOf: { '@id': `${url}#sitio` },
    about: { '@id': idOrganizacion(site) },
    primaryImageOfPage: { '@type': 'ImageObject', url: p.imagen, width: 1200, height: 1200 },
  };
}

/** Datos estructurados de un artículo del blog (BlogPosting). */
export function articuloBlog(
  a: {
    url: string;
    titulo: string;
    descripcion: string;
    imagen?: string;
    publicado: Date;
    actualizado?: Date;
    categoria: string;
    palabras: number;
    logo?: string;
  },
  site: URL,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${a.url}#articulo`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': a.url },
    headline: a.titulo,
    description: a.descripcion,
    image: a.imagen ? [a.imagen] : undefined,
    datePublished: a.publicado.toISOString(),
    dateModified: (a.actualizado ?? a.publicado).toISOString(),
    author: { '@type': 'Organization', name: empresa.nombre, url: new URL('/', site).href },
    publisher: {
      '@type': 'Organization',
      '@id': idOrganizacion(site),
      name: empresa.nombre,
      logo: a.logo ? { '@type': 'ImageObject', url: a.logo } : undefined,
    },
    articleSection: a.categoria,
    wordCount: a.palabras,
    inLanguage: 'es-ES',
  };
}

/** Datos estructurados de la página del blog (Blog) con la lista de artículos. */
export function blog(
  articulos: { url: string; titulo: string; publicado: Date }[],
  site: URL,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${new URL('/blog', site).href}#blog`,
    name: `Blog de ${empresa.nombre}`,
    url: new URL('/blog', site).href,
    inLanguage: 'es-ES',
    publisher: { '@type': 'Organization', '@id': idOrganizacion(site), name: empresa.nombre },
    blogPost: articulos.map((a) => ({
      '@type': 'BlogPosting',
      headline: a.titulo,
      url: a.url,
      datePublished: a.publicado.toISOString(),
    })),
  };
}

/** Datos estructurados de la página de contacto (ContactPage) con los puntos de contacto de la empresa. */
export function paginaContacto(site: URL) {
  const url = new URL('/contacto', site).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${url}#pagina`,
    url,
    name: `Contacto y presupuesto | ${empresa.nombre}`,
    inLanguage: 'es-ES',
    about: { '@id': idOrganizacion(site) },
    mainEntity: {
      '@type': 'Organization',
      '@id': idOrganizacion(site),
      name: empresa.nombre,
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          telephone: empresa.telefono.enlace,
          email: real(empresa.email),
          availableLanguage: ['es'],
          areaServed: ['ES'],
          hoursAvailable: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: empresa.horario.dias,
            opens: empresa.horario.abre,
            closes: empresa.horario.cierra,
          },
        },
      ],
      subOrganization: Object.values(empresa.delegaciones).map((d) => ({
        '@id': `${new URL(d.url, site).href}#negocio`,
      })),
    },
  };
}
