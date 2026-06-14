# Rodeo Beef® — Sitio web (rediseño 2026)

Rediseño completo del sitio de Rodeo Beef® como una página única ("one-page")
con scroll storytelling, sistema de diseño premium oscuro, animaciones suaves
y optimizaciones de SEO, accesibilidad y rendimiento. 100% estático, sin
dependencias de backend — listo para GitHub Pages.

## Estructura del proyecto

```
rodeo-beef/
├── index.html              # Página principal (todo el contenido)
├── robots.txt               # Indicaciones para buscadores
├── sitemap.xml               # Mapa del sitio
├── css/
│   └── styles.css            # Sistema de diseño completo (tokens, layout, animaciones)
├── js/
│   └── script.js             # Interactividad (menú, FAQ, contadores, reveals, scroll)
└── assets/
    ├── favicon.svg            # Ícono de marca (monograma "R" tipo hierro de marca)
    └── illustrations/
        ├── hero-cut.svg        # Ilustración del hero
        ├── product-arrachera.svg
        ├── product-filete.svg
        └── texture-grain.svg   # Textura de grano usada como overlay sutil
```

## Cómo desplegar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `rodeo-beef`).
2. Sube **todo el contenido** de esta carpeta a la raíz del repositorio
   (no dentro de una subcarpeta).
3. Ve a **Settings → Pages**.
4. En "Source" selecciona la rama `main` (o `master`) y la carpeta `/ (root)`.
5. Guarda. GitHub te dará una URL del tipo:
   `https://TU-USUARIO.github.io/rodeo-beef/`

### Importante: actualiza las URLs de SEO

Antes de publicar, busca y reemplaza `https://rodeobeef.github.io/` por la
URL real de tu sitio en los siguientes archivos:

- `index.html` (etiquetas `canonical`, `og:*`, `twitter:*` y el bloque JSON-LD)
- `robots.txt`
- `sitemap.xml`

## Notas de diseño

- **Tipografías**: [Fraunces](https://fonts.google.com/specimen/Fraunces)
  (encabezados) e [Inter](https://fonts.google.com/specimen/Inter) (texto),
  cargadas vía Google Fonts con `preconnect` y `font-display: swap`.
- **Paleta**: tema oscuro premium (`color-scheme: dark`) con acentos en rojo
  ladrillo (`--color-primary`) y dorado (`--color-accent`), inspirados en la
  identidad "hierro de marca / rodeo" de la marca.
- **Ilustraciones**: todas las imágenes son SVG generados a medida (sin fotos
  de stock). Si cuentas con fotografías reales de los productos, puedes
  reemplazar las imágenes dentro de `.product-media` en `index.html` por
  `<img>` con tus propias fotos — el layout y los efectos hover ya están
  preparados para fotografías (`object-fit: cover`).
- **Imagen para redes sociales (Open Graph)**: actualmente `og:image` y
  `twitter:image` apuntan a `hero-cut.svg`. Para máxima compatibilidad con
  redes sociales, se recomienda generar una versión en `.png` o `.jpg`
  (1200×630px) y actualizar esas etiquetas.

## Accesibilidad y rendimiento

- Navegación por teclado completa (skip link, `:focus-visible`, FAQ
  accesible con `aria-expanded`/`role="region"`).
- Respeta `prefers-reduced-motion`: desactiva animaciones, transiciones y el
  scroll suave si el usuario lo solicita en su sistema.
- Sin frameworks ni dependencias de JavaScript: todo el código (`script.js`)
  es vanilla JS con *progressive enhancement*.
- Imágenes SVG ligeras y `loading="lazy"` en las imágenes de producto.

## Personalización rápida

- **Colores**: edita las variables en `:root` al inicio de `css/styles.css`
  (sección "1. DESIGN TOKENS").
- **Textos**: todo el contenido vive directamente en `index.html`, organizado
  por secciones con comentarios (`HERO`, `HISTORIA`, `VALORES`, `PRODUCTOS`,
  `FAQ`, `CTA FINAL`, `FOOTER`).
- **FAQ**: cada pregunta es un bloque `.faq-item` independiente; puedes copiar
  uno y cambiar los `id` (`faq-trigger-N` / `faq-panel-N`) para añadir más.
