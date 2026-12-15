# Web de Grúas AISA

Web de Grúas AISA: transporte de maquinaria en Zaragoza, Aragón y Valencia.
Está hecha con **Astro** (genera páginas rápidas y sencillas de alojar) y **Tailwind CSS** (el diseño).

## Dónde está cada cosa

| Quiero cambiar… | Archivo o carpeta |
|---|---|
| Teléfono, email, direcciones, horario, flota, clientes, redes | `src/data/empresa.json` |
| Fotos | `src/assets/images/<sección>/` (lee `FOTOS.md`) |
| Menú de la web | `src/data/navegacion.ts` |
| Textos de la portada | `src/pages/index.astro` y `src/components/inicio/` |
| Colores y tipografías | `src/styles/global.css` |
| Datos que faltan por rellenar | `PENDIENTES.md` (o ejecuta `npm run pendientes`) |

## Cómo ver la web en tu ordenador

Solo hace falta prepararlo la primera vez:

1. Instala **Node.js** (versión LTS) desde https://nodejs.org. Sigue el instalador con las opciones por defecto.
2. Descomprime la carpeta de la web donde quieras, por ejemplo en el Escritorio.
3. Abre una terminal dentro de esa carpeta:
   - **Windows:** abre la carpeta, haz clic en la barra de direcciones de arriba, escribe `cmd` y pulsa Intro.
   - **Mac:** clic derecho sobre la carpeta → "Nuevo terminal en la carpeta".
4. Escribe esto y pulsa Intro (descarga lo necesario; tarda un par de minutos y solo se hace una vez):

   ```bash
   npm install
   ```

Cada vez que quieras ver la web:

```bash
npm run dev
```

Abre el navegador en **http://localhost:4321**. Si cambias un texto o un dato y guardas el archivo,
la página se actualiza sola. Para pararla, vuelve a la terminal y pulsa `Ctrl + C`.

Páginas que ya puedes ver:

| Página | Dirección en tu ordenador |
|---|---|
| Portada | http://localhost:4321 |
| Grúas AISA Zaragoza | http://localhost:4321/transporte-maquinaria-zaragoza |
| Grúas AISA Valencia | http://localhost:4321/transporte-maquinaria-valencia |
| Talleres Aisa (historia) | http://localhost:4321/talleres-aisa-historia |
| Blog | http://localhost:4321/blog |
| Contacto y formulario de presupuesto | http://localhost:4321/contacto |
| Mensaje de "solicitud enviada" | http://localhost:4321/presupuesto-enviado |
| Aviso legal | http://localhost:4321/aviso-legal |
| Política de privacidad | http://localhost:4321/politica-privacidad |
| Política de cookies | http://localhost:4321/politica-cookies |
| Panel del blog (mira `GUIA.md`) | http://localhost:4321/admin |
| No contar mis visitas en las estadísticas | http://localhost:4321/no-contar-mis-visitas |

## Dónde se cambia cada cosa

| Quiero cambiar… | Archivo |
|---|---|
| Teléfono, email, direcciones, horario o la flota | `src/data/empresa.json` |
| Textos de la página de Zaragoza (servicios, pueblos, preguntas frecuentes) | `src/pages/transporte-maquinaria-zaragoza.astro` |
| Textos de la página de Valencia | `src/pages/transporte-maquinaria-valencia.astro` |
| Textos de la historia (línea del tiempo, valores, taller) | `src/pages/talleres-aisa-historia.astro` |
| Fotos antiguas del álbum | Déjalas en `src/assets/images/historia/album/` |
| Tipos de máquina y pesos del formulario | `src/data/formulario.ts` |
| Textos del formulario de presupuesto | `src/pages/contacto.astro` |
| Archivo que envía los presupuestos por email (Hostinger) | `public/enviar-presupuesto.php` (mira `GUIA.md`) |
| Mensaje que sale al enviar el formulario | `src/pages/presupuesto-enviado.astro` |
| Aviso legal, política de privacidad y de cookies | `src/pages/aviso-legal.astro`, `politica-privacidad.astro` y `politica-cookies.astro` (fecha en `src/data/legal.ts`) |
| Aviso de cookies | `src/components/AvisoCookies.astro` (mira `GUIA.md`, apartado 4) |
| Artículos del blog | Desde el panel `/admin` (mira `GUIA.md`) o a mano en `src/content/blog/` |
| Estadísticas (identificador de Umami) | `src/data/empresa.json` → `estadisticas` |
| Repositorio de GitHub del panel del blog | `src/data/empresa.json` → `web.repositorioGithub` |
| Una foto | `src/assets/images/` (mira `FOTOS.md`) |
| Dominio de la web | `src/data/empresa.json` → `web.url` y `web.dominio` |
| Reglas del servidor (direcciones sin .html, https, sin www, caché) | `public/.htaccess` |
| Publicación automática en Hostinger | `.github/workflows/publicar.yml` (mira `GUIA.md`, apartado 5) |
| Inicio de sesión del panel del blog | `public/oauth/github.php` (las claves van en `config-github.php`, en Hostinger) |

## Otras órdenes útiles

| Orden | Para qué sirve |
|---|---|
| `npm run build` | Construye la web final en la carpeta `dist/` (lo que se publica) |
| `npm run preview` | Muestra la web final ya construida, para revisarla antes de publicar |
| `npm run pendientes` | Lista los datos que faltan por rellenar |
| `npm run panel` | Permite usar el panel del blog en tu ordenador (junto con `npm run dev`) |

El blog, las estadísticas, el formulario de presupuesto y la publicación en Hostinger se explican en `GUIA.md`.
