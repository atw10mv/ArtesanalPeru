import { cargarDatosApp, enlacePedidoWhatsapp, obtenerProducto } from './datos.js'
import { pieHTML, whatsappFlotanteHTML, menuMovilHTML } from './layout.js'
import { detalleProductoHTML, resultadosBusquedaHTML } from './componentes.js'
import {
  paginaInicioHTML,
  paginaNosotrosHTML,
  paginaCatalogoHTML,
  paginaComunidadHTML,
  paginaVivoVerdeHTML,
  paginaNoticiasHTML,
  transformacionTestimonios,
} from './paginas.js'

let DATOS = null

const estado = {
  pagina: 'inicio',
  idDetalle: null,
  menuMovilAbierto: false,
  hero: { indice: 0, idTemporizador: null },
  testimonios: { indice: 0 },
  vivoVerde: { idDetalle: null, indicePresentacion: 0 },
  noticias: { seleccionada: null },
  detalleProducto: { indicePresentacion: 0 },
}

const elementos = {}

function desplazarArribaSuave() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// ------------------------------------------------------------
// RENDER
// ------------------------------------------------------------
function actualizarEstadoNavActivo(pagina) {
  document.querySelectorAll('[data-enlace-nav]').forEach((btn) => {
    const activo = btn.dataset.pagina === pagina
    btn.className = `header__nav-link${activo ? ' header__nav-link--activo' : ''}`
  })
}

function renderizarPrincipal() {
  detenerTemporizadorHero()

  if (estado.idDetalle) {
    const producto = obtenerProducto(DATOS.productos, estado.idDetalle)
    elementos.principal.innerHTML = producto ? detalleProductoHTML(producto, estado.detalleProducto, 'volver-detalle', DATOS.numeroWhatsapp) : ''
    return
  }

  switch (estado.pagina) {
    case 'inicio':
      estado.hero.indice = 0
      estado.testimonios.indice = 0
      elementos.principal.innerHTML = paginaInicioHTML(DATOS, { indiceHero: estado.hero.indice, indiceTestimonio: estado.testimonios.indice })
      vincularInteraccionesHero()
      iniciarTemporizadorHero()
      break
    case 'nosotros':
      elementos.principal.innerHTML = paginaNosotrosHTML(DATOS)
      break
    case 'catalogo':
      elementos.principal.innerHTML = paginaCatalogoHTML(DATOS)
      break
    case 'comunidad':
      elementos.principal.innerHTML = paginaComunidadHTML(DATOS)
      break
    case 'vivoverde':
      elementos.principal.innerHTML = paginaVivoVerdeHTML(DATOS, estado.vivoVerde)
      break
    case 'noticias':
      elementos.principal.innerHTML = paginaNoticiasHTML(DATOS, estado.noticias.seleccionada)
      break
    default:
      elementos.principal.innerHTML = ''
  }
}

function renderizarPieYWhatsapp() {
  elementos.pie.innerHTML = pieHTML({ pie: DATOS.pie })
  elementos.whatsapp.innerHTML = whatsappFlotanteHTML(DATOS.numeroWhatsapp)
}

// ------------------------------------------------------------
// NAVEGACIÓN
// ------------------------------------------------------------
function navegar(pagina) {
  estado.idDetalle = null
  estado.menuMovilAbierto = false
  estado.pagina = pagina
  cerrarMenu()
  actualizarEstadoNavActivo(pagina)
  desplazarArribaSuave()
  renderizarPrincipal()
}

function verDetalles(id) {
  estado.idDetalle = id
  estado.detalleProducto = { indicePresentacion: 0 }
  cerrarMenu()
  limpiarCamposBusqueda()
  desplazarArribaSuave()
  renderizarPrincipal()
}

function volverDeDetalle() {
  estado.idDetalle = null
  desplazarArribaSuave()
  renderizarPrincipal()
}

