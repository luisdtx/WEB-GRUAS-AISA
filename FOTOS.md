# Fotos de la web

Todas las fotos están en `src/assets/images/`, organizadas en una carpeta por sección.
**No hace falta convertirlas a WebP ni reducirlas.** Al construir la web, Astro las convierte solas
a WebP, en varios tamaños y con carga diferida.

> He guardado las fotos en `src/assets/images/` en lugar de `public/images/`. Las que están en `public/`
> se publican tal cual, sin optimizar. Las de `src/assets/` se optimizan solas.

## Cómo cambiar una foto

1. Haz la foto (mejor en **horizontal**, con buena luz y el camión limpio).
2. Ponle **exactamente el mismo nombre** que la foto que sustituye. La extensión puede ser `.jpg`, `.jpeg`, `.png` o `.webp`.
3. Déjala en la misma carpeta y borra la anterior.

Si una foto no existe, la web muestra un recuadro "Foto pendiente" con el nombre que debe tener.

Leyenda: ✅ foto real vuestra · 🔄 provisional de Pexels (licencia libre), hay que cambiarla · ⏳ falta

## Estado actual y fotos que hay que hacer

### Portada (`portada/`)
| Archivo | Estado | Qué foto hacer |
|---|---|---|
| `camion-3-ejes-plataformas-elevadoras-aragon` | ✅ | Ya vale. Si podéis, repetidla en más resolución (2.400 px de ancho o más): camión cargado visto de tres cuartos, con cielo despejado y a primera o última hora de la tarde. |

### Flota (`flota/`)
| Archivo | Estado | Qué foto hacer |
|---|---|---|
| `camion-3-ejes-pluma-3000-kg-zaragoza` | ✅ | Ya vale. Además, una con **la pluma desplegada levantando una carga**. |
| `pluma-3000-kg-detalle` | ✅ (recorte) | Sustituir por un primer plano de la pluma trabajando. |
| `camion-2-ejes-miniexcavadora-zaragoza` | ✅ | Ya vale. |
| `camion-2-ejes-plataforma-deslizante-ciudad` | ✅ | Ya vale. Además, el camión de 2 ejes **en una calle estrecha del centro de Zaragoza**. |
| `camion-3-ejes-plataforma-deslizante-12-t` | ✅ | Camión de 12 t con la **plataforma deslizada hasta el suelo** y una máquina subiendo. |
| `flota-camiones-gruas-aisa` | ✅ | Ya vale. Mejor aún: todos los camiones de Zaragoza juntos, en fila, delante de la nave. |
| `trailer-portabobinas-zaragoza` | ⏳ | Tráiler de caja abierta con bobinas cargadas, de lado. |

### Servicios (`servicios/`)
| Archivo | Estado | Qué foto hacer |
|---|---|---|
| `transporte-tractor-maquinaria-agricola` | 🔄 | Un **tractor cargado** en uno de vuestros camiones, mejor en el campo. |
| `miniexcavadora-obra-centro-ciudad` | 🔄 | Descarga de una máquina en una **calle del centro** (con edificios alrededor). |
| `trailer-transporte-mercancias` | 🔄 | Vuestro tráiler cargado de bobinas o material. |

### Zaragoza (`zaragoza/`)
| Archivo | Estado | Qué foto hacer |
|---|---|---|
| `camion-portamaquinaria-hoces-rio-mesa-jaraba` (+ versión `-horizontal`) | ✅ | Ya vale, es una foto muy buena. |
| `centro-zaragoza-plaza-del-pilar` | 🔄 | Un camión vuestro en Zaragoza capital, a ser posible con el Pilar o una calle reconocible detrás. Va en el apartado del camión urbano de la página de Zaragoza. |
| `nave-la-almunia-exterior` | ⏳ | Fachada de la nave de La Almunia con el rótulo. Sirve también para Google Business. |

### Valencia (`valencia/`)
| Archivo | Estado | Qué foto hacer |
|---|---|---|
| `comunidad-valenciana-costa` | 🔄 | El camión de Valencia en Puerto de Sagunto: en el puerto, el polígono o la carretera. Va en el apartado "Una delegación nueva". |
| `camion-3-ejes-plataforma-deslizante-valencia` | ⏳ | El camión de 12 t de Valencia, de lado y cargado. Es la foto que más falta: irá en la cabecera de la página de Valencia y en su ficha. Mientras tanto se ven la foto de la flota y la del DAF de Zaragoza. |
| `trailer-portabobinas-valencia` | ⏳ | El tráiler de Valencia, de lado y a ser posible con bobinas. Mientras tanto se ve la foto provisional del tráiler. |
| `delegacion-puerto-de-sagunto` | ⏳ | Exterior de la delegación. Sirve también para Google Business. También sale en la línea del tiempo (2026) de la página Talleres Aisa. |

