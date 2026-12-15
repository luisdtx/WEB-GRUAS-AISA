# Datos pendientes

Casi todos estos datos se cambian en **un solo archivo**: `src/data/empresa.json`.
En la web aparecen resaltados en amarillo, por ejemplo [CIF], para que no se escape ninguno.

Para ver en cualquier momento lo que queda por rellenar, ejecuta en la terminal:

```bash
npm run pendientes
```

Última revisión: fase 6 (páginas legales y aviso de cookies).

## 1. Datos que faltan

| Marcador | Qué hay que poner | Dónde se cambia (`src/data/empresa.json`) |
|---|---|---|
| `[CIF]` | CIF o NIF. Sale en el aviso legal y la privacidad | `cif` |
| `[DOMICILIO SOCIAL]` | Domicilio fiscal que figura en el registro. Sale en el aviso legal y la privacidad (es la dirección para ejercer los derechos de protección de datos) | `domicilioSocial` |
| `[DATOS REGISTRO MERCANTIL]` | Si sois sociedad (S.L.): "Registro Mercantil de Zaragoza, tomo …, folio …, hoja …". Si sois autónomos, déjalo vacío (`""`) y esa línea desaparece del aviso legal | `registroMercantil` |
| `[DOMINIO]` | El dominio que has comprado en Hostinger (por ejemplo gruasaisa.es): dime cuál es | `web.dominio` y `web.url` (ahora pone `https://www.dominio-pendiente.es`) |
| `[MEDIDAS PLATAFORMA CAMIÓN CON PLUMA]` | Largo × ancho de la caja del camión con pluma | `flota` → `zgz-pluma` → `plataforma` |
| Redes sociales | Enlaces de Facebook, Instagram, LinkedIn, etc. Si se dejan vacíos, no aparecen | `redes` |
| Identificador de Umami (vacío) | El "Website ID" de tus estadísticas. Mientras esté vacío, no se cuentan visitas. Pasos en `GUIA.md` | `estadisticas.umamiId` |

## 2. Datos que he supuesto: confírmalos

- **Códigos postales:** 50100 para La Almunia de Doña Godina y 46529 para Canet d'en Berenguer.
- **Nombre en Google:** la web usa "Grúas AISA". Tiene que escribirse exactamente igual que en vuestra ficha de Google Business (con tilde o sin ella). Si allí pone "Gruas Aisa", lo cambio.
- **Clientes:** confirma cómo se escriben exactamente Kyorent, Alayan, Unamsa y Maxber. Para poner sus logotipos, consigue el logo de cada uno (mejor en PNG con fondo transparente o en SVG) y déjalo en `src/assets/images/clientes/` con el nombre indicado en `empresa.json` (por ejemplo `clientes/valquisa.png`). Aparecerá solo.
- **Distancias:** La Almunia "a unos 50 km de Zaragoza por la A-2"; Puerto de Sagunto "a unos 30 km de Valencia y a unos 45 km de Castellón".
- **Fotos de la flota:** he supuesto que el camión DAF blanco cargado con plataformas elevadoras es uno de los de 12 t de Zaragoza.
- **Valencia con apoyo de Zaragoza (nuevo en la fase 2):** en la página de Valencia digo que, si un transporte necesita pluma o el camión urbano de 2 ejes, "lo organizamos con la flota de Zaragoza". ¿Es así, o prefieres que no lo diga?
- **Zonas de cobertura (nuevo en la fase 2):** he puesto pueblos y comarcas de ejemplo en cada delegación (Utebo, Cuarte, Calatayud, Ejea, Huesca, Teruel…; Sagunto, Puçol, Paterna, Castellón, Vila-real…). Para Valencia incluyo también la provincia de Alicante. Dime si quitas o añades alguno. Se cambian en `src/pages/transporte-maquinaria-zaragoza.astro` y `src/pages/transporte-maquinaria-valencia.astro`, en el bloque `ZonaCobertura`.

- **Historia (nuevo en la fase 3):** en la línea del tiempo he puesto que el taller "empezó a vender coches con los años", que el salto al transporte fue "con nuestros propios camiones portamaquinaria" y que es "la misma familia y el mismo sitio". Si algo no es exacto (por ejemplo, si el taller cambió de local), dímelo. Si sabes en qué año empezasteis a vender coches, lo pongo en lugar de "Con los años".
- **Taller cerrado al público (nuevo en la fase 3):** la página dice claramente que no reparáis vehículos de particulares ni de otras empresas. Confírmame que es así.

- **Artículos del blog (nuevo en la fase 4):** revisa los tres artículos de ejemplo, sobre todo lo que dicen de vosotros:
  - *Cómo transportar una excavadora:* que movéis máquinas de hasta 12 t y que, si pesan más, "te diremos qué opciones tienes".
  - *Centro de Zaragoza:* que hacéis también la recogida de la máquina cuando termina la obra. (Lo del horario ya está corregido: empezáis a las 7:30 y solo el camión de 2 ejes entra al centro antes de las 9:00, con su permiso especial).
  - *Historia:* no lleva el nombre del fundador ni el año del paso al transporte. Cuando me los digas, los añado también aquí.
  - Las fechas de publicación (18 de noviembre, 2 y 10 de diciembre de 2026) son de ejemplo. Puedes cambiarlas desde el panel.

- **Página de contacto (nuevo en la fase 5):**
  - Junto al peso de la máquina pone "Nuestros camiones llevan hasta 12 t. Si no lo sabes, elige «No lo sé»".
  - Después de enviar el formulario dice "Te llamaremos o te escribiremos lo antes posible, de lunes a viernes de 7:00 a 18:00", y ofrece llamar si es urgente.

