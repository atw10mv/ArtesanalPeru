import { Iconos } from './iconos.js'
import { enlacePedidoWhatsapp } from './datos.js'

// Equivalente a components/product-card.tsx
// El nombre del producto es clickeable y dispara exactamente la misma
// acción que el botón "Ver Detalles" (data-accion + data-id compartidos).
export function tarjetaProductoHTML(producto, accion = 'ver-detalles') {
  return `
  <article class="tarjeta-producto">
    <div class="tarjeta-producto__imagen-wrap">
      <img src="${producto.imagen || 'images/placeholder.svg'}" alt="${producto.nombre}" loading="lazy" />
    </div>
    <div class="tarjeta-producto__cuerpo">
      <div class="tarjeta-producto__titulo-fila">
        <span class="tarjeta-producto__icono-hoja">${Iconos.hoja()}</span>
        <h3 class="tarjeta-producto__nombre-h3">
          <button type="button" data-accion="${accion}" data-id="${producto.id}" class="tarjeta-producto__nombre-boton">
            ${producto.nombre}
          </button>
        </h3>
      </div>
      <p class="tarjeta-producto__descripcion">
        ${producto.descripcion}
      </p>
      <p class="tarjeta-producto__eslogan">
        ${producto.eslogan}
      </p>
      <div class="tarjeta-producto__pie">
        <span class="tarjeta-producto__precio">
          S/ ${producto.precio.toFixed(2)}
        </span>
        <button type="button" data-accion="${accion}" data-id="${producto.id}" class="tarjeta-producto__boton-detalles">
          Ver Detalles
        </button>
      </div>
    </div>
  </article>`
}

// Equivalente a components/carousel.tsx
export function carruselHTML(idRiel, htmlItems) {
  return `
  <div class="carrusel">
    <button type="button" aria-label="Anterior" data-accion="carrusel-anterior" data-objetivo="${idRiel}" class="carrusel__flecha carrusel__flecha--anterior">
      ${Iconos.chevronIzquierda()}
    </button>
    <button type="button" aria-label="Siguiente" data-accion="carrusel-siguiente" data-objetivo="${idRiel}" class="carrusel__flecha carrusel__flecha--siguiente">
      ${Iconos.chevronDerecha()}
    </button>
    <div id="${idRiel}" class="carrusel__riel sin-scrollbar">
      ${htmlItems}
    </div>
  </div>`
}

// Resultados de búsqueda en vivo (header)
export function resultadosBusquedaHTML(coincidencias) {
  if (coincidencias.length === 0) {
    return `<p class="resultado-busqueda__vacio">No se encontraron productos.</p>`
  }
  return coincidencias.map((p) => `
    <button type="button" data-accion="ver-detalles" data-id="${p.id}" class="resultado-busqueda">
      <span class="resultado-busqueda__imagen-wrap">
        <img src="${p.imagen || 'images/placeholder.svg'}" alt="" />
      </span>
      <span class="resultado-busqueda__texto">
        <span class="resultado-busqueda__nombre">${p.nombre}</span>
        <span class="resultado-busqueda__precio">S/ ${p.precio.toFixed(2)}</span>
      </span>
    </button>`).join('')
}

// Equivalente a components/pages/product-detail.tsx
// estado = { indicePresentacion }
export function detalleProductoHTML(producto, estado, accionVolver, numeroWhatsapp) {
  const presentacion = producto.presentaciones[estado.indicePresentacion]

  // Asigna la imagen de la presentación seleccionada; si no existe, busca en producto.imagen o producto.galeria
  const imagenPrincipal = presentacion?.imagen || producto.imagen || (producto.galeria && producto.galeria[0]) || 'images/placeholder.svg'

  return `
  <div class="detalle-producto">
    <div class="detalle-producto__contenedor">
      <button type="button" data-accion="${accionVolver}" class="detalle-producto__volver">
        ${Iconos.flechaIzquierda()}
        Volver
      </button>

      <div class="detalle-producto__grid">
        <div>
          <div class="detalle-producto__imagen-wrap">
            <img id="detalle-producto-imagen-principal" src="${imagenPrincipal}" alt="${producto.nombre}" />
          </div>
        </div>

        <div class="detalle-producto__info">
          <span class="detalle-producto__eslogan">${producto.eslogan}</span>
          <h1 class="detalle-producto__titulo">
            ${producto.nombre}
          </h1>
          <p class="detalle-producto__descripcion">${producto.descripcion}</p>

          <ul class="detalle-producto__beneficios">
            ${producto.beneficios.map((b) => `
              <li class="detalle-producto__beneficio-item">
                <span class="detalle-producto__beneficio-check">
                  ${Iconos.marca()}
                </span>
                ${b}
              </li>`).join('')}
          </ul>

          <div class="detalle-producto__panel">
            <span class="detalle-producto__panel-label">Presentación</span>

            <div class="detalle-producto__presentaciones">
              ${producto.presentaciones.map((p, i) => `
                <button type="button" data-accion="seleccionar-presentacion" data-indice="${i}"
                  class="detalle-producto__presentacion-boton${i === estado.indicePresentacion ? ' detalle-producto__presentacion-boton--activo' : ''}">
                  ${p.etiqueta} - S/ ${p.precio.toFixed(2)}
                </button>`).join('')}
            </div>

            <div class="detalle-producto__precio-fila">
              <span class="detalle-producto__panel-label">Precio</span>
              <span id="detalle-producto-precio" class="detalle-producto__precio">
                S/ ${presentacion.precio.toFixed(2)}
              </span>
            </div>

            <a id="detalle-producto-whatsapp" href="${enlacePedidoWhatsapp(producto.nombre, presentacion.etiqueta, presentacion.precio, numeroWhatsapp)}"
              target="_blank" rel="noopener noreferrer" class="detalle-producto__whatsapp">
              ${Iconos.whatsapp()}
              Pedir por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>`
}
