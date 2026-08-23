import { Iconos } from './iconos.js'
import { tarjetaProductoHTML, carruselHTML, detalleProductoHTML } from './componentes.js'
import { porCategoria, obtenerProducto } from './datos.js'

// ============================================================
// INICIO — equivalente a components/pages/inicio.tsx
// ============================================================
export function paginaInicioHTML(datos, ui) {
  const { bannerInicio, masVendidos, productos, testimonios } = datos
  const { indiceHero, indiceTestimonio } = ui

  const slidesHtml = bannerInicio.map((slide, idx) => `
    <div class="hero__slide">
      <div class="hero__slide-imagen-wrap">
        <img src="${slide.imagen || 'images/placeholder.svg'}" alt="${slide.titulo}" ${idx === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} />
        <div class="hero__slide-overlay"></div>
      </div>

      <div class="hero__slide-contenido-wrap">
        <div class="hero__slide-contenido-interior">
          <div class="hero__slide-texto">
            <span class="hero__eyebrow">
              ${slide.etiqueta}
            </span>
            <h1 class="hero__titulo">
              ${slide.titulo}
            </h1>
            <p class="hero__texto">
              ${slide.texto}
            </p>
            <button type="button" data-accion="hero-cta" data-pagina="${slide.pagina}" data-externo="${slide.esExterno}" class="hero__cta">
              ${slide.textoBoton}
              ${Iconos.flechaDerecha()}
            </button>
          </div>
        </div>
      </div>
    </div>`).join('')

  const dotsHtml = bannerInicio.map((_, idx) => `
    <button type="button" aria-label="Ir al slide ${idx + 1}" data-accion="hero-punto" data-indice="${idx}"
      class="hero__punto${idx === indiceHero ? ' hero__punto--activo' : ''}"></button>`).join('')

  const tarjetasMasVendidos = masVendidos.map((id) => {
    const p = obtenerProducto(productos, id)
    return p ? tarjetaProductoHTML(p) : ''
  }).join('')

  const transformTestimonios = transformacionTestimonios(indiceTestimonio)
  const tarjetasTestimonios = testimonios.map((t) => `
    <figure class="testimonio-tarjeta">
      <span aria-hidden="true" class="testimonio-tarjeta__comillas">&ldquo;</span>
      <blockquote class="testimonio-tarjeta__frase">${t.frase}</blockquote>
      <figcaption class="testimonio-tarjeta__autor">${t.autor}</figcaption>
    </figure>`).join('')

  return `
  <div class="pagina-inicio">
    <section id="hero-carrusel" class="hero">
      <div id="hero-carrusel-pista" class="hero__pista" style="transform: translateX(-${indiceHero * 100}%)">
        ${slidesHtml}
      </div>

      <button type="button" aria-label="Anterior" data-accion="hero-anterior" class="hero__flecha hero__flecha--anterior">
        ${Iconos.chevronIzquierda()}
      </button>
      <button type="button" aria-label="Siguiente" data-accion="hero-siguiente" class="hero__flecha hero__flecha--siguiente">
        ${Iconos.chevronDerecha()}
      </button>

      <div class="hero__puntos-envoltorio">
        <div id="hero-carrusel-puntos" class="hero__puntos">
          ${dotsHtml}
        </div>
      </div>
    </section>

    <section class="mas-vendidos">
      <div class="contenedor">
        <div class="mas-vendidos__encabezado">
          <div>
            <span class="mas-vendidos__eyebrow">FAVORITOS</span>
            <h2 class="mas-vendidos__titulo">
              Los Más Vendidos
            </h2>
          </div>
          <button type="button" data-accion="navegar" data-pagina="catalogo" class="mas-vendidos__ver-mas">
            Ver más ${Iconos.flechaDerecha()}
          </button>
        </div>

        ${carruselHTML('carrusel-masvendidos', tarjetasMasVendidos)}
      </div>
    </section>

    <section id="testimonios" class="testimonios-seccion">
      <div class="testimonios-seccion__fondo">
        <div class="testimonios-seccion__fondo-imagen-wrap">
          <img src="https://i.pinimg.com/1200x/53/94/8b/53948b48635da258f8e8e58dc9038dbc.jpg" alt="Fondo Vacas y Naturaleza" loading="lazy" />
          <div class="testimonios-seccion__fondo-overlay"></div>
        </div>
        <div class="testimonios-seccion__fondo-overlay-movil"></div>
      </div>

      <div class="testimonios-seccion__contenido">
        <div class="testimonios-seccion__encabezado">
          <span class="testimonios-seccion__eyebrow">
            COMUNIDAD
          </span>
          <h2 class="testimonios-seccion__titulo">
            Testimonios de nuestros clientes
          </h2>
        </div>

        <div class="testimonios-carrusel">
          <button type="button" data-accion="testimonio-anterior" aria-label="Testimonio anterior" class="testimonios-carrusel__flecha testimonios-carrusel__flecha--anterior">
            ${Iconos.chevronIzquierda()}
          </button>
          <button type="button" data-accion="testimonio-siguiente" aria-label="Siguiente testimonio" class="testimonios-carrusel__flecha testimonios-carrusel__flecha--siguiente">
            ${Iconos.chevronDerecha()}
          </button>

          <div class="testimonios-carrusel__scroll sin-scrollbar">
            <div id="testimonios-pista" class="testimonios-carrusel__pista" style="transform: ${transformTestimonios}">
              ${tarjetasTestimonios}
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="pagina-inicio__espaciador"></div>
  </div>`
}

