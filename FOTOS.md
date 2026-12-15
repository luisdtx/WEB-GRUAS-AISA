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

**Ninguna foto se repite dentro de una misma página.** Cada hueco tiene su propio archivo. Si cambias una foto,
solo cambia en su sitio. Las únicas excepciones son:
- las fotos principales de los artículos del blog, que acompañan al artículo allí donde se enlaza;
- la foto del camión de Valencia, que sale en su ficha y en la línea del tiempo de Talleres Aisa (2026) hasta que tengas la de la delegación;
- la fachada del taller, que sale dos veces en Talleres Aisa (cabecera y 1970), con dos encuadres distintos, como pediste.

### Portada (`portada/`)
| Archivo | Estado | Qué foto hacer |
|---|---|---|
| `camion-3-ejes-plataformas-elevadoras-aragon` | ✅ | Ya vale. Si podéis, repetidla en más resolución (2.400 px de ancho o más): camión cargado visto de tres cuartos, con cielo despejado y a primera o última hora de la tarde. |

### Flota (`flota/`)
| Archivo | Estado | Dónde sale | Qué foto hacer |
|---|---|---|---|
| `camion-3-ejes-pluma-3000-kg-zaragoza` | ⏳ | Ficha del camión con pluma (Zaragoza) | El camión de la pluma (el Mercedes blanco) **entero, de lado**, mejor con la pluma desplegada levantando una carga. La foto de la puerta de la cabina que no te gustaba ya está quitada. |
| `pluma-3000-kg-detalle` | ✅ | Ficha del camión con pluma (Zaragoza), mientras falte la anterior | Deja de verse sola cuando subas la del camión entero. |
| `camion-2-ejes-carretilla-elevadora-zaragoza` | ✅ | Ficha del camión de 2 ejes (Zaragoza) | Ya vale. |
| `camion-2-ejes-miniexcavadora-zaragoza` | ✅ | Cabecera de la página del blog | Ya vale. |
| `camion-2-ejes-plataforma-deslizante-ciudad` | ✅ | Portada: apartado del camión urbano | Ya vale. |
| `camion-2-ejes-frontal-zaragoza` | ✅ | Zaragoza: apartado del camión urbano | Mejor aún: el camión de 2 ejes **en una calle estrecha del centro de Zaragoza**. |
| `camion-3-ejes-plataforma-deslizante-12-t` | ✅ | Ficha de los camiones de 12 t (Zaragoza) | Ya vale (el MAN verde con la minicargadora). |
| `flota-camiones-gruas-aisa` | ✅ | Portada: apartado de la flota | Mejor aún: todos los camiones de Zaragoza juntos, en fila, delante de la nave. |
| `cabina-man-gruas-aisa` | ✅ | Foto principal del artículo de historia | Ya vale. |
| `trailer-portabobinas-zaragoza` | ⏳ | Ficha del tráiler (Zaragoza) | Tráiler de caja abierta con bobinas cargadas, de lado. Mientras tanto sale `servicios/trailer-transporte-mercancias`. |

### Marca (`marca/`)
| Archivo | Estado | Dónde sale |
|---|---|---|
| `logo-gruas-aisa`, `logo-gruas-aisa-blanco` | ✅ | Cabecera, pie de página y datos para Google |
| `rotulo-gruas-aisa-camion` | ✅ | De reserva: solo sale en la cabecera de Talleres Aisa si falta `historia/cabecera-historia` |

### Servicios de la portada (`servicios/`)
| Archivo | Estado | Dónde sale | Qué foto hacer |
|---|---|---|---|
| `camion-cargando-manipulador-telescopico` | ✅ | Portada: "Maquinaria de construcción" | Ya vale (el MAN verde cargando un manipulador telescópico). |
| `transporte-tractor-maquinaria-agricola` | 🔄 | Portada: "Maquinaria agrícola" | Un **tractor cargado** en uno de vuestros camiones, mejor en el campo. |
| `miniexcavadora-obra-centro-ciudad` | 🔄 | Portada: "Entregas en el centro urbano" | Descarga de una máquina en una **calle del centro**, con edificios alrededor. |
| `camion-pluma-carga-descarga` | 🔄 | Portada: "Carga y descarga con pluma" | Vuestro camión con la **pluma desplegada** levantando una carga (palés, una caseta…), con el camión entero en la foto. |
| `camion-autovia-transporte-mercancias` | 🔄 | Portada: "Transporte de mercancías" | Vuestro tráiler en carretera. |
| `trailer-transporte-mercancias` | 🔄 | Zaragoza: ficha del tráiler, hasta que esté `flota/trailer-portabobinas-zaragoza` | Vuestro tráiler cargado de bobinas o material. |

