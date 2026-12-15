# Guía de uso: blog, estadísticas, formulario y cookies

Esta guía explica, sin tecnicismos, cómo publicar artículos en el blog, cómo ver las estadísticas de la web, cómo
te llegan las peticiones de presupuesto del formulario y cómo funcionan el aviso de cookies y las páginas legales.
La publicación de la web en internet se explicará en la última fase.

---

## 1. El blog

### Qué es

Un apartado de la web (`/blog`) para publicar noticias, trabajos realizados y consejos. Sirve para:

- Que Google vea la web **viva y actualizada**, y la muestre más arriba.
- Aparecer en búsquedas concretas, como "transportar excavadora" o "transporte de tractores a Teruel".
- Enseñar trabajos reales a futuros clientes.

Los tres últimos artículos salen también en la portada, y los de consejos se enlazan desde las páginas de Zaragoza y Valencia.

### El panel: publicar sin tocar código

La web tiene un **panel privado** para escribir artículos, como si fuera un procesador de textos. Se abre en:

**https://tu-dominio/admin** (cuando la web esté publicada)

Para entrar se usa **tu cuenta de GitHub**. Nadie sin permiso en tu cuenta puede publicar.

#### Escribir un artículo nuevo

1. Entra en `https://tu-dominio/admin` y pulsa **"Iniciar sesión con GitHub"**.
2. Pulsa **"+ Artículo"**.
3. Rellena los campos:

   | Campo | Qué poner |
   |---|---|
   | **Título** | Claro y con las palabras que buscaría un cliente. Ejemplo: "Transportamos un tractor de La Almunia a Teruel". |
   | **Resumen para Google** | Entre 70 y 160 letras. Es el texto gris que sale en Google debajo del título. Si te pasas o te quedas corto, el panel te avisa. |
   | **Fecha** | Se pone sola con el día de hoy. |
   | **Categoría** | Trabajos realizados, Consejos, Noticias o Historia. |
   | **Foto principal** | Pulsa "Elige una imagen" → "Subir nuevo" y elige la foto del móvil o del ordenador → "Confirmar selección". Mejor horizontal y en **JPG o PNG**. No hace falta reducirla: la web la optimiza sola. |
   | **Qué se ve en la foto** | Una frase que describa la foto. Ejemplo: "Camión de 2 ejes descargando una miniexcavadora en el centro de Zaragoza". Ayuda a Google y a las personas ciegas. |
   | **Borrador** | Actívalo si quieres guardar el artículo sin que salga todavía en la web. |
   | **Texto del artículo** | Escribe normal. Con el botón **H** pones subtítulos (usa "Título 2" para separar apartados). Con el botón **+** añades más fotos. |

4. A la derecha verás cómo va a quedar.
5. Pulsa **"Publicar" → "Publicar ahora"**.
6. En **1 o 2 minutos** el artículo aparece en la web, en el blog y en la portada.

#### Cambiar o borrar un artículo

Entra en el panel, pulsa sobre el artículo, cámbialo y vuelve a pulsar **"Publicar"**. Para borrarlo, ábrelo y usa
la opción **"Eliminar entrada"** que aparece junto a "Publicar". Si solo quieres quitarlo de la web un tiempo, activa
"Borrador" y publica.

> **Ojo:** la dirección de un artículo (por ejemplo `/blog/transportamos-un-tractor-de-la-almunia-a-teruel`) se crea
> con el título la primera vez que se publica y ya no cambia, aunque luego cambies el título. Así no se rompen los
> enlaces que ya tenga en Google o en WhatsApp.

#### Si un artículo no aparece

Cada vez que publicas, la web se vuelve a construir sola. Si algo falla (por ejemplo, una foto en un formato raro
como HEIC), **la web sigue funcionando con la versión anterior** y el artículo nuevo no aparece. Lo más habitual:

- La foto no es JPG o PNG. Vuelve a subirla en JPG.
- Has dejado activado "Borrador".

En GitHub, en la pestaña **"Actions"** de tu repositorio, se ve si la última publicación ha ido bien (marca verde)
o ha fallado (cruz roja).

#### Consejos para que los artículos ayuden en Google

- **Un artículo al mes** es mejor que diez de golpe y luego nada.
- Cuenta **trabajos reales**: qué máquina, de dónde a dónde, qué camión usasteis y alguna dificultad (una calle
  estrecha, una finca embarrada…). Es lo que más gusta a Google y a los clientes.