export function transformacionTestimonios(indiceTestimonio) {
  if (typeof window !== 'undefined' && window.innerWidth >= 768) {
    return `translateX(calc(-${indiceTestimonio * 100}% - ${indiceTestimonio * 16}px))`
  }
  return 'none'
}


// ============================================================
// NOSOTROS — equivalente a components/pages/nosotros.tsx
// ============================================================
export function paginaNosotrosHTML(datos) {
  const insigniasHtml = datos.insignias.map(({ icono, titulo, texto }) => `
    <div tabindex="0" class="insignia">
      <div class="insignia__fondo"></div>

      <div class="insignia__frontal">
        <span class="insignia__icono-circulo">
          ${Iconos[icono]()}
        </span>
        <h3 class="insignia__titulo">
          ${titulo}
        </h3>
      </div>

      <div class="insignia__reverso">
        <p class="insignia__reverso-texto">
          ${texto}
        </p>
      </div>
    </div>`).join('')

  return `
  <div class="pagina-nosotros">
    <section class="nosotros-hero">
      <div class="nosotros-hero__fondo">
        <img src="https://i.pinimg.com/1200x/1d/08/39/1d0839330d3af13becf4e8ddf25b42a9.jpg" alt="Fondo Acuarela Historia" />
        <div class="nosotros-hero__fondo-overlay"></div>
      </div>

      <div class="nosotros-hero__contenido">
        <div class="nosotros-hero__interior">
          <span class="nosotros-hero__eyebrow">NUESTRA HISTORIA</span>
          <h1 class="nosotros-hero__titulo">
            Nutrición que transforma vidas
          </h1>
          <p class="nosotros-hero__texto">
            Nacimos de la convicción de que una buena alimentación y el apoyo a la comunidad pueden ir de la mano. Por eso, elaboramos productos 100 % naturales y trabajamos para impulsar el crecimiento de mujeres y madres emprendedoras, contribuyendo al bienestar de las familias andinas.
          </p>
        </div>
      </div>
    </section>

    <div class="nosotros-grid-contenedor">
      <div class="nosotros-grid">

        <div class="nosotros-imagen">
          <img src="images/nosotros-2.png" alt="Producción artesanal" loading="lazy" />
        </div>

        <div class="nosotros-tarjeta-texto">
          <h2 class="nosotros-tarjeta-texto__titulo">¿Quiénes somos?</h2>
          <p class="nosotros-tarjeta-texto__texto">
            Somos Artesanal Perú: Lácteos y Conservas, un emprendimiento orgullosamente lambayecano dedicado a la elaboración de alimentos artesanales, naturales y saludables.
          </p>
        </div>

        <div class="nosotros-tarjeta-texto">
          <h2 class="nosotros-tarjeta-texto__titulo">¿Cómo nació?</h2>
          <p class="nosotros-tarjeta-texto__texto">
            Nació por iniciativa de una ingeniera agroindustrial y su padre. La idea surgió de la necesidad de ofrecer una alternativa saludable para su hijo con asma.
          </p>
        </div>

        <div class="nosotros-imagen">
          <img src="images/nosotros-1.png" alt="Mermeladas artesanales" loading="lazy" />
        </div>

        <div class="nosotros-destacado-wrap">
          <div class="nosotros-destacado">
            <div class="nosotros-destacado__encabezado">
              ${Iconos.destellos()}
              <h2 class="nosotros-destacado__titulo">
                Comprometidos con el empoderamiento femenino
              </h2>
            </div>
            <p class="nosotros-destacado__texto">
              &ldquo;La empresa tiene un enfoque de género, ya que la mayoría de sus colaboradoras son mujeres, especialmente madres que enfrentan dificultades para acceder a oportunidades laborales. Además, gracias al capital semilla otorgado por una ONG alemana, adquirió una fermentadora semiindustrial que permitirá desarrollar un proyecto de maquila social para apoyar a otras mujeres productoras de yogur, fortaleciendo sus emprendimientos y reduciendo las pérdidas durante el proceso de fermentación.&rdquo;
            </p>
          </div>
        </div>

        <div class="nosotros-banner-ancho-wrap">
          <div class="nosotros-banner-ancho">
            <img src="images/nosotros-3.png" alt="Comunidad Artesanal Perú" loading="lazy" />
          </div>
        </div>

      </div>
    </div>

    <section class="nosotros-impacto">
      <div class="nosotros-impacto__contenido">

        <div class="nosotros-impacto__divisor-fila">
          <div class="nosotros-impacto__linea"></div>
          <h2 class="nosotros-impacto__titulo">
            NUESTRO IMPACTO
          </h2>
          <div class="nosotros-impacto__linea"></div>
        </div>

        <div class="nosotros-impacto__grid">
          ${insigniasHtml}
        </div>
      </div>
    </section>
  </div>`
}

