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