- Usa nombres de **pueblos, comarcas y máquinas** de forma natural: "La Almunia", "Calatayud", "manipulador
  telescópico", "plataforma de tijera"…
- Al menos **3 o 4 párrafos** y **una o dos fotos propias**.
- Termina invitando a pedir presupuesto y enlaza la página de [Zaragoza](/transporte-maquinaria-zaragoza) o de
  [Valencia](/transporte-maquinaria-valencia). Con el botón de enlace del panel, basta con poner
  `/transporte-maquinaria-zaragoza`.
- **Pide permiso** antes de nombrar a un cliente o de sacar su logo o su obra en una foto.

### Probar el panel en tu ordenador (opcional)

Si quieres practicar antes de publicar la web, puedes usar el panel en tu ordenador. Lo que escribas se guarda en
la carpeta de la web, no en internet. Abre **dos terminales** en la carpeta de la web:

En la primera:

```bash
npm run dev
```

En la segunda:

```bash
npm run panel
```

Abre **http://localhost:4321/admin**, pulsa **"Iniciar sesión"** y ya puedes escribir. Los artículos se guardan en
`src/content/blog/` y sus fotos en `src/assets/images/blog/`. Para parar, pulsa `Ctrl + C` en las dos terminales.

### Lo que haremos al publicar la web (una sola vez)

La web irá en tu alojamiento de **Hostinger**. Para que el panel funcione en internet hacen falta tres pasos, que
haremos juntos en la fase de publicación:

1. ~~Subir la web a un **repositorio de GitHub**~~ **Hecho:** la web está en `luisdtx/web-gruas-aisa` y el panel ya
   apunta ahí (`src/data/empresa.json` → `web.repositorioGithub`).
2. Preparar la **publicación automática**: cada vez que publicas un artículo, GitHub reconstruye la web y la sube
   sola a Hostinger en un par de minutos. Solo hay que darle a GitHub los datos de acceso FTP de Hostinger, una vez.
3. Dar permiso al panel para entrar con GitHub: se crea una "OAuth App" en GitHub y un pequeño archivo en Hostinger
   que hace de puente. Son unos minutos.

---

## 2. Estadísticas: tu panel privado de visitas

### Qué herramienta usamos

**Umami**, un servicio de estadísticas sencillo y respetuoso con la privacidad:

- **Solo lo ves tú**: entras con tu email y tu contraseña.
- **Sin cookies** y sin datos personales de los visitantes: no hace falta pedir permiso en el aviso de cookies.
- **Gratis** con el plan "Hobby": hasta 100.000 eventos al mes (cada página vista y cada clic importante cuenta
  como uno), una web y los datos de los últimos 6 meses. Para una empresa como la vuestra sobra. Si algún día
  quieres guardar más historial, tiene planes de pago.
- Funciona igual en el **móvil**: entra desde el navegador y añádelo a la pantalla de inicio.

### Qué vas a ver

- **Visitantes y visitas** por día, semana o mes.
- **Páginas más vistas**: si la gente entra más en Zaragoza, en Valencia o en el blog.
- **De dónde vienen**: Google, WhatsApp, Facebook, enlaces de otras webs o directamente.
- **Desde dónde**: país, región y ciudad aproximada.
- **Con qué**: móvil, tablet u ordenador.
- **Interacciones**: los clics que más importan, que la web cuenta automáticamente.

| Interacción (evento) | Cuándo se cuenta |
|---|---|
| **Llamar** | Alguien pulsa un botón o enlace de teléfono. |
| **WhatsApp** | Alguien pulsa un botón de WhatsApp. |
| **Pedir presupuesto** | Alguien pulsa un botón de "Pedir presupuesto". |
| **Formulario enviado** | Alguien envía el formulario de presupuesto. Se guarda también la delegación, el tipo de máquina y el peso. |
| **Email** | Alguien pulsa un email (cuando lo pongamos). |
| **Ver mapa** | Alguien abre el mapa de una delegación. |
| **Cómo llegar** | Alguien abre la dirección en Google Maps. |
| **Compartir por WhatsApp** / **Copiar enlace** | Alguien comparte un artículo del blog. |