// ============================================================
// CATÁLOGO — equivalente a components/pages/catalogo.tsx
// ============================================================
export function paginaCatalogoHTML(datos) {
  const { categorias, productos } = datos

  const pildoras = categorias.map((c) => `
    <button type="button" data-accion="desplazar-a" data-objetivo="${c.id}" class="categoria-pildora categoria-pildora--${c.categoria}">
      ${Iconos[c.icono]()}
      ${c.tituloCorto}
    </button>`).join('')

  const secciones = categorias.map((s) => {
    const items = porCategoria(productos, s.categoria)
    const tarjetasHtml = items.map((p) => tarjetaProductoHTML(p)).join('')
    const proximamente = s.esHelado
      ? `<span class="catalogo-seccion__proximamente">Próximamente</span>`
      : ''
    return `
    <section id="${s.id}" class="catalogo-seccion">
      <div class="catalogo-seccion__encabezado">
        <div class="catalogo-seccion__titulo-fila">
          <h2 class="catalogo-seccion__titulo">${s.titulo}</h2>
          ${proximamente}
        </div>
      </div>
      <p class="catalogo-seccion__descripcion">${s.descripcion}</p>
      ${carruselHTML(`carrusel-${s.id}`, tarjetasHtml)}
    </section>`
  }).join('')

  return `
  <div class="pagina-catalogo">
    <section class="catalogo-hero">
      <div class="catalogo-hero__fondo">
        <img src="https://i.pinimg.com/1200x/1d/08/39/1d0839330d3af13becf4e8ddf25b42a9.jpg" alt="Fondo Acuarela Catálogo" />
        <div class="catalogo-hero__fondo-overlay"></div>
      </div>

      <div class="catalogo-hero__contenido">
        <header>
          <h1 class="catalogo-hero__titulo">
            Conoce Nuestro Catálogo
          </h1>
        </header>

        <p class="catalogo-hero__texto">
          Descubre nuestra variedad de yogures, kéfir, mermeladas y la línea de helados Vivo Verde, elaborados artesanalmente con ingredientes 100 % naturales, sin conservantes ni aditivos artificiales.
        </p>
      </div>
    </section>

    <section class="catalogo-categorias">
      <div class="catalogo-categorias__titulo-wrap">
        <h2 class="catalogo-categorias__titulo">
          Categorías
        </h2>
      </div>

      <div class="catalogo-categorias__pildoras">
        ${pildoras}
      </div>
    </section>

    <div class="catalogo-secciones-contenedor">
      <div>
        ${secciones}
      </div>
    </div>
  </div>`
}

