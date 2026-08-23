import { Iconos } from './iconos.js'

// Enlaces de navegación: contenido fijo, ya no se carga desde JSON.
// Se usa para el menú móvil (que se reinserta en el DOM en cada apertura,
// para conservar la animación de entrada) y para la columna de navegación
// del pie de página. El navbar de escritorio vive directamente como HTML
// estático en index.html.
const ENLACES_NAV = [
  { id: 'inicio', etiqueta: 'Inicio' },
  { id: 'nosotros', etiqueta: 'Nosotros' },
  { id: 'catalogo', etiqueta: 'Catálogo' },
  { id: 'comunidad', etiqueta: 'Comunidad' },
  { id: 'noticias', etiqueta: 'Noticias' },
]

// Equivalente al panel deslizante del menú móvil de components/site-header.tsx.
// Se genera dinámicamente (en vez de quedar fijo en el HTML) para que la
// animación de entrada (slide-in) se reproduzca cada vez que se abre.
export function menuMovilHTML(paginaActiva) {
  const navMovil = ENLACES_NAV.map((item) => `
    <button type="button" data-accion="navegar" data-pagina="${item.id}"
      class="menu-movil__nav-link${paginaActiva === item.id ? ' menu-movil__nav-link--activo' : ''}">
      ${item.etiqueta}
    </button>`).join('')

  return `
  <div class="menu-movil">
    <button type="button" aria-label="Cerrar menú" data-accion="cerrar-menu" class="menu-movil__fondo"></button>
    <div class="menu-movil__panel">
      <div class="menu-movil__encabezado">
        <div class="menu-movil__marca">
          <span class="menu-movil__logo-wrap">
            <img src="images/logo.png" alt="Logo Artesanal Perú" />
          </span>
          <span class="menu-movil__nombre">Artesanal Perú</span>
        </div>
        <button type="button" aria-label="Cerrar menú" data-accion="cerrar-menu" class="menu-movil__cerrar">
          ${Iconos.cerrar()}
        </button>
      </div>

      <label class="menu-movil__buscador">
        ${Iconos.buscar()}
        <input id="busqueda-movil" type="search" autocomplete="off" placeholder="Buscar productos..." class="menu-movil__buscador-input" />
      </label>
      <div id="resultados-busqueda-movil" class="menu-movil__resultados-busqueda oculto"></div>

      <nav class="menu-movil__nav">
        ${navMovil}
      </nav>
    </div>
  </div>`
}

// Equivalente a components/site-footer.tsx
export function pieHTML({ pie }) {
  const enlacesNav = ENLACES_NAV.map((item) => `
    <li>
      <button type="button" data-accion="navegar" data-pagina="${item.id}" class="pie__enlace">
        <span class="pie__nav-flecha">&gt;</span>${item.etiqueta}
      </button>
    </li>`).join('')

  const redes = pie.redes.map((r) => `
    <li>
      <a href="${r.enlace}" target="_blank" rel="noopener noreferrer" class="pie__enlace">
        ${Iconos[r.icono]()}
        ${r.usuario}
      </a>
    </li>`).join('')

  const marca = `
    <div class="pie__marca">
      <div class="pie__marca-logo-wrap">
        <img src="images/logo.png" alt="Logo Artesanal Perú" />
      </div>
      <span class="pie__marca-nombre">Artesanal Perú</span>
    </div>`

  const contacto = `
    <ul class="pie__lista pie__lista--contacto">
      <li>
        <a href="${pie.telefono.enlace}" class="pie__enlace">
          ${Iconos.telefono()}
          ${pie.telefono.etiqueta}
        </a>
      </li>
      <li>
        <a href="${pie.correo.enlace}" class="pie__enlace pie__enlace--correo">
          ${Iconos.correo()}
          ${pie.correo.etiqueta}
        </a>
      </li>
    </ul>`

  return `
  <div class="pie-envoltorio">
    <footer class="pie">
      <div class="pie__contenedor">
        <div class="pie__grid-escritorio">
          <div>${marca}</div>
          <div><p class="pie__descripcion">${pie.descripcion}</p></div>
          <div>
            <h3 class="pie__titulo-columna">NAVEGACIÓN</h3>
            <ul class="pie__lista">${enlacesNav}</ul>
          </div>
          <div>
            <h3 class="pie__titulo-columna">SÍGUENOS</h3>
            <ul class="pie__lista pie__lista--redes">${redes}</ul>
          </div>
          <div>
            <h3 class="pie__titulo-columna">CONTACTO</h3>
            ${contacto}
          </div>
        </div>

        <div class="pie__grid-movil">
          <div class="pie__fila-movil-superior">
            <div>${marca}</div>
            <div><p class="pie__descripcion pie__descripcion--movil">${pie.descripcion}</p></div>
          </div>

          <div class="pie__grid-movil-columnas">
            <div>
              <h3 class="pie__titulo-columna">NAVEGACIÓN</h3>
              <ul class="pie__lista">${enlacesNav}</ul>
            </div>
            <div>
              <h3 class="pie__titulo-columna">SÍGUENOS</h3>
              <ul class="pie__lista pie__lista--redes">${redes}</ul>
            </div>
          </div>

          <div class="pie__seccion-contacto-movil">
            <h3 class="pie__titulo-columna">CONTACTO</h3>
            ${contacto}
          </div>
        </div>

        <div class="pie__copyright">
          © Artesanal Perú. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  </div>`
}

// Equivalente a components/whatsapp-badge.tsx
export function whatsappFlotanteHTML(numeroWhatsapp) {
  return `
  <a href="https://wa.me/${numeroWhatsapp}" target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp" class="whatsapp-flotante">
    ${Iconos.whatsapp()}
  </a>`
}