En cada interacción se guarda también **en qué página** y **en qué parte de la página** se hizo el clic: Cabecera,
Barra del móvil, Portada, Franja de presupuesto, Datos de contacto, Recuadro del artículo o Pie de página. Así
sabrás, por ejemplo, si los clientes llaman desde la barra fija del móvil o desde la portada.

**"Formulario enviado"** es la cifra más importante: son clientes que te han pedido precio. En Umami, entra en
"Events" y pulsa sobre él para ver cuántos son de Zaragoza y cuántos de Valencia, o qué máquinas se piden más.

> Umami cuenta **clics**, no llamadas: si alguien pulsa "Llamar" y luego cuelga sin llamar, cuenta igual. Y no
> sabe **quién** es cada visitante: solo da totales.

### Cómo activarlo (cuando la web esté publicada con tu dominio)

1. Entra en **https://umami.is** y crea una cuenta gratis ("Sign up") con tu email. Si te deja elegir dónde se
   guardan los datos, elige **Europa (EU)**.
2. Pulsa **"Add website"** (añadir web). En "Name" pon `Grúas AISA` y en "Domain", tu dominio sin `https://`, por
   ejemplo `gruasaisa.es`.
3. Umami te da un **"Website ID"**, un código largo como `a1b2c3d4-…`. Cópialo.
4. Pégalo en `src/data/empresa.json`, en `estadisticas` → `umamiId`:

   ```json
   "estadisticas": {
     "umamiId": "a1b2c3d4-…",
     "umamiScript": "https://cloud.umami.is/script.js"
   },
   ```

5. Publica la web. En unos minutos empezarán a aparecer las visitas.
6. Si quieres ver Umami en castellano, entra en tu perfil (arriba a la derecha) y cambia el idioma ("Language").

Las estadísticas **solo cuentan la web publicada con tu dominio**: las pruebas en tu ordenador o en direcciones de
prueba no se cuentan. Por eso `web.url` de `empresa.json` tiene que tener tu dominio real.

### Que no cuenten tus propias visitas

Tú y tu equipo entraréis a menudo en la web, y eso falsea los números. Para evitarlo, abre esta página **una vez en
cada móvil y ordenador** que uséis y pulsa **"No contar mis visitas"**:

**https://tu-dominio/no-contar-mis-visitas**

No aparece en Google ni en el menú. Guárdala en favoritos.

### Otras estadísticas que conviene mirar

Umami dice qué pasa **dentro** de la web. Para el resto hay tres fuentes gratuitas, que prepararemos al publicar:

| Herramienta | Qué te dice |
|---|---|
| **Google Search Console** | Qué buscan en Google para llegar a tu web ("transporte excavadora Zaragoza"…), en qué posición sales y cuántos hacen clic. |
| **Perfil de Empresa de Google** (Google Business) | Cuántos te llaman, piden la ruta o visitan la web desde tu ficha de Google Maps. Una ficha por delegación. |
| **Tu email** | Los presupuestos que llegan por el formulario (mira el apartado 3). |

---

## 3. El formulario de presupuesto

### Cómo funciona

En la página **Contacto** (`/contacto`) el cliente elige la delegación (Zaragoza o Valencia) y rellena sus datos,
la máquina, el peso, el origen, el destino, la fecha y los comentarios. Si elige **"Otra"** como tipo de máquina,
aparece una casilla para escribir qué hay que llevar. Al pulsar **"Enviar solicitud"**:

1. La web comprueba que no falte nada obligatorio. Si falta algo, lo marca en rojo y le dice qué corregir.
2. Envía la solicitud a un pequeño archivo que está en tu alojamiento de **Hostinger** (`enviar-presupuesto.php`).
   Ese archivo vuelve a comprobar los datos y te los manda por **email**. No guarda nada en el servidor.
3. El cliente ve el mensaje **"¡Gracias, [nombre]!"** con un botón para mandarte fotos por WhatsApp y otro para llamar
   si es urgente.

### El email que te llega

- **A quién:** al email de `src/data/empresa.json`. Cada delegación puede tener su propio email (campo `email` de
  cada una); ahora las dos usan el mismo.
- **Asunto:** "Nueva solicitud de presupuesto (Grúas AISA Zaragoza) desde la web", o "(Grúas AISA Valencia)".
  Así sabes de un vistazo a qué delegación va.
- **Contenido:** todos los datos ordenados, un enlace para **escribirle por WhatsApp** con un toque y, si ha dejado
  email, puedes contestarle pulsando **"Responder"**.