### Zaragoza (`zaragoza/`)
| Archivo | Estado | Dónde sale | Qué foto hacer |
|---|---|---|---|
| `camion-portamaquinaria-hoces-rio-mesa-jaraba-horizontal` | ✅ | Cabecera de la página de Zaragoza | Ya vale, es una foto muy buena. |
| `camion-portamaquinaria-hoces-rio-mesa-jaraba` | ✅ | Talleres Aisa: línea del tiempo, "Hoy" | Ya vale. |
| `plataformas-elevadoras-camion-remolque-aragon` | ✅ | Zaragoza: servicio "Maquinaria de construcción" | Ya vale (el DAF azul con plataformas elevadoras). |
| `tractor-sembradora-campo-aragon` | 🔄 | Zaragoza: servicio "Maquinaria agrícola" | Un tractor o un apero en vuestro camión, en el campo. |
| `calle-estrecha-entregas-centro` | 🔄 | Zaragoza: servicio "Entregas en el centro" | El camión de 2 ejes en una calle del centro de Zaragoza. |
| `bobina-izada-con-grua` | 🔄 | Zaragoza: servicio "Carga y descarga con pluma" | La pluma levantando una carga. |
| `camion-carretera-mercancias` | 🔄 | Zaragoza: servicio "Transporte de mercancías" | El tráiler de Zaragoza en carretera. |
| `carretera-campos-aragon` | 🔄 | Zaragoza: servicio "Viajes a todo Aragón" | Un camión vuestro en una carretera de Aragón (Huesca, Teruel, el Moncayo…). |
| `calle-estrecha-casco-historico` | 🔄 | Zaragoza: apartado del camión urbano | Una calle estrecha del centro de Zaragoza donde hayáis entregado. |
| `centro-zaragoza-plaza-del-pilar` | 🔄 | Zaragoza: apartado del camión urbano | Un camión vuestro en Zaragoza capital, con el Pilar o una calle reconocible detrás. |
| `cupula-iglesia-casco-historico-zaragoza` | 🔄 | Portada: tarjeta de la delegación de Zaragoza | La nave de La Almunia o un camión con Zaragoza detrás. |
| `basilica-del-pilar-noche-zaragoza` | 🔄 | Talleres Aisa: tarjeta de la delegación de Zaragoza | Igual que la anterior, pero distinta (no repitas la misma foto). |
| `nave-la-almunia-exterior` | ⏳ | Se usará en Contacto | Fachada de la nave de La Almunia con el rótulo. Sirve también para Google Business. |

