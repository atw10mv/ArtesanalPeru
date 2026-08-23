# Artesanal Perú — Versión estática (HTML + CSS puro + JavaScript vanilla + JSON)

Sitio 100% estático, sin Node.js, sin build, sin backend y **sin Tailwind**.
Se sirve con cualquier servidor estático.

**Importante:** por las reglas CORS de los navegadores, `fetch()` no
funciona abriendo `index.html` con doble clic (`file://...`). Sirve la
carpeta con un servidor HTTP simple:

```bash
cd site
python3 -m http.server 8080
# luego abre http://localhost:8080
```

## Estructura

```
index.html          Navbar escrito directamente en HTML (fijo, sin JSON)
css/estilos.css      CSS escrito a mano, sin ningún framework de utilidades
js/
├── app.js            Controlador: estado, navegación, eventos
├── datos.js           Carga de todos los JSON vía fetch()
├── layout.js           Menú móvil, pie de página, botón de WhatsApp
├── paginas.js           Las 6 páginas de la app
├── componentes.js        Tarjeta de producto, carrusel, detalle de producto
└── iconos.js              Iconos SVG inline
data/                  (igual que antes: productos, testimonios, comunidad, etc.)
images/                Todas las imágenes del sitio
```

## Sobre el CSS (cambio de esta revisión)

`css/estilos.css` fue **reescrito a mano, por completo, sin Tailwind**.
Antes el sitio usaba Tailwind CSS solo como herramienta de compilación
para generar clases de utilidad (`flex`, `px-4`, `bg-[#2D5A27]`, etc.).
Ahora cada componente tiene sus propias clases semánticas con nomenclatura
tipo BEM, por ejemplo:

```html
<!-- Antes -->
<article class="flex w-[calc(50%-8px)] min-w-[155px] shrink-0 snap-start
  flex-col overflow-hidden rounded-3xl border border-[#E6DCD3] bg-white
  shadow-sm transition hover:shadow-md md:w-[280px]">

<!-- Ahora -->
<article class="tarjeta-producto">
```

con la regla equivalente escrita directamente en `estilos.css`:

```css
.tarjeta-producto {
  display: flex;
  width: calc(50% - 8px);
  min-width: 155px;
  /* ...idéntico al resultado visual anterior... */
}
```

**Cómo se garantizó que el diseño quedara idéntico:** los valores
(colores, espaciados, tamaños de fuente, radios de borde, sombras,
puntos de quiebre responsivos) se transcribieron directamente desde las
clases de Tailwind que ya estaban en uso — no se inventó ni recalculó
ningún valor. Cada media query (`sm:`, `md:`, `lg:`) se tradujo a su
`@media` equivalente (640px, 768px, 1024px), y cada variante `hover:`,
`focus-within:`, `active:` y `group-hover:` se tradujo a su pseudo-clase
CSS estándar (incluyendo el efecto "flip" de las tarjetas de Nuestro
Impacto, que en Tailwind usaba `group-hover:` y aquí usa selectores
`.insignia:hover .insignia__fondo` — CSS puro, sin ninguna librería).

**Lo único que no se tocó por decisión explícita:** nada. Absolutamente
toda regla de Tailwind usada en el sitio tiene un equivalente exacto en
CSS puro — no hubo ningún caso que requiriera mantener una clase de
Tailwind. El único "framework" restante es el reseteo base al principio
de `estilos.css` (`* { box-sizing: border-box; margin:0; ... }`), que
reemplaza al "Preflight" de Tailwind y también es CSS escrito a mano.

También se limpió `data/catalogo.json`: antes tenía un campo
`estilosInsignia` con clases de Tailwind literales (`bg-[#98B474]/10...`)
incrustadas en el JSON; ahora ese campo no existe — los colores de cada
categoría (Helados, Yogures, Mermeladas, Kéfir) viven en `estilos.css`
como clases `.categoria-pildora--helados`, `.categoria-pildora--yogures`,
etc., y el JSON vuelve a ser solo contenido.

## Cambios de la revisión anterior (siguen vigentes)

1. Preguntas frecuentes movidas de `products.json` a `comunidad.json`.
2. Nombres en español en variables, funciones, propiedades JSON, IDs y
   archivos — se mantienen en inglés los términos estándar de desarrollo
   web (`header`, `footer`, `nav`, `main`, `hero`, `CTA`, `app`, `layout`)
   y los nombres de marca (`whatsapp`, `instagram`, `facebook`, `tiktok`).
3. Sin `nav.json`: el navbar es HTML fijo.
4. Nombre de producto clickeable (misma acción que "Ver Detalles").
5. Título de noticia clickeable (misma acción que "Leer").

## Nota sobre "Vivo Verde"

Sigue sin tener ningún botón de navegación que apunte a ella — así
estaba en el proyecto original del que partió esta migración.

## Cómo agregar o editar contenido

Igual que antes — todo el contenido sigue en `data/*.json`, no requiere
tocar CSS ni JS:

- **Producto nuevo o editar uno existente** → `data/productos.json`.
- **Pregunta frecuente nueva** → `data/comunidad.json`.
- **Testimonio nuevo** → `data/testimonios.json`.
- **Noticia nueva** → `data/noticias.json`.
- **Cambiar número/canal de WhatsApp** → `data/footer.json`.
- **Cambiar el color de una categoría del catálogo** → ahora sí requiere
  tocar CSS: busca `.categoria-pildora--<categoria>` en `estilos.css`.
