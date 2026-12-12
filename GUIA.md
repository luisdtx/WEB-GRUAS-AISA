# Guía de uso: blog y estadísticas

Esta guía explica, sin tecnicismos, cómo publicar artículos en el blog y cómo ver las estadísticas de la web.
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

En el panel de Netlify, en "Deploys", se ve si la última publicación ha ido bien.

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

Para que el panel funcione en internet hacen falta tres pasos, que haremos juntos en la fase de publicación:

1. Subir la web a un **repositorio de GitHub** en tu cuenta, por ejemplo `tu-usuario/gruas-aisa-web`, y escribir
   ese nombre en `src/data/empresa.json` → `web.repositorioGithub`.
2. Conectar ese repositorio con **Netlify**, que publica la web gratis y la reconstruye cada vez que publicas un
   artículo.
3. Dar permiso al panel para entrar con GitHub: se crea una "OAuth App" en GitHub y se pega su clave en Netlify
   (apartado "Access & security → OAuth"). Son cinco minutos.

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
| **Email** | Alguien pulsa un email (cuando lo pongamos). |
| **Ver mapa** | Alguien abre el mapa de una delegación. |
| **Cómo llegar** | Alguien abre la dirección en Google Maps. |
| **Compartir por WhatsApp** / **Copiar enlace** | Alguien comparte un artículo del blog. |

En cada interacción se guarda también **en qué página** y **en qué parte de la página** se hizo el clic: Cabecera,
Barra del móvil, Portada, Franja de presupuesto, Datos de contacto, Recuadro del artículo o Pie de página. Así
sabrás, por ejemplo, si los clientes llaman desde la barra fija del móvil o desde la portada.

En la fase 5 se sumará el evento **"Formulario enviado"**, cuando alguien mande el formulario de presupuesto.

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
| **Netlify Forms** | Los presupuestos que llegan por el formulario (fase 5). También te llegan por email. |