// ============================================================
// COMUNIDAD — equivalente a components/pages/comunidad.tsx
// ============================================================
export function paginaComunidadHTML(datos) {
  const { beneficios, preguntasFrecuentes, canalWhatsapp } = datos

  const beneficiosHtml = beneficios.map((b) => `
    <li class="comunidad-beneficio">
      <span class="comunidad-beneficio__check">
        ${Iconos.marca()}
      </span>
      <span class="comunidad-beneficio__texto">${b}</span>
    </li>`).join('')

  const preguntasHtml = preguntasFrecuentes.map((f, idx) => `
    <div class="pregunta" data-item-pregunta data-indice="${idx}">
      <button type="button" data-accion="alternar-pregunta" data-indice="${idx}" aria-expanded="false" class="pregunta__boton">
        <span class="pregunta__texto">${f.pregunta}</span>
        <span data-icono-pregunta class="pregunta__icono">${Iconos.mas()}</span>
      </button>
      <div data-panel-pregunta class="pregunta__panel">
        <div class="pregunta__panel-interior">
          <p class="pregunta__respuesta">
            ${f.respuesta}
          </p>
        </div>
      </div>
    </div>`).join('')

  return `
  <div class="pagina-comunidad">
    <section class="comunidad-hero">
      <div class="comunidad-hero__fondo">
        <img src="https://i.pinimg.com/1200x/1d/08/39/1d0839330d3af13becf4e8ddf25b42a9.jpg" alt="Fondo Comunidad" />
        <div class="comunidad-hero__fondo-overlay"></div>
      </div>

      <div class="comunidad-hero__contenido">
        <div class="comunidad-tarjeta">
          <span class="comunidad-tarjeta__eyebrow">ÚNETE</span>
          <h1 class="comunidad-tarjeta__titulo">
            Comunidad
          </h1>
          <p class="comunidad-tarjeta__texto">
            Forma parte de una comunidad que celebra la comida real y el consumo con propósito.
          </p>

          <ul class="comunidad-beneficios">
            ${beneficiosHtml}
          </ul>

          <a href="${canalWhatsapp}" target="_blank" rel="noopener noreferrer" class="comunidad-tarjeta__whatsapp">
            ${Iconos.whatsapp()}
            Unirme al canal de WhatsApp
          </a>
        </div>
      </div>
    </section>

    <section class="comunidad-faq">
      <div class="comunidad-faq__encabezado">
        <h2 class="comunidad-faq__titulo">
          Preguntas Frecuentes
        </h2>
      </div>
      <div class="comunidad-faq__lista">
        ${preguntasHtml}
      </div>
    </section>
  </div>`
}

// ============================================================
// VIVO VERDE — equivalente a components/pages/vivo-verde.tsx
// ============================================================
export function paginaVivoVerdeHTML(datos, vv) {
  const helados = porCategoria(datos.productos, 'helados')

  if (vv.idDetalle) {
    const producto = obtenerProducto(datos.productos, vv.idDetalle)
    if (!producto) return ''
    return `<div class="pagina-vivoverde">
      ${detalleProductoHTML(producto, vv, 'volver-detalle-vv', datos.numeroWhatsapp)}
    </div>`
  }

  const tarjetasHtml = helados.map((p) => tarjetaProductoHTML(p, 'ver-detalles-vv')).join('')

  return `
  <div class="pagina-vivoverde">
    <section class="vivoverde-banner">
      <div class="vivoverde-banner__imagen-wrap">
        <img src="images/vivo-verde-banner.png" alt="Helados artesanales Vivo Verde con fruta natural" />
        <div class="vivoverde-banner__overlay"></div>
      </div>
      <div class="vivoverde-banner__contenido">
        <span class="vivoverde-banner__eyebrow">
          LÍNEA EXCLUSIVA VIVO VERDE
        </span>
        <h1 class="vivoverde-banner__titulo">
          Vivo Verde
        </h1>
        <p class="vivoverde-banner__texto">
          Vivo Verde nace de una idea simple y radical: el placer de un helado no tiene por qué
          reñir con el bienestar. Elaboramos cada lote con pulpa de fruta peruana de temporada,
          sin lácteos añadidos, sin azúcar refinada y sin aditivos artificiales. Es una línea
          pensada para quienes eligen comida real, celebran lo natural y quieren disfrutar sin
          culpas. Frescura andina, frutas con historia y un compromiso firme con la salud de
          nuestra comunidad y de la tierra que nos alimenta.
        </p>
      </div>
    </section>

    <section class="vivoverde-helados">
      <div class="vivoverde-helados__contenido">
        <div class="vivoverde-helados__encabezado">
          <h2 class="vivoverde-helados__titulo">
            Nuestros Helados
          </h2>
          <p class="vivoverde-helados__subtitulo">
            A base de fruta real. Veganos y sin azúcar refinada.
          </p>
        </div>
        ${carruselHTML('carrusel-vivoverde', tarjetasHtml)}
      </div>
    </section>
  </div>`
}

// ============================================================
// NOTICIAS — equivalente a components/pages/noticias.tsx
// El título de cada noticia es clickeable y dispara la misma
// acción que el botón "Leer" (tarea 5).
// ============================================================
function formatearFecha(fechaStr, { mes = 'long' } = {}) {
  const d = new Date(fechaStr + 'T00:00:00')
  return d.toLocaleDateString('es-PE', { year: 'numeric', month: mes, day: 'numeric' })
}