### Historia: Talleres Aisa (`historia/`)
Estas fotos van en la página **Talleres Aisa** (`/talleres-aisa-historia`).

| Archivo | Estado | Qué foto hacer | Dónde sale |
|---|---|---|---|
| `rotulando-camion-gruas-aisa` | ✅ | Ya vale. | Cabecera de la página (y en la portada) |
| `cabecera-historia` | opcional | Si prefieres otra foto para la cabecera (por ejemplo una antigua del taller), guárdala con este nombre y sustituirá a la de rotulando. | Cabecera de la página |
| `talleres-aisa-1970` | ⏳ | **Foto antigua** del taller. Escanéala a 600 ppp o hazle una foto de frente, con buena luz y sin reflejos. | Línea del tiempo: 1970. Hasta que la tengas se ve el recuadro "Foto pendiente". |
| `venta-coches-talleres-aisa` | opcional | Cualquier foto antigua de la época de chapa, pintura y venta de coches. | Línea del tiempo: "Con los años". Si no está, ese punto sale sin foto. |
| `primer-camion-gruas-aisa` | opcional | El primer camión portamaquinaria que tuvisteis. | Línea del tiempo: "Nace Grúas AISA". Si no está, sale sin foto. |
| `equipo-gruas-aisa` | ⏳ | Foto del equipo actual delante de los camiones. | Se usará más adelante (contacto o portada). |

**Álbum de fotos antiguas (`historia/album/`).** Deja en esa carpeta todas las fotos antiguas que quieras
(del taller, del fundador, de los primeros camiones…) y aparecerán solas en la página, en una galería.
Si el nombre empieza por el año, sale como pie de foto: `1978-taller-chapa-y-pintura.jpg` → "1978 · Taller chapa y pintura".
Mientras la carpeta esté vacía, la galería no se muestra. Dentro tienes un `LEEME.txt` con las instrucciones.

### Taller (`taller/`)
| Archivo | Estado | Qué foto hacer |
|---|---|---|
| `taller-mecanico-mantenimiento-flota` | 🔄 | Uno de vuestros camiones **dentro del taller** en mantenimiento. Sale en el apartado "El taller, hoy" de la página Talleres Aisa. |
| `herramientas-taller-la-almunia` | opcional | Detalle del taller: banco de trabajo, herramientas, foso. Sale debajo de la foto del taller, en la página Talleres Aisa. |

### Blog (`blog/`)
| Archivo | Estado | Qué foto hacer |
|---|---|---|
| `excavadora-transporte-seguro` | 🔄 | Una excavadora **bien sujeta** en la plataforma: cadenas, tensores y calzos a la vista. Es la foto principal del artículo "Cómo transportar una excavadora de forma segura". |

Los otros dos artículos ya usan fotos vuestras (el camión de 2 ejes con la miniexcavadora y la foto rotulando el
camión). El artículo del centro de Zaragoza lleva dentro la foto provisional `servicios/miniexcavadora-obra-centro-ciudad`:
cuando tengáis una **descarga real en una calle del centro**, se cambia desde el panel.

**Fotos para artículos nuevos:** se suben desde el panel del blog (mira `GUIA.md`) y se guardan solas en esta
carpeta. En JPG o PNG, horizontales y sin reducir: la web las optimiza.

### Clientes (`clientes/`)
Logotipos de Italpannelli, Valquisa, Kyorent, Alayan, Axor Rentals, Unamsa y Maxber. Mejor en PNG con fondo transparente o en SVG.

## Consejos para las fotos

- Haz las fotos **en horizontal** salvo que se pida otra cosa.
- Mejor por la mañana temprano o a última hora de la tarde. Evita el mediodía con el sol muy alto.
- Camión limpio, y si es posible con la máquina cargada: es lo que más convence al cliente.
- Si sale gente, pídele permiso. Las matrículas de vuestros camiones pueden salir sin problema.
- Envíalas en la máxima calidad del móvil (sin pasarlas por WhatsApp, que las comprime).

## Fotos provisionales (Pexels, licencia libre)

- Tractor en viñedo: https://www.pexels.com/photo/landscape-photography-of-a-tractor-in-an-agricultural-field-2988355/
- Tráiler en carretera: https://www.pexels.com/photo/truck-traveling-through-desert-in-saudi-arabia-30484147/
- Miniexcavadora en obra urbana: https://www.pexels.com/photo/compact-excavator-at-urban-construction-site-38245846/
- Excavadora en obra: https://www.pexels.com/photo/excavator-at-construction-site-20296265/
- Mecánico en taller de camiones: https://www.pexels.com/photo/mechanic-standing-and-looking-at-a-truck-in-the-garage-7564857/
- Plaza del Pilar, Zaragoza: https://www.pexels.com/photo/historic-public-square-in-zaragoza-spain-34271804/
- Costa de la Comunidad Valenciana: https://www.pexels.com/photo/cityscape-of-valencia-in-spain-17709372/
