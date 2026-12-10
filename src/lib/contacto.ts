import empresa from '../data/empresa.json';

export type ClaveDelegacion = keyof typeof empresa.delegaciones;

export const delegaciones = empresa.delegaciones;
export const listaDelegaciones = Object.values(empresa.delegaciones);

export const telefonoHref = `tel:${empresa.telefono.enlace}`;

export function whatsappHref(mensaje: string = empresa.whatsapp.mensaje): string {
  return `https://wa.me/${empresa.whatsapp.numero}?text=${encodeURIComponent(mensaje)}`;
}

export function direccionCompleta(clave: ClaveDelegacion): string {
  const d = empresa.delegaciones[clave];
  return `${d.direccion}, ${d.codigoPostal} ${d.localidad} (${d.provincia})`;
}

export function enlaceMapa(clave: ClaveDelegacion): string {
  const d = empresa.delegaciones[clave];
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(consultaMapa(clave))}`;
}

/** Texto que se busca en Google Maps: nombre + calle (si ya está rellenada) + localidad. */
export function consultaMapa(clave: ClaveDelegacion): string {
  const d = empresa.delegaciones[clave];
  const calle = esMarcador(d.direccion) ? '' : `${d.direccion}, `;
  return `${empresa.nombre}, ${calle}${d.codigoPostal} ${d.localidad}, ${d.provincia}`;
}

/** Los datos pendientes se escriben entre corchetes, por ejemplo [EMAIL]. */
export function esMarcador(valor: unknown): boolean {
  return typeof valor === 'string' && /\[[^\]]+\]/.test(valor);
}

function escaparHtml(texto: string): string {
  return texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Devuelve HTML con los marcadores [ASÍ] resaltados para que se vean en la web. */
export function resaltarMarcadores(texto: string): string {
  return escaparHtml(texto).replace(/\[[^\]]+\]/g, (m) => `<mark class="marcador">${m}</mark>`);
}

export const anosDeHistoria = new Date().getFullYear() - empresa.historia.anoFundacion;

export const totalVehiculos = empresa.flota.reduce((n, v) => n + v.unidades, 0);
export const totalCamiones = empresa.flota
  .filter((v) => v.tipo === 'rigido')
  .reduce((n, v) => n + v.unidades, 0);
export const totalTrailers = empresa.flota
  .filter((v) => v.tipo === 'trailer')
  .reduce((n, v) => n + v.unidades, 0);