- **Páginas legales (nuevo en la fase 6):** el aviso legal, la política de privacidad y la de cookies son plantillas
  con tus datos. Conviene que tu gestoría o asesor les eche un vistazo antes de publicar la web. He supuesto:
  - Que los presupuestos que no se convierten en trabajo se guardan **como mucho un año**. Como te llegan a Gmail,
    acuérdate de borrar de vez en cuando los emails de presupuestos de hace más de un año.
  - Que usáis una **asesoría o gestoría** para facturar. Si no es así, se quita esa línea.
  - Que el alojamiento de Hostinger está en **Europa**. Lo comprobaremos al publicar (en el panel de Hostinger pone
    dónde está el servidor).
- **Aviso de cookies (nuevo en la fase 6):** solo pide permiso para los mapas de Google, porque es lo único que pone
  cookies. Las estadísticas (Umami) no usan cookies y no lo necesitan; aun así, en la política de cookies cualquiera
  puede pedir que no se cuente su visita.

## 3. Textos y fotos que puliremos al final

Cuando esté toda la web creada, repasaremos juntos los textos y las fotos. Apunto aquí lo que ya sabemos:

- **La A-23:** la has quitado de la tarjeta de Valencia de la portada. Sigue en la página de Valencia, en la línea del
  tiempo de Talleres Aisa y en el mapa de rutas. Dime si la quito también de ahí.

- **Contacto, "Nuestras delegaciones":** la frase "llámanos antes: muchas horas estamos en ruta" no te convencía. De
  momento la he cambiado por una neutra: "Un mismo teléfono, el mismo email y el mismo horario para las dos
  delegaciones".

## 4. Ya resuelto

- **Email:** luis.angel.aisa.ordonez@gmail.com, para las dos delegaciones. Es también donde llegan los presupuestos
  del formulario. Si más adelante creas un email de tu dominio en Hostinger (por ejemplo info@tudominio.es), se
  cambia en `src/data/empresa.json`.
- **Dirección de La Almunia:** Avenida de Zaragoza, 15, 50100 La Almunia de Doña Godina (Zaragoza). Escríbela igual
  en tu ficha de Google Business, para que Google vea los mismos datos en los dos sitios.
- **Dirección de Valencia:** Carrer del Montgó, 3, 46529 Canet d'en Berenguer (Valencia). Como pediste, en los textos,
  el mapa de rutas y la portada digo que la base está en Puerto de Sagunto, que es más conocido y tiene más industria.
  La dirección completa (en el pie de página, Contacto, el aviso legal y los datos para Google) sigue siendo la de Canet,
  porque tiene que coincidir letra por letra con la ficha de Google Business de Valencia. Escríbela allí exactamente así.
  El nombre que se enseña como base se cambia en `src/data/empresa.json`, en `zonaBase`.
- **Historia:** fundador José Luis Aisa (1970) y paso al transporte de maquinaria en 2017.
- **Razón social:** Talleres Aisa, S.L.
- **Plataforma del camión de 2 ejes:** 7,30 m de largo × 2,5 m de ancho.
- **Carga útil de los tráileres:** pongo 25 t, semirremolque de 3 ejes. Es lo que cabe con seguridad en un conjunto
  de 40 t (cabeza tractora de unas 8 t + semirremolque de unas 7 t). Desde julio de 2025 en España se permiten 44 t
  en conjuntos de 5 ejes, si la tarjeta ITV de la cabeza y del semirremolque lo admite (masa máxima técnica de 44 t).
  En ese caso la carga útil sube a unas 28–29 t. Mira las tarjetas ITV y dime si lo subo.
- **Alojamiento y dominio:** comprados en Hostinger para 4 años. La web se publicará ahí (fase de publicación).
- **GitHub:** la web está guardada en tu repositorio `luisdtx/web-gruas-aisa`. El panel del blog ya apunta ahí.
- **Portada (tus comentarios en la vista previa):** reescritas la frase de debajo del titular y las de las tarjetas de
  Zaragoza y Valencia (sin la A-23). El dato "Viajes a todo Aragón" ahora dice "Viajes a todo Aragón y Comunidad
  Valenciana". En "Maquinaria de construcción" he quitado las miniexcavadoras y la frase de alquiladores,
  concesionarios y constructoras, y he cambiado la foto de la pala cargadora por una retrocargadora. En "Carga y descarga con pluma" sale ahora una foto
  genérica de un camión con la pluma desplegada.
- **Tipos de máquina del formulario:** confirmados, con cargadora y plataforma articulada o de brazo añadidas. Si
  eligen "Otra", aparece una casilla para escribir qué hay que llevar. Se cambian en `src/data/formulario.ts`.

- **Teléfono:** el 609 905 047 (también WhatsApp) en toda la web, para las dos delegaciones.
- **Auxilio en carretera:** no se hace. No aparece en la web.
- **Horario:** lunes a viernes, de 7:00 a 18:00. Sábados y domingos, cerrado. Dijiste que empezáis a trabajar a las 7:30: ¿cambio el horario de toda la web a "de 7:30 a 18:00"?
- **Fotos de los camiones:** colocadas las que mandaste. He supuesto que el DAF blanco nuevo de plataforma verde es el camión de Valencia: si no es así, dímelo. Falta una foto del **camión de la pluma entero** (el Mercedes blanco); mientras tanto, su ficha enseña la pluma de cerca.
- **Cuenta de GitHub:** ya la tienes. La usaremos en la fase 4 (panel del blog) y al publicar.
