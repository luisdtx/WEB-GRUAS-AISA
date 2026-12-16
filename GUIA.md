# Guía de uso: blog, estadísticas, formulario, cookies y publicación

Esta guía explica, sin tecnicismos, cómo publicar artículos en el blog, cómo ver las estadísticas de la web, cómo
te llegan las peticiones de presupuesto del formulario y cómo funcionan el aviso de cookies y las páginas legales.
Cómo publicar la web en Hostinger está en el **apartado 5**, y qué hacer si los presupuestos llegan a spam, en el
**apartado 6**.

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

### Para que el panel funcione en internet (una sola vez)

Son los pasos 4 a 8 del **apartado 5**: la publicación automática desde GitHub y el permiso del panel para entrar
con tu cuenta de GitHub. Una vez hechos, el panel está en **https://gruasaisa.es/admin/**.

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

### Al publicar la web (una sola vez)

Son los pasos 2, 3 y 7 del **apartado 5**: crear el buzón `info@gruasaisa.es`, poner su contraseña en
`config-correo.php`, fuera de `public_html`, y hacer una prueba real.

El formulario envía **siempre** con el buzón `info@gruasaisa.es`, entrando con su usuario y contraseña (SMTP), y te
lo manda a ese mismo buzón con el remitente "Web Grúas AISA". Así
el email va firmado por tu dominio y no cae en spam. Nunca usa el sistema de correo básico del alojamiento (la
función `mail()` de PHP), porque esos emails no van firmados y acaban en spam.

Si falta `config-correo.php` o la contraseña está mal, el formulario **no envía**: el cliente ve un aviso para que
llame o escriba por WhatsApp, con un **código del error** debajo. Qué significa cada código, en el **apartado 6**.

### Robots

El formulario tiene tres filtros contra robots:

- Un **campo trampa invisible**: las personas no lo ven y los robots lo rellenan.
- Una **comprobación de tiempo**: un formulario rellenado en menos de 3 segundos no lo ha escrito una persona.
- Un **límite** de 5 solicitudes cada 10 minutos desde la misma conexión.

Además, solo acepta envíos hechos desde tu propia web. Si alguna solicitud buena va a la carpeta de spam de tu
correo, mira el **apartado 6**.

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
- Borrar de vez en cuando del correo `info@gruasaisa.es` los emails de presupuestos de hace más de un año (la política de privacidad dice
  que se guardan como mucho un año si no hay trabajo).
- Si alguien te pide ver, corregir o borrar sus datos, contestarle en menos de un mes.


---

## 5. Publicar la web en Hostinger (una sola vez)

Así queda montado:

- **GitHub** (`luisdtx/WEB-GRUAS-AISA`) guarda la web. Cada vez que cambia algo (un artículo nuevo desde el panel, un
  dato en `empresa.json`…), GitHub construye la web y la sube sola a Hostinger por FTP en unos 2 minutos.
- **Hostinger** sirve la web en **https://gruasaisa.es** y envía los emails del formulario.
- Las **contraseñas y claves** van en dos archivos que solo existen en Hostinger, en la carpeta de encima de
  `public_html` (nadie puede abrirlos desde el navegador), y en los "secrets" de GitHub (nadie puede leerlos, ni
  siquiera tú después de guardarlos). **No van nunca en el chat, ni en un email, ni en el código.**

Hazlo en este orden. Los nombres de los menús de Hostinger pueden cambiar un poco con el tiempo: si no encuentras
uno, busca la palabra en el buscador de arriba del panel (hPanel).

### Paso 1. Dominio y https

