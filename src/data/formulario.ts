// Opciones del formulario de presupuesto (página /contacto).
// Las usa también el archivo que envía el email (enviar-presupuesto.php), así las listas son siempre iguales.
// Para añadir o quitar una opción, cámbiala aquí y vuelve a publicar la web.

/** Opción que abre un campo para escribir qué hay que llevar. */
export const OTRA = 'Otra';

export const tiposMaquina = [
  'Excavadora',
  'Miniexcavadora',
  'Cargadora',
  'Manipulador telescópico',
  'Plataforma elevadora',
  'Plataforma articulada o de brazo',
  'Dúmper',
  'Rodillo o compactador',
  'Carretilla elevadora',
  'Tractor',
  'Apero o maquinaria agrícola',
  'Mercancía o bobinas (tráiler)',
  OTRA,
];

export const pesos = ['Menos de 3 t', 'De 3 a 6 t', 'De 6 a 9 t', 'De 9 a 12 t', 'Más de 12 t', 'No lo sé'];

/** Dirección del archivo que recibe el formulario en Hostinger. */
export const URL_ENVIO = '/enviar-presupuesto.php';
/** Página de "solicitud enviada". */
export const URL_GRACIAS = '/presupuesto-enviado';
