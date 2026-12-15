// Configuración del panel del blog (Decap CMS). Se genera sola: los datos salen de src/data/empresa.json.
// El panel se abre en /admin. Las opciones están explicadas en GUIA.md.
import type { APIRoute } from 'astro';
import empresa from '../../data/empresa.json';
import { CATEGORIAS } from '../../lib/blog';

export const GET: APIRoute = ({ site }) => {
  const web = new URL('/', site).href.replace(/\/$/, '');
  const config = {
    backend: {
      name: 'github',
      repo: empresa.web.repositorioGithub,
      branch: empresa.web.ramaGithub,
      // Inicio de sesión con GitHub a través de nuestro propio alojamiento (public/oauth/github.php),
      // porque la web no está en Netlify. Las claves de GitHub van en config-github.php, fuera de public_html.
      base_url: web,
      auth_endpoint: 'oauth/github.php',
      auth_scope: 'repo',
      commit_messages: {
        create: 'Blog: nuevo artículo «{{slug}}»',
        update: 'Blog: cambios en «{{slug}}»',
        delete: 'Blog: borrado el artículo «{{slug}}»',
        uploadMedia: 'Blog: sube la foto «{{path}}»',
        deleteMedia: 'Blog: borra la foto «{{path}}»',
      },
    },
    // Permite probar el panel en tu ordenador (npx decap-server). En internet no tiene efecto.
    local_backend: true,
    locale: 'es',
    site_url: web,
    display_url: web,
    logo_url: '/icono-192.png',
    // Fotos que no son de un artículo concreto
    media_folder: 'src/assets/images/blog',
    public_folder: '/src/assets/images/blog',
    // Nombres de archivo sin tildes ni espacios
    slug: { encoding: 'ascii', clean_accents: true, sanitize_replacement: '-' },
    collections: [
      {
        name: 'blog',
        label: 'Blog',
        label_singular: 'Artículo',
        description:
          'Noticias, trabajos realizados y consejos. Al pulsar «Publicar», el artículo sale en la web en un par de minutos.',
        folder: 'src/content/blog',
        create: true,
        delete: true,
        extension: 'md',
        format: 'frontmatter',
        identifier_field: 'titulo',
        slug: '{{titulo}}',
        summary: "{{titulo}} · {{fecha | date('DD/MM/YYYY')}}{{borrador | ternary(' · BORRADOR', '')}}",
        sortable_fields: [{ field: 'fecha', label: 'Fecha', default_sort: 'desc' }, 'titulo', 'categoria'],
        view_filters: CATEGORIAS.map((c) => ({ label: c, field: 'categoria', pattern: c })),
        preview_path: 'blog/{{slug}}',
        // Las fotos de los artículos se guardan en src/assets/images/blog (la web las optimiza sola)
        media_folder: '../../assets/images/blog',
        public_folder: '../../assets/images/blog',
        fields: [
          {
            label: 'Título',
            name: 'titulo',
            widget: 'string',
            hint: 'Claro y con las palabras que buscaría un cliente. Ejemplo: «Transportamos un tractor de La Almunia a Teruel».',
          },
          {
            label: 'Resumen para Google',
            name: 'descripcion',
            widget: 'text',
            hint: 'Entre 70 y 160 letras. Es el texto que sale en Google y en las tarjetas del blog.',
            pattern: ['^[\\s\\S]{70,160}$', 'El resumen tiene que tener entre 70 y 160 letras.'],
          },
          {
            label: 'Fecha',
            name: 'fecha',
            widget: 'datetime',
            format: 'YYYY-MM-DD',
            date_format: 'DD/MM/YYYY',
            time_format: false,
            picker_utc: true,
            default: '{{now}}',
            hint: 'Se pone sola con el día de hoy.',
          },
          {
            label: 'Categoría',
            name: 'categoria',
            widget: 'select',
            options: [...CATEGORIAS],
            default: 'Trabajos realizados',
          },
          {
            label: 'Foto principal',
            name: 'imagen',
            widget: 'image',
            choose_url: false,
            hint: 'Mejor horizontal, en JPG o PNG. Puedes subirla tal cual desde el móvil: la web la reduce sola.',
          },
          {
            label: 'Qué se ve en la foto',
            name: 'imagenAlt',
            widget: 'string',
            hint: 'Una frase para Google y para personas ciegas. Ejemplo: «Camión de 2 ejes descargando una miniexcavadora en el centro de Zaragoza».',
          },
          {
            label: 'Borrador',
            name: 'borrador',
            widget: 'boolean',
            default: false,
            required: false,
            hint: 'Actívalo para guardar el artículo sin que salga en la web.',
          },
          {
            label: 'Texto del artículo',
            name: 'body',
            widget: 'markdown',
            modes: ['rich_text'],
            buttons: ['bold', 'italic', 'link', 'heading-two', 'heading-three', 'quote', 'bulleted-list', 'numbered-list'],
            editor_components: ['image'],
            hint: 'Usa «Título 2» para separar el texto en apartados. Puedes añadir fotos con el botón +.',
          },
        ],
      },
    ],
  };
  // El formato JSON también es YAML válido
  return new Response(JSON.stringify(config, null, 2), {
    headers: { 'Content-Type': 'text/yaml; charset=utf-8' },
  });
};