### En tu ordenador y en la vista previa, el envío es de prueba

Mientras la web no esté en Hostinger, el formulario **no envía nada de verdad**: hace como que lo envía y muestra el
mensaje de gracias con el aviso "Esto es una prueba". Así puedes probarlo tranquilamente:

```bash
npm run dev
```

Y abre **http://localhost:4321/contacto**.

### Lo que haremos al publicar la web (una sola vez)

1. En Hostinger, crear una **cuenta de correo de tu dominio** para la web, por ejemplo `web@tudominio.es`.
2. Copiar la plantilla `config-correo.ejemplo.php` como `config-correo.php` **en la carpeta de encima de
   `public_html`** y poner ahí el usuario y la contraseña de esa cuenta. Así los emails salen firmados por tu dominio,
   llegan mejor y no caen en spam. Esa contraseña no va nunca a GitHub ni a la web pública.
3. Hacer una prueba real desde el móvil y comprobar que te llega el email.

Si no se hace el paso 2, el formulario funciona igual (usa el sistema de correo básico del alojamiento), pero
Hostinger limita esos envíos a 100 al día y es más fácil que acaben en spam.

### Spam

El formulario tiene tres filtros contra robots:

- Un **campo trampa invisible**: las personas no lo ven y los robots lo rellenan.
- Una **comprobación de tiempo**: un formulario rellenado en menos de 3 segundos no lo ha escrito una persona.
- Un **límite** de 5 solicitudes cada 10 minutos desde la misma conexión.

Además, solo acepta envíos hechos desde tu propia web. Si alguna vez ves que una solicitud buena ha ido a la
carpeta de spam de tu correo, márcala como **"No es spam"**.

### Si quieres cambiar el formulario

- Los tipos de máquina y los pesos están en `src/data/formulario.ts`. Si los cambias ahí, cambian a la vez en la web y
  en el email.
- El mensaje de gracias está en `src/pages/presupuesto-enviado.astro`.

Si quieres añadir o quitar un campo, avísame: hay que tocar la página y el archivo que envía el email.

---

## 4. Aviso de cookies y páginas legales

### Qué ve el visitante

La primera vez que alguien entra en la web le sale un aviso pequeño abajo (en el móvil, encima de la barra de Llamar,
WhatsApp y Presupuesto) con dos botones iguales, **Rechazar** y **Aceptar**, y la opción **Configurar**.

- Solo se pide permiso para los **mapas de Google**: es lo único de la web que pone cookies.
- Si acepta, los mapas se ven solos. Si rechaza, en lugar del mapa sale un recuadro con el botón «Ver mapa» y el
  enlace «Abrir en Google Maps».
- La elección se recuerda un año. Se puede cambiar en cualquier momento con **Configurar cookies**, al final de cada
  página, o desde la política de cookies.
- Las estadísticas (Umami) no usan cookies, así que funcionan aunque el visitante rechace.

### Las páginas legales

| Página | Dirección | Archivo |
|---|---|---|
| Aviso legal | `/aviso-legal` | `src/pages/aviso-legal.astro` |
| Política de privacidad | `/politica-privacidad` | `src/pages/politica-privacidad.astro` |
| Política de cookies | `/politica-cookies` | `src/pages/politica-cookies.astro` |

Los datos de la empresa (razón social, CIF, domicilio…) salen solos de `src/data/empresa.json`. Si cambias algo de
fondo en estos textos, cambia también la fecha de «última actualización» en `src/data/legal.ts`.

El formulario de presupuesto muestra además, en un desplegable, la **información básica sobre protección de datos**
(quién es el responsable, para qué se usan los datos, etc.), como recomienda la Agencia Española de Protección de
Datos.

### Si algún día añades algo que use cookies

Por ejemplo, un vídeo de YouTube, un chat o un píxel de publicidad de Facebook o Google. Avísame antes: hay que
añadirlo al aviso de cookies y a la política de cookies, y volver a preguntar a todos los visitantes.

### Lo que te toca a ti

- Que tu gestoría o asesor revise los tres textos legales antes de publicar la web.
- Borrar de vez en cuando de tu Gmail los emails de presupuestos de hace más de un año (la política de privacidad dice
  que se guardan como mucho un año si no hay trabajo).
- Si alguien te pide ver, corregir o borrar sus datos, contestarle en menos de un mes.