export function paginaNoticiasHTML(datos, noticiaSeleccionada) {
  const noticias = datos.noticias

  if (noticiaSeleccionada) {
    const post = noticias.find((p) => p.id === noticiaSeleccionada)
    if (!post) return ''
    return `
    <div class="pagina-noticia-detalle">
      <section class="noticia-detalle-hero">
        <div class="noticia-detalle-hero__fondo">
          <img src="https://i.pinimg.com/1200x/1d/08/39/1d0839330d3af13becf4e8ddf25b42a9.jpg" alt="Fondo Acuarela Detalle" />
          <div class="noticia-detalle-hero__fondo-overlay"></div>
        </div>

        <div class="noticia-detalle-hero__contenido">
          <div class="noticia-detalle-hero__interior">
            <button type="button" data-accion="volver-noticias" class="noticia-detalle__volver">
              ${Iconos.flechaIzquierda()}
              Regresar al listado
            </button>

            <div class="noticia-detalle__meta-fila">
              <span class="noticia-detalle__categoria">
                ${post.categoria}
              </span>
              <div class="noticia-detalle__fecha">
                ${Iconos.calendario()}
                <time datetime="${post.fecha}">${formatearFecha(post.fecha)}</time>
              </div>
            </div>

            <h1 class="noticia-detalle__titulo">
              ${post.titulo}
            </h1>
          </div>
        </div>
      </section>

      <section class="noticia-detalle-imagen-seccion">
        <div class="noticia-detalle-imagen-wrap">
          <img src="${post.imagen}" alt="${post.titulo}" />
        </div>
      </section>

      <section class="noticia-detalle-cuerpo-seccion">
        <div class="noticia-detalle-cuerpo">
          <article class="noticia-detalle__articulo">
            ${post.contenido.map((p) => `<p>${p}</p>`).join('')}
          </article>

          <div class="noticia-detalle__referencia">
            <span class="noticia-detalle__referencia-titulo">Referencia Indexada:</span>
            <span class="noticia-detalle__referencia-fuente">${post.fuente}</span>
          </div>
        </div>
      </section>
    </div>`
  }

  const tarjetasHtml = noticias.map((noticia) => `
    <article class="noticia-tarjeta">
      <div class="noticia-tarjeta__imagen-wrap">
        <img src="${noticia.imagen}" alt="${noticia.titulo}" loading="lazy" />
      </div>

      <div class="noticia-tarjeta__cuerpo">
        <span class="noticia-tarjeta__categoria">
          ${noticia.categoria}
        </span>

        <h3 class="noticia-tarjeta__titulo-h3">
          <button type="button" data-accion="abrir-noticia" data-id="${noticia.id}" class="noticia-tarjeta__titulo-boton">
            ${noticia.titulo}
          </button>
        </h3>

        <p class="noticia-tarjeta__resumen">
          ${noticia.resumen}
        </p>

        <div class="noticia-tarjeta__pie">
          <span class="noticia-tarjeta__fecha">
            ${formatearFecha(noticia.fecha, { mes: 'short' })}
          </span>

          <button type="button" data-accion="abrir-noticia" data-id="${noticia.id}" class="noticia-tarjeta__leer"
            aria-label="Leer artículo completo sobre ${noticia.titulo}">
            <span>Leer</span>
            ${Iconos.flechaDerecha()}
          </button>
        </div>
      </div>
    </article>`).join('')

  return `
  <div class="pagina-noticias">
    <section class="noticias-hero">
      <div class="noticias-hero__fondo">
        <img src="https://i.pinimg.com/1200x/1d/08/39/1d0839330d3af13becf4e8ddf25b42a9.jpg" alt="Fondo Acuarela Noticias" />
        <div class="noticias-hero__fondo-overlay"></div>
      </div>

      <div class="noticias-hero__contenido">
        <div class="noticias-hero__interior">
          <span class="noticias-hero__eyebrow">
            BIOTECNOLOGÍA Y NUTRICIÓN
          </span>
          <h1 class="noticias-hero__titulo">
            Noticias y Novedades
          </h1>
          <p class="noticias-hero__texto">
            Explora los fundamentos técnicos y de control de calidad detrás de nuestros procesos. Compartimos estudios científicos, análisis de laboratorio y avances en la optimización de alimentos artesanales 100% naturales.
          </p>
        </div>
      </div>
    </section>

    <section class="noticias-grid-seccion">
      <div class="noticias-grid-contenedor">
        <div class="noticias-grid">
          ${tarjetasHtml}
        </div>
      </div>
    </section>
  </div>`
}
