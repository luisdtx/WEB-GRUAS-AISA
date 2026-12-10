# Datos pendientes

Casi todos estos datos se cambian en **un solo archivo**: `src/data/empresa.json`.
En la web aparecen resaltados en amarillo, por ejemplo [EMAIL], para que no se escape ninguno.

Para ver en cualquier momento lo que queda por rellenar, ejecuta en la terminal:

```bash
npm run pendientes
```

Última revisión: fase 1 (estructura y portada).

## 1. Datos que faltan

| Marcador | Qué hay que poner | Dónde se cambia (`src/data/empresa.json`) |
|---|---|---|
| `[EMAIL]` | Correo de contacto | `email` y `email` de cada delegación |
| `[CALLE Y NÚMERO LA ALMUNIA]` | Calle y número de la nave/taller de La Almunia | `delegaciones.zaragoza.direccion` |
| `[CALLE Y NÚMERO PUERTO DE SAGUNTO]` | Calle y número de la delegación de Valencia | `delegaciones.valencia.direccion` |
| `[RAZÓN SOCIAL]` | Nombre legal de la empresa (por ejemplo "Grúas Aisa, S.L.") | `razonSocial` |
| `[CIF]` | CIF o NIF | `cif` |
| `[DOMICILIO SOCIAL]` | Domicilio fiscal que figura en el registro | `domicilioSocial` |
| `[DATOS REGISTRO MERCANTIL]` | Tomo, folio, hoja e inscripción (si es sociedad) | `registroMercantil` |
| `[FUNDADOR DEL TALLER]` | Nombre de quien abrió Talleres Aisa en 1970 | `historia.fundador` |
| `[AÑO PASO A TRANSPORTE]` | Año en que empezasteis a transportar maquinaria | `historia.anoPasoATransporte` |
| `[DOMINIO]` | Dominio de la web cuando lo compres (por ejemplo gruasaisa.es) | `web.dominio` y `web.url` (ahora pone `https://www.dominio-pendiente.es`) |
| `[MEDIDAS PLATAFORMA CAMIÓN CON PLUMA]` | Largo × ancho de la caja del camión con pluma | `flota` → `zgz-pluma` → `plataforma` |
| `[MEDIDAS PLATAFORMA CAMIÓN 2 EJES]` | Largo × ancho de la plataforma del camión urbano | `flota` → `zgz-ciudad-2-ejes` → `plataforma` |
| `[CARGA ÚTIL TRÁILER]` | Carga útil de los tráileres de Zaragoza y Valencia | `flota` → `zgz-trailer` y `vlc-trailer` → `cargaUtil` |
| Redes sociales | Enlaces de Facebook, Instagram, LinkedIn, etc. Si se dejan vacíos, no aparecen | `redes` |

## 2. Datos que he supuesto: confírmalos

- **Horario:** he puesto "Lunes a viernes, de 7:00 a 18:00". ¿Abrís también los sábados? (`horario`)
- **Códigos postales:** 50100 para La Almunia de Doña Godina y 46520 para Puerto de Sagunto.
- **Teléfono de Valencia:** me dijiste que el teléfono de toda la empresa es el 609 905 047, y es el que he puesto en toda la web. Pero en los camiones aparece también **669 817 442 – Valencia**. ¿Quieres que la delegación de Valencia muestre ese número?
- **Nombre en Google:** la web usa "Grúas AISA". Tiene que escribirse exactamente igual que en vuestra ficha de Google Business (con tilde o sin ella). Si allí pone "Gruas Aisa", lo cambio.
- **Auxilio en carretera:** el camión amarillo lleva la placa de "Empresa de auxilio en vías públicas". ¿Hacéis también rescate o retirada de vehículos? Si es así, lo añado como servicio, porque mucha gente lo busca en Google.
- **Clientes:** confirma cómo se escriben exactamente Kyorent, Alayan, Unamsa y Maxber. Para poner sus logotipos, consigue el logo de cada uno (mejor en PNG con fondo transparente o en SVG) y déjalo en `src/assets/images/clientes/` con el nombre indicado en `empresa.json` (por ejemplo `clientes/valquisa.png`). Aparecerá solo.
- **Distancia:** he puesto que La Almunia está "a unos 50 km de Zaragoza por la A-2".
- **Fotos de la flota:** he supuesto que el camión DAF blanco cargado con plataformas elevadoras es uno de los de 12 t de Zaragoza. Dime qué camión está en Valencia para ponerle su foto.