### Valencia (`valencia/`)
| Archivo | Estado | Dónde sale | Qué foto hacer |
|---|---|---|---|
| `camion-3-ejes-plataforma-deslizante-valencia` | ⏳ | Cabecera de Valencia | El camión de Valencia cargado, de lado o de tres cuartos, **en horizontal y a buena resolución** (2.400 px de ancho o más). Mientras tanto, la cabecera usa `excavadora-obra-comunidad-valenciana`. |
| `camion-daf-plataforma-deslizante-valencia` | ✅ | Ficha del camión de Valencia y Talleres Aisa: línea del tiempo (2026) | Ya vale. He supuesto que el DAF blanco nuevo de plataforma verde es el de Valencia. |
| `excavadora-obra-comunidad-valenciana` | 🔄 | Cabecera de Valencia (provisional) | Deja de verse sola cuando subas la foto del camión de Valencia. |
| `trailer-portabobinas-valencia` | ⏳ | Ficha del tráiler de Valencia | El tráiler de Valencia, de lado y a ser posible con bobinas. Mientras tanto se ve `trailer-carretera-valencia`. |
| `trailer-carretera-valencia` | 🔄 | Ficha del tráiler de Valencia (provisional) | Deja de verse sola cuando subas la del tráiler. |
| `camion-rodillos-plataforma-valencia` | ✅ | Valencia: servicio "Maquinaria de construcción" | Ya vale (el DAF blanco con dos rodillos). He difuminado el logotipo de la cisterna de otra empresa que salía al fondo. |
| `tractor-campo-valencia` | 🔄 | Valencia: servicio "Maquinaria agrícola" | Un tractor o un atomizador cargado, mejor entre naranjos. |
| `puerto-contenedores-mercancias` | 🔄 | Valencia: servicio "Mercancías y bobinas" | El tráiler en el puerto o el polígono de Sagunto. |
| `cosechadora-aerogeneradores-ruta-aragon` | 🔄 | Valencia: servicio "Rutas entre Valencia y Aragón" | Un camión vuestro en la A-23. |
| `calle-centro-valencia-miguelete` | 🔄 | Valencia: apartado "Una delegación nueva" | El camión de Valencia en Puerto de Sagunto o en Valencia, con algo que se reconozca. |
| `ciudad-artes-ciencias-valencia` | 🔄 | Portada: tarjeta de la delegación de Valencia | La delegación o el camión en Valencia. |
| `ayuntamiento-valencia-torre-reloj` | 🔄 | Talleres Aisa: tarjeta de la delegación de Valencia | Otra foto de Valencia distinta de la anterior. |
| `delegacion-puerto-de-sagunto` | ⏳ | Talleres Aisa: línea del tiempo (2026) | Exterior de la delegación de Puerto de Sagunto (la nave de Canet d'en Berenguer). Sirve también para Google Business. Mientras falte, sale el camión de Valencia. |

### Historia: Talleres Aisa (`historia/`)
Estas fotos van en la página **Talleres Aisa** (`/talleres-aisa-historia`).

| Archivo | Estado | Qué foto hacer | Dónde sale |
|---|---|---|---|
| `rotulando-camion-gruas-aisa` | ✅ | Ya vale. | Portada: apartado de la historia |
| `cabecera-historia` | ✅ | Ya vale: la fachada del taller con el rótulo. | Cabecera de la página |
| `talleres-aisa-1970` | ✅ | Ahora es la puerta del taller, foto actual. Si encuentras una **foto antigua** del taller, guárdala con este nombre y la sustituirá. Escanéala a 600 ppp o hazle una foto de frente, con buena luz y sin reflejos. | Línea del tiempo: 1970 |
| `venta-coches-talleres-aisa` | opcional | Cualquier foto antigua de la época de chapa, pintura y venta de coches. | Línea del tiempo: "Con los años". Si no está, ese punto sale sin foto. |
| `primer-camion-gruas-aisa` | opcional | El primer camión portamaquinaria que tuvisteis. | Línea del tiempo: "Nace Grúas AISA". Mientras falte, sale `camion-portamaquinaria-plataforma-vacia`. |
| `camion-portamaquinaria-plataforma-vacia` | ✅ | Ya vale (el DAF azul con la plataforma vacía). | Línea del tiempo: "Nace Grúas AISA" (2017) |
| `equipo-gruas-aisa` | ⏳ | Foto del equipo actual delante de los camiones. | Se usará más adelante (portada o contacto). |

**Álbum de fotos antiguas (`historia/album/`).** Deja en esa carpeta todas las fotos antiguas que quieras
(del taller, del fundador, de los primeros camiones…) y aparecerán solas en la página, en una galería.
Si el nombre empieza por el año, sale como pie de foto: `1978-taller-chapa-y-pintura.jpg` → "1978 · Taller chapa y pintura".
Mientras la carpeta esté vacía, la galería no se muestra. Dentro tienes un `LEEME.txt` con las instrucciones.

### Taller (`taller/`)
| Archivo | Estado | Qué foto hacer |
|---|---|---|
| `taller-mecanico-mantenimiento-flota` | 🔄 | Uno de vuestros camiones **dentro del taller** en mantenimiento. Sale en el apartado "El taller, hoy" de la página Talleres Aisa. |
| `herramientas-taller-la-almunia` | 🔄 | Detalle de vuestro taller: banco de trabajo, herramientas, foso. Sale debajo de la foto del taller, en la página Talleres Aisa. |

### Blog (`blog/`)
| Archivo | Estado | Dónde sale | Qué foto hacer |
|---|---|---|---|
| `excavadora-junto-camion-portamaquinaria` | ✅ | Foto principal: "Cómo transportar una excavadora" | Ya vale (la excavadora LiuGong junto a vuestro camión). |
| `maquina-subiendo-camion-rampas` | 🔄 | Dentro del mismo artículo | Una máquina subiendo a vuestra plataforma deslizante. |
| `obras-calle-maquinaria-ciudad` | 🔄 | Foto principal: "Transporte de maquinaria en el centro de Zaragoza" | Una descarga real en una calle del centro. |
| `calle-estrecha-casco-antiguo` | 🔄 | Dentro del mismo artículo | Una calle estrecha de Zaragoza donde hayáis entregado. |
| `camion-taller-herramientas` | 🔄 | Dentro del artículo de historia | Uno de vuestros camiones en el taller de La Almunia. |

Las fotos principales de los artículos de historia y de la excavadora ya son vuestras. Las fotos de los
artículos se pueden cambiar también desde el panel del blog.

**Fotos para artículos nuevos:** se suben desde el panel del blog (mira `GUIA.md`) y se guardan solas en esta
carpeta. En JPG o PNG, horizontales y sin reducir: la web las optimiza.

### Contacto (`contacto/`)
Esta foto va en la página **Contacto** (`/contacto`), junto al formulario.

| Archivo | Estado | Qué foto hacer |
|---|---|---|
| `persona-hablando-telefono-presupuesto` | 🔄 | Alguien de vuestro equipo hablando por teléfono, en la oficina o junto a un camión. Es la foto de "¿Lo hablamos por teléfono?". |

Si más adelante quieres una foto de la **nave de La Almunia por fuera** (`contacto/nave-la-almunia-exterior`), sirve
para que el cliente reconozca el sitio al llegar. Dímelo y la colocamos junto al mapa.

### Clientes (`clientes/`)
Logotipos de Italpannelli, Valquisa, Kyorent, Alayan, Axor Rentals, Unamsa y Maxber. Mejor en PNG con fondo transparente o en SVG.

## Consejos para las fotos

- Haz las fotos **en horizontal** salvo que se pida otra cosa.
- Mejor por la mañana temprano o a última hora de la tarde. Evita el mediodía con el sol muy alto.
- Camión limpio, y si es posible con la máquina cargada: es lo que más convence al cliente.
- Si sale gente, pídele permiso. Las matrículas de vuestros camiones pueden salir sin problema.
- Envíalas en la máxima calidad del móvil (sin pasarlas por WhatsApp, que las comprime).

## Fotos provisionales (Pexels, licencia libre)

La licencia de Pexels permite usarlas gratis en una web comercial sin citar al autor. Aun así, conviene
cambiarlas por fotos vuestras: es lo que más confianza da al cliente.

- Tractor en viñedo: https://www.pexels.com/photo/landscape-photography-of-a-tractor-in-an-agricultural-field-2988355/
- Tráiler en carretera: https://www.pexels.com/photo/truck-traveling-through-desert-in-saudi-arabia-30484147/
- Miniexcavadora en obra urbana: https://www.pexels.com/photo/compact-excavator-at-urban-construction-site-38245846/
- Mecánico en taller de camiones: https://www.pexels.com/photo/mechanic-standing-and-looking-at-a-truck-in-the-garage-7564857/
- Plaza del Pilar, Zaragoza: https://www.pexels.com/photo/historic-public-square-in-zaragoza-spain-34271804/
- Calle del centro de Valencia con el Miguelete: https://www.pexels.com/photo/valencia-city-street-with-cathedral-bell-tower-34618871/
- Camión con pluma articulada: https://www.pexels.com/photo/articulated-boom-truck-with-ace-loader-crane-29480553/
- Camión en autovía: https://www.pexels.com/photo/a-truck-on-an-expressway-15595843/
- Tractor con sembradora: https://www.pexels.com/photo/tractor-plowing-field-on-a-sunny-day-40610762/
- Calle estrecha (Madrid): https://www.pexels.com/photo/charming-old-town-street-in-madrid-spain-30875644/
- Bobina izada con grúa: https://www.pexels.com/photo/close-up-of-a-roll-of-aluminum-in-a-factory-8940223/
- Camión en carretera: https://www.pexels.com/photo/white-truck-in-motion-blur-at-sunset-18446790/
- Autovía entre campos: https://www.pexels.com/photo/cars-on-the-road-8857404/
- Calle estrecha (Sevilla): https://www.pexels.com/photo/charming-narrow-street-in-seville-spain-41309906/
- Cúpula de iglesia en Zaragoza: https://www.pexels.com/photo/dome-of-church-in-saragossa-in-spain-18183311/
- Basílica del Pilar de noche: https://www.pexels.com/photo/cathedral-basilica-of-our-lady-of-the-pillar-in-zaragoza-20709233/
- Tractor en el campo: https://www.pexels.com/photo/agricultural-tractor-plowing-green-field-6020273/
- Puerto con contenedores: https://www.pexels.com/photo/a-port-with-shipping-containers-and-cranes-13025947/
- Cosechadora y aerogeneradores: https://www.pexels.com/photo/machine-harvesting-and-wind-turbine-under-white-clouds-and-blue-sky-6117551/
- Excavadora en obra entre palmeras: https://www.pexels.com/photo/yellow-excavator-on-construction-site-in-countryside-36102634/
- Ciudad de las Artes y las Ciencias: https://www.pexels.com/photo/city-of-arts-and-sciences-in-valencia-14836668/
- Tráiler al atardecer: https://www.pexels.com/photo/a-trailer-truck-on-the-road-5410923/
- Torre del reloj del Ayuntamiento de Valencia: https://www.pexels.com/photo/neoclassical-town-hall-of-valencia-18235758/
- Obras en una calle: https://www.pexels.com/photo/road-construction-machinery-in-urban-setting-34338597/
- Calle estrecha (Toledo): https://www.pexels.com/photo/charming-narrow-street-in-toledo-spain-29433899/
- Máquina subida a un camión: https://www.pexels.com/photo/excavator-loaded-on-truck-10893500/
- Camión en un taller: https://www.pexels.com/photo/mechanical-hand-tools-in-a-garage-7019368/
- Herramientas de taller: https://www.pexels.com/photo/mechanic-organizing-engine-components-in-workshop-29181493/
- Persona hablando por teléfono en su oficina: https://www.pexels.com/photo/businessman-on-phone-in-modern-office-setting-39219387/