function manejarCtaHero(valorPagina, esExterno) {
  if (esExterno) {
    window.open(valorPagina, '_blank', 'noopener,noreferrer')
    return
  }
  if (valorPagina.includes('#')) {
    const [pagina, idAncla] = valorPagina.split('#')
    navegar(pagina)
    setTimeout(() => {
      const el = document.getElementById(idAncla)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 120)
    return
  }
  navegar(valorPagina)
}

// ------------------------------------------------------------
// MENÚ MÓVIL (se inserta/elimina del DOM para conservar la animación)
// ------------------------------------------------------------
function abrirMenu() {
  estado.menuMovilAbierto = true
  elementos.menuMovil.innerHTML = menuMovilHTML(estado.pagina)
}

function cerrarMenu() {
  estado.menuMovilAbierto = false
  limpiarCamposBusqueda()
  elementos.menuMovil.innerHTML = ''
}

// ------------------------------------------------------------
// HERO SLIDER (Inicio)
// ------------------------------------------------------------
function totalSlidesHero() {
  return DATOS.bannerInicio.length
}

function actualizarHeroDom() {
  const pista = document.getElementById('hero-carrusel-pista')
  if (pista) pista.style.transform = `translateX(-${estado.hero.indice * 100}%)`

  const contenedorPuntos = document.getElementById('hero-carrusel-puntos')
  if (contenedorPuntos) {
    Array.from(contenedorPuntos.children).forEach((punto, idx) => {
      punto.className = `hero__punto${idx === estado.hero.indice ? ' hero__punto--activo' : ''}`
    })
  }
}

function heroAnterior() {
  estado.hero.indice = (estado.hero.indice - 1 + totalSlidesHero()) % totalSlidesHero()
  actualizarHeroDom()
  reiniciarTemporizadorHero()
}

function heroSiguiente() {
  estado.hero.indice = (estado.hero.indice + 1) % totalSlidesHero()
  actualizarHeroDom()
  reiniciarTemporizadorHero()
}

function heroIrA(idx) {
  estado.hero.indice = idx
  actualizarHeroDom()
  reiniciarTemporizadorHero()
}

function iniciarTemporizadorHero() {
  estado.hero.idTemporizador = window.setInterval(() => {
    estado.hero.indice = (estado.hero.indice + 1) % totalSlidesHero()
    actualizarHeroDom()
  }, 8000)
}

function detenerTemporizadorHero() {
  if (estado.hero.idTemporizador) {
    window.clearInterval(estado.hero.idTemporizador)
    estado.hero.idTemporizador = null
  }
}

function reiniciarTemporizadorHero() {
  detenerTemporizadorHero()
  iniciarTemporizadorHero()
}

let inicioToqueX = null
let finToqueX = null

function vincularInteraccionesHero() {
  const seccionHero = document.getElementById('hero-carrusel')
  if (!seccionHero) return

  seccionHero.addEventListener('touchstart', (e) => {
    inicioToqueX = e.targetTouches[0].clientX
  })
  seccionHero.addEventListener('touchmove', (e) => {
    finToqueX = e.targetTouches[0].clientX
  })
  seccionHero.addEventListener('touchend', () => {
    if (inicioToqueX === null || finToqueX === null) return
    const distancia = inicioToqueX - finToqueX
    if (distancia > 50) heroSiguiente()
    else if (distancia < -50) heroAnterior()
    inicioToqueX = null
    finToqueX = null
  })
}

// ------------------------------------------------------------
// TESTIMONIOS (Inicio) — 3 testimonios visibles por página;
// la cantidad de páginas se calcula dinámicamente según el total
// de testimonios (Math.ceil(total / 3)), nunca un número fijo.
// ------------------------------------------------------------
const TESTIMONIOS_POR_PAGINA = 3

function totalPaginasTestimonios() {
  return Math.max(1, Math.ceil(DATOS.testimonios.length / TESTIMONIOS_POR_PAGINA))
}

function actualizarTestimoniosDom() {
  const pista = document.getElementById('testimonios-pista')
  if (pista) pista.style.transform = transformacionTestimonios(estado.testimonios.indice)
}

function testimonioAnterior() {
  estado.testimonios.indice = Math.max(0, estado.testimonios.indice - 1)
  actualizarTestimoniosDom()
}

function testimonioSiguiente() {
  const ultimaPagina = totalPaginasTestimonios() - 1
  estado.testimonios.indice = Math.min(ultimaPagina, estado.testimonios.indice + 1)
  actualizarTestimoniosDom()
}

// ------------------------------------------------------------
// DETALLE DE PRODUCTO (presentación) — nivel superior y Vivo Verde
// ------------------------------------------------------------
function contextoDetalleActual() {
  if (estado.idDetalle) {
    return { producto: obtenerProducto(DATOS.productos, estado.idDetalle), estadoDetalle: estado.detalleProducto }
  }
  if (estado.pagina === 'vivoverde' && estado.vivoVerde.idDetalle) {
    return { producto: obtenerProducto(DATOS.productos, estado.vivoVerde.idDetalle), estadoDetalle: estado.vivoVerde }
  }
  return null
}

function actualizarDetalleProductoDom() {
  const ctx = contextoDetalleActual()
  if (!ctx || !ctx.producto) return
  const { producto, estadoDetalle } = ctx
  const presentacion = producto.presentaciones[estadoDetalle.indicePresentacion]

  const imagenPrincipal = document.getElementById('detalle-producto-imagen-principal')
  if (imagenPrincipal) {
    imagenPrincipal.src = presentacion.imagen || producto.imagen || (producto.galeria && producto.galeria[0]) || 'images/placeholder.svg'
  }

  document.querySelectorAll('[data-accion="seleccionar-presentacion"]').forEach((btn) => {
    const i = Number(btn.dataset.indice)
    const p = producto.presentaciones[i]
    const activo = i === estadoDetalle.indicePresentacion
    btn.className = `detalle-producto__presentacion-boton${activo ? ' detalle-producto__presentacion-boton--activo' : ''}`
    btn.textContent = `${p.etiqueta} - S/ ${p.precio.toFixed(2)}`
  })

  const elPrecio = document.getElementById('detalle-producto-precio')
  if (elPrecio) elPrecio.textContent = `S/ ${presentacion.precio.toFixed(2)}`

  const enlaceWhatsapp = document.getElementById('detalle-producto-whatsapp')
  if (enlaceWhatsapp) {
    enlaceWhatsapp.href = enlacePedidoWhatsapp(producto.nombre, presentacion.etiqueta, presentacion.precio, DATOS.numeroWhatsapp)
  }
}

function seleccionarPresentacion(idx) {
  const ctx = contextoDetalleActual()
  if (!ctx) return
  ctx.estadoDetalle.indicePresentacion = idx
  actualizarDetalleProductoDom()
}

// ------------------------------------------------------------
// PREGUNTAS FRECUENTES (Comunidad) — alternado puramente visual
// ------------------------------------------------------------
function alternarPregunta(indice) {
  const item = document.querySelector(`[data-item-pregunta][data-indice="${indice}"]`)
  if (!item) return
  const boton = item.querySelector('[data-accion="alternar-pregunta"]')
  const panel = item.querySelector('[data-panel-pregunta]')
  const icono = item.querySelector('[data-icono-pregunta]')
  const estabaAbierta = boton.getAttribute('aria-expanded') === 'true'

  boton.setAttribute('aria-expanded', String(!estabaAbierta))
  panel.classList.toggle('pregunta__panel--abierto', !estabaAbierta)
  icono.classList.toggle('pregunta__icono--abierto', !estabaAbierta)
}

// ------------------------------------------------------------
// VIVO VERDE (detalle interno)
// ------------------------------------------------------------
function verDetallesVV(id) {
  estado.vivoVerde.idDetalle = id
  estado.vivoVerde.indicePresentacion = 0
  desplazarArribaSuave()
  renderizarPrincipal()
}

function volverVV() {
  estado.vivoVerde.idDetalle = null
  desplazarArribaSuave()
  renderizarPrincipal()
}

// ------------------------------------------------------------
// NOTICIAS
// ------------------------------------------------------------
function abrirNoticia(id) {
  estado.noticias.seleccionada = id
  desplazarArribaSuave()
  renderizarPrincipal()
}

function volverNoticias() {
  estado.noticias.seleccionada = null
  desplazarArribaSuave()
  renderizarPrincipal()
}

// ------------------------------------------------------------
// CARRUSELES / DESPLAZAMIENTO A CATEGORÍA
// ------------------------------------------------------------
function desplazarCarrusel(idObjetivo, direccion) {
  const riel = document.getElementById(idObjetivo)
  if (riel) riel.scrollBy({ left: direccion * 340, behavior: 'smooth' })
}

function desplazarHaciaId(idObjetivo) {
  const el = document.getElementById(idObjetivo)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

// ------------------------------------------------------------
// BÚSQUEDA (barra de escritorio y barra del menú móvil)
// ------------------------------------------------------------
const CAJAS_BUSQUEDA = [
  { idInput: 'busqueda-escritorio', idResultados: 'resultados-busqueda-escritorio' },
  { idInput: 'busqueda-movil', idResultados: 'resultados-busqueda-movil' },
]

function buscarProductos(texto) {
  const q = texto.trim().toLowerCase()
  if (!q) return []
  return DATOS.productos.filter((p) =>
    p.nombre.toLowerCase().includes(q) || (p.descripcion && p.descripcion.toLowerCase().includes(q)),
  )
}

function mostrarResultadosBusqueda(idResultados, texto) {
  const caja = document.getElementById(idResultados)
  if (!caja) return
  const coincidencias = buscarProductos(texto)
  if (!texto.trim()) {
    caja.classList.add('oculto')
    caja.innerHTML = ''
    return
  }
  caja.innerHTML = resultadosBusquedaHTML(coincidencias)
  caja.classList.remove('oculto')
}

function ocultarResultadosBusqueda() {
  CAJAS_BUSQUEDA.forEach(({ idResultados }) => {
    const caja = document.getElementById(idResultados)
    if (caja) {
      caja.classList.add('oculto')
      caja.innerHTML = ''
    }
  })
}

function limpiarCamposBusqueda() {
  CAJAS_BUSQUEDA.forEach(({ idInput }) => {
    const input = document.getElementById(idInput)
    if (input) input.value = ''
  })
  ocultarResultadosBusqueda()
}

function alEscribir(e) {
  const caja = CAJAS_BUSQUEDA.find((b) => b.idInput === e.target.id)
  if (!caja) return
  mostrarResultadosBusqueda(caja.idResultados, e.target.value)
}

function alClicDocumentoBusqueda(e) {
  const dentroDeBusqueda = e.target.closest('#busqueda-escritorio, #resultados-busqueda-escritorio, #busqueda-movil, #resultados-busqueda-movil')
  if (!dentroDeBusqueda) ocultarResultadosBusqueda()
}

// ------------------------------------------------------------
// DELEGACIÓN DE EVENTOS
// ------------------------------------------------------------
function alClic(e) {
  const el = e.target.closest('[data-accion]')
  if (!el) return
  const accion = el.dataset.accion

  switch (accion) {
    case 'navegar':
      navegar(el.dataset.pagina)
      break
    case 'ver-detalles':
      verDetalles(el.dataset.id)
      break
    case 'volver-detalle':
      volverDeDetalle()
      break
    case 'abrir-menu':
      abrirMenu()
      break
    case 'cerrar-menu':
      cerrarMenu()
      break
    case 'hero-anterior':
      heroAnterior()
      break
    case 'hero-siguiente':
      heroSiguiente()
      break
    case 'hero-punto':
      heroIrA(Number(el.dataset.indice))
      break
    case 'hero-cta':
      manejarCtaHero(el.dataset.pagina, el.dataset.externo === 'true')
      break
    case 'testimonio-anterior':
      testimonioAnterior()
      break
    case 'testimonio-siguiente':
      testimonioSiguiente()
      break
    case 'carrusel-anterior':
      desplazarCarrusel(el.dataset.objetivo, -1)
      break
    case 'carrusel-siguiente':
      desplazarCarrusel(el.dataset.objetivo, 1)
      break
    case 'desplazar-a':
      desplazarHaciaId(el.dataset.objetivo)
      break
    case 'alternar-pregunta':
      alternarPregunta(Number(el.dataset.indice))
      break
    case 'ver-detalles-vv':
      verDetallesVV(el.dataset.id)
      break
    case 'volver-detalle-vv':
      volverVV()
      break
    case 'seleccionar-presentacion':
      seleccionarPresentacion(Number(el.dataset.indice))
      break
    case 'abrir-noticia':
      abrirNoticia(el.dataset.id)
      break
    case 'volver-noticias':
      volverNoticias()
      break
  }
}

function alRedimensionar() {
  if (estado.pagina === 'inicio' && !estado.idDetalle) {
    actualizarTestimoniosDom()
  }
}

// ------------------------------------------------------------
// INICIO DE LA APP
// ------------------------------------------------------------
async function iniciar() {
  elementos.principal = document.getElementById('site-main')
  elementos.pie = document.getElementById('site-footer')
  elementos.whatsapp = document.getElementById('whatsapp-flotante')
  elementos.menuMovil = document.getElementById('contenedor-menu-movil')

  DATOS = await cargarDatosApp()

  actualizarEstadoNavActivo(estado.pagina)
  renderizarPrincipal()
  renderizarPieYWhatsapp()

  document.addEventListener('click', alClic)
  document.addEventListener('click', alClicDocumentoBusqueda)
  document.addEventListener('input', alEscribir)
  window.addEventListener('resize', alRedimensionar)
}

document.addEventListener('DOMContentLoaded', iniciar)
