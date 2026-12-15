/**
 * Elección del visitante en el aviso de cookies. Se guarda en su navegador (localStorage), no en el servidor.
 * La única cookie que necesita permiso es la de los mapas de Google; las estadísticas (Umami) no usan cookies.
 */
import { diasConsentimientoCookies } from '../data/legal';

export const CLAVE_CONSENTIMIENTO = 'gruas-aisa-cookies';
/** Se lanza en window cada vez que el visitante acepta, rechaza o cambia su elección. */
export const EVENTO_CONSENTIMIENTO = 'gruas-aisa:cookies';
/** Cambia este número si añades otro tipo de cookie: así se vuelve a preguntar a todos. */
const VERSION = 1;

export interface Consentimiento {
  version: number;
  fecha: number;
  mapas: boolean;
}

export function leerConsentimiento(): Consentimiento | null {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_CONSENTIMIENTO) ?? 'null') as Consentimiento | null;
    if (!guardado || guardado.version !== VERSION) return null;
    if (Date.now() - guardado.fecha > diasConsentimientoCookies * 86_400_000) return null;
    return guardado;
  } catch {
    return null;
  }
}

export function guardarConsentimiento(mapas: boolean): Consentimiento {
  const eleccion: Consentimiento = { version: VERSION, fecha: Date.now(), mapas };
  try {
    localStorage.setItem(CLAVE_CONSENTIMIENTO, JSON.stringify(eleccion));
  } catch {
    // Navegador sin almacenamiento (modo privado estricto): la elección vale solo para esta página
  }
  window.dispatchEvent(new CustomEvent<Consentimiento>(EVENTO_CONSENTIMIENTO, { detail: eleccion }));
  return eleccion;
}
