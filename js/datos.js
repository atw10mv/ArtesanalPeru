// Carga de datos mediante fetch() nativo + archivos JSON estáticos.
// Sustituye cualquier llamada AJAX / backend: todos los datos de la
// aplicación (productos, testimonios, preguntas frecuentes, noticias, etc.)
// viven en /data/*.json y se cargan una sola vez al iniciar la app.

async function obtenerJSON(ruta) {
  const res = await fetch(ruta)
  if (!res.ok) {
    throw new Error(`No se pudo cargar ${ruta}: ${res.status}`)
  }
  return res.json()
}

let cache = null

export async function cargarDatosApp() {
  if (cache) return cache

  const [productosData, testimonios, bannerInicio, nosotros, catalogo, comunidad, pie, noticias] = await Promise.all([
    obtenerJSON('data/productos.json'),
    obtenerJSON('data/testimonios.json'),
    obtenerJSON('data/banner-inicio.json'),
    obtenerJSON('data/nosotros.json'),
    obtenerJSON('data/catalogo.json'),
    obtenerJSON('data/comunidad.json'),
    obtenerJSON('data/footer.json'),
    obtenerJSON('data/noticias.json'),
  ])

  cache = {
    productos: productosData.productos,
    masVendidos: productosData.masVendidos,
    testimonios,
    bannerInicio,
    insignias: nosotros.insignias,
    categorias: catalogo,
    beneficios: comunidad.beneficios,
    preguntasFrecuentes: comunidad.preguntasFrecuentes,
    pie,
    numeroWhatsapp: pie.numeroWhatsapp,
    canalWhatsapp: pie.canalWhatsapp,
    noticias,
  }

  return cache
}

export function enlacePedidoWhatsapp(nombreProducto, etiquetaPresentacion, precio, numeroWhatsapp) {
  const texto = encodeURIComponent(
    `¡Hola Artesanal Perú! Quiero pedir: ${nombreProducto} (${etiquetaPresentacion}) - S/ ${precio.toFixed(2)}`,
  )
  return `https://wa.me/${numeroWhatsapp}?text=${texto}`
}

export function porCategoria(productos, categoria) {
  return productos.filter((p) => p.categoria === categoria)
}

export function obtenerProducto(productos, id) {
  return productos.find((p) => p.id === id)
}
