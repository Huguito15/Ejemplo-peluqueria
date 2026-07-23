# GAL NAILS — sitio web

Web del estudio de manicura y pedicura GAL NAILS (Santa Coloma de Gramenet, Barcelona), construida con Next.js 16 (App Router), TypeScript, Tailwind CSS y Framer Motion.

## Empezar

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # build de producción
npm run lint    # ESLint
npx tsc --noEmit  # comprobación de tipos
```

## Editar contenido (sin tocar código)

Todo el texto y los datos del negocio viven en `/content`, separados de los componentes:

- `content/business.ts` — teléfono, WhatsApp, email, dirección, horario semanal, redes sociales, IDs de analítica.
- `content/dictionaries/es.json` y `content/dictionaries/ca.json` — todos los textos de la interfaz (menú, hero, FAQ, formularios, footer…) en español y catalán.
- `content/services.ts` — categorías de servicios y precios.
- `content/team.ts` — equipo (nombre, foto, bio).
- `content/reviews.ts` — reseñas del carrusel de opiniones.
- `content/gallery.ts` — elementos de la galería.
- `content/blog.ts` — artículos de "Consejos".

Para cambiar un precio, un horario o añadir una reseña real, basta con editar el archivo correspondiente — ningún componente necesita tocarse.

## Fotos reales

Mientras el cliente no facilite fotografías reales, la web muestra placeholders de marca (bloques con degradado + icono) generados localmente, en vez de imágenes de stock externas. Cada uno indica en pantalla qué foto real debería ir ahí (`TODO foto real: ...`). Para sustituir una:

1. Añade el archivo de imagen en `public/images/`.
2. Añade la ruta en el campo `image` de la entrada correspondiente en `/content` (equipo, galería, etc.).

## Estructura

```
app/            rutas (home, /consejos/[slug], /legal/*, sitemap, robots, API routes)
components/     componentes de UI (secciones, header, footer, modal de reserva…)
content/        contenido editable (ver arriba)
lib/            lógica compartida (i18n, tema, cookies, horario, validación)
```

## Pendiente antes de publicar

Ver la lista de TODOs marcados en el código (`grep -rn "TODO" content lib app components`) para: fotos reales, teléfono/WhatsApp/email reales, redes sociales, IDs de Google Analytics / Meta Pixel, proveedor de email transaccional para los formularios, y revisión legal de los textos de aviso legal / privacidad / cookies.