1. Entra en **hPanel** (el panel de Hostinger) → **Sitios web** (Websites). Comprueba que `gruasaisa.es` aparece
   como sitio web de tu plan de alojamiento. Si no, añádelo con **"Añadir sitio web"** → sitio vacío ("Empty
   website" o similar). No instales WordPress ni ningún creador de webs.
2. En ese sitio, entra en **Seguridad → SSL**. El certificado de `gruasaisa.es` tiene que estar **activo** (Hostinger
   lo pone gratis y solo, pero puede tardar unas horas desde que el dominio apunta al alojamiento).

> No publiques la web hasta que el SSL esté activo: la web manda siempre a `https://` y, sin certificado, el
> navegador avisaría de que no es segura.

### Paso 2. Los dos emails del dominio

1. hPanel → **Correos electrónicos** (Emails) → elige `gruasaisa.es`. Si te lo pide, activa el correo gratuito que
   incluye tu plan.
2. **Crear el buzón** `info@gruasaisa.es`: el de la web y los clientes. Con él la web **envía** los presupuestos
   y a él te **llegan**. Ponle una contraseña larga (Hostinger puede generarla) y guárdala en un sitio seguro.
   No hace falta un segundo buzón: `web@gruasaisa.es` es un **alias** de `info@` (no cuesta nada y no tiene
   contraseña propia). El formulario no lo usa.
3. En la misma sección de correo, mira si Hostinger avisa de algún registro **DNS de correo** pendiente (SPF, DKIM,
   DMARC). Si el dominio usa los servidores de Hostinger, se ponen solos; si hay un botón para arreglarlos, púlsalo.
   Sin ellos, los emails acaban en spam.
4. Para leer `info@gruasaisa.es`:
   - En el ordenador: el **webmail** de Hostinger (desde la sección de correo, botón "Webmail").
   - En el móvil: añade la cuenta en la app de correo con estos datos: entrada **IMAP** `imap.hostinger.com`,
     puerto **993**, SSL; salida **SMTP** `smtp.hostinger.com`, puerto **465**, SSL; usuario: el email completo.

> Si prefieres reenviar `info@` a tu Gmail, dímelo antes: hay que volver a poner a Google en la política de
> privacidad, porque los datos de los clientes pasarían también por Gmail.

### Paso 3. La contraseña del formulario (`config-correo.php`)

1. hPanel → **Archivos → Administrador de archivos**.
2. Busca la carpeta `public_html` de `gruasaisa.es` y **sube un nivel**: la carpeta que la contiene (suele llamarse
   `gruasaisa.es`, dentro de `domains`). Ahí, **fuera** de `public_html`, crea un archivo nuevo llamado
   `config-correo.php`.
3. Copia dentro el contenido de `config-correo.ejemplo.php` (está en la carpeta de la web) y cambia
   `CONTRASEÑA-DE-ESA-CUENTA` por la contraseña de `info@gruasaisa.es`. Lo demás ya está bien. Guarda.

Tiene que quedar así:

```
gruasaisa.es/              ← carpeta de encima
├── config-correo.php      ← aquí (y en el paso 8, config-github.php)
└── public_html/           ← la web
```

### Paso 4. Una cuenta FTP solo para GitHub

1. hPanel → **Archivos → Cuentas FTP** (FTP Accounts).
2. Crea una cuenta nueva:
   - Usuario: `github`.
   - Contraseña: una larga, generada.
   - Carpeta (Directory): **`public_html`** de `gruasaisa.es`, para que la cuenta entre directamente ahí y no pueda
     tocar nada más (ni los archivos de contraseñas del paso 3).
3. Apunta los datos que muestra Hostinger: el **servidor FTP** (Hostname, por ejemplo `ftp.gruasaisa.es`, o una IP),
   el **usuario completo** (Hostinger le añade delante un código, por ejemplo `u123456789.github`) y la contraseña.

### Paso 5. Darle a GitHub los datos del FTP

1. Entra en **https://github.com/luisdtx/WEB-GRUAS-AISA** → **Settings** → **Secrets and variables** → **Actions**.
2. En la pestaña **Secrets**, pulsa **"New repository secret"** tres veces:

   | Name | Secret |
   |---|---|
   | `FTP_SERVIDOR` | el servidor FTP del paso 4 (sin `ftp://`) |
   | `FTP_USUARIO` | el usuario FTP completo |
   | `FTP_CONTRASENA` | la contraseña de esa cuenta FTP |

Una vez guardados, ni tú ni nadie puede volver a verlos: solo cambiarlos.

### Paso 6. Primera publicación

1. En el repositorio, pestaña **Actions** → **"Publicar la web en Hostinger"** → botón **"Run workflow"** → **Run
   workflow**.
2. Espera a que salga el círculo **verde** (unos 2–3 minutos). Si sale rojo, pulsa en él para ver qué paso ha fallado:
   - Falla **"Subir a Hostinger"** con un error de conexión segura (TLS/SSL): en **Settings → Secrets and variables →
     Actions → Variables**, crea la variable `FTP_PROTOCOLO` con el valor `ftp` y vuelve a lanzarlo.
   - Falla con "login" o "530": revisa usuario y contraseña de los secrets.
3. En el Administrador de archivos de Hostinger, borra de `public_html` el archivo **`default.php`** si está (es la
   página de "web en construcción" de Hostinger).
4. Abre **https://gruasaisa.es**. Comprueba también que `http://www.gruasaisa.es` te lleva a `https://gruasaisa.es`
   y que `https://gruasaisa.es/contacto` se abre.

> Si GitHub dice que ha subido todo pero la web no aparece, los archivos han ido a otra carpeta. Mira en el
> Administrador de archivos dónde han quedado y dímelo: se ajusta con la variable `FTP_CARPETA`.

### Paso 7. Probar el formulario

Desde el móvil, pide un presupuesto de prueba en **https://gruasaisa.es/contacto**. Tiene que llegar a
`info@gruasaisa.es`, enviado por "Web Grúas AISA", con la delegación en el asunto y, en la última línea,
**"Enviado por SMTP con la cuenta info@gruasaisa.es."** Si la web muestra un aviso rojo con un código, o el email
llega a spam, sigue el **apartado 6**.

### Paso 8. Permiso del panel del blog

El panel entra con tu cuenta de GitHub. Para eso, GitHub tiene que conocer la web:

1. En GitHub, arriba a la derecha, tu foto → **Settings** → abajo del todo, **Developer settings** → **OAuth Apps** →
   **New OAuth App**:

   | Campo | Qué poner |
   |---|---|
   | Application name | `Panel del blog Grúas AISA` |
   | Homepage URL | `https://gruasaisa.es` |
   | Authorization callback URL | `https://gruasaisa.es/oauth/github.php` |

   Pulsa **Register application**.
2. Copia el **Client ID**. Pulsa **"Generate a new client secret"** y copia el secreto: **solo se ve una vez**.
3. En el Administrador de archivos de Hostinger, en la **misma carpeta que `config-correo.php`** (fuera de
   `public_html`), crea `config-github.php` con el contenido de `config-github.ejemplo.php` y pon el Client ID y el
   Client secret donde indica.
4. Abre **https://gruasaisa.es/admin/** → **"Iniciar sesión con GitHub"** → **Authorize**. Ya puedes publicar.

Para que otra persona pueda escribir en el blog, añádela como colaboradora del repositorio (Settings →
Collaborators) y que entre con su propia cuenta de GitHub.

### Desde ahora

- Cada artículo que publiques en el panel o cada cambio que se guarde en GitHub sale en la web en unos 2 minutos.
  Puedes ver cómo va en la pestaña **Actions** del repositorio.
- Si cambias la contraseña de `info@gruasaisa.es`, cámbiala también en `config-correo.php`: si no, el formulario
  deja de enviar (código `envio-smtp`). Si cambias la de la
  cuenta FTP, cámbiala en el secret `FTP_CONTRASENA`.
- Si crees que alguien ha visto una contraseña o una clave, cámbiala en el momento: en Hostinger, en GitHub
  ("Generate a new client secret") o en el secret que corresponda.

## 6. Si los presupuestos llegan a spam o el formulario da error

### El aviso rojo y su código

Si al enviar el formulario sale el aviso rojo **"No hemos podido enviar tu solicitud"**, debajo aparece un código:

| Código | Qué pasa | Qué hacer |
|---|---|---|
| `falta-config-correo` | La web no encuentra `config-correo.php` | Tiene que estar **fuera** de `public_html`, en la carpeta de encima, y llamarse exactamente `config-correo.php` (apartado 5, paso 3) |
| `config-correo-incompleto` | Falta la contraseña o el usuario | Cambia `CONTRASEÑA-DE-ESA-CUENTA` por la contraseña de `info@gruasaisa.es` |
| `config-correo-con-errores` | Se ha borrado sin querer una comilla o una coma | Vuelve a copiar `config-correo.ejemplo.php` entero y pon solo la contraseña |
| `envio-smtp` | Hostinger no deja entrar a `info@gruasaisa.es` | La contraseña no es la de ese buzón (o la has cambiado). Ponla igual en `config-correo.php` |
| `limite` | Más de 5 envíos en 10 minutos desde la misma conexión | Espera 10 minutos |

### Los registros DNS del correo

Están en hPanel → **Dominios** → `gruasaisa.es` → **DNS / Nameservers**. Tienen que estar estos (y **un solo**
registro SPF: si hubiera dos, se anulan):

| Tipo | Nombre | Contenido |
|---|---|---|
| MX | `@` | `mx1.hostinger.com` (prioridad 5) y `mx2.hostinger.com` (prioridad 10) |
| TXT (SPF) | `@` | `v=spf1 include:_spf.mail.hostinger.com ~all` |
| CNAME (DKIM) | `hostingermail-a._domainkey` | `hostingermail-a.dkim.mail.hostinger.com` |
| CNAME (DKIM) | `hostingermail-b._domainkey` | `hostingermail-b.dkim.mail.hostinger.com` |
| CNAME (DKIM) | `hostingermail-c._domainkey` | `hostingermail-c.dkim.mail.hostinger.com` |
| TXT (DMARC) | `_dmarc` | `v=DMARC1; p=none` |

### Comprobar que el email va firmado

Abre el presupuesto de prueba y mira su **código fuente**: en el webmail de Hostinger, en el menú del mensaje
("Ver código fuente" o "Mostrar original"); en Gmail, ⋮ → **"Mostrar original"**. Busca la línea
`Authentication-Results`: tiene que decir **`spf=pass`**, **`dkim=pass`** y **`dmarc=pass`**.

### Si aun así llega a spam

Con las tres en `pass`, el problema ya no es la web: es que el dominio es nuevo y los filtros aún no lo conocen.

1. Marca el email como **"No es spam"** (en el webmail y, si lo lees también en el móvil, allí).
2. Añade `info@gruasaisa.es` a tus contactos o a los remitentes de confianza.
3. Si lo lees en Gmail: crea un filtro con **De:** `info@gruasaisa.es` y **Asunto:** `Nueva solicitud de presupuesto`
   → **"No enviarlo nunca a Spam"**.

Con unas semanas de uso normal, la reputación del dominio mejora y deja de pasar.
