/* ============================================================
   🎓 SEM13-GRUPO2: FUNCIONES BANCARIAS (T7-T12)
   Archivo: sem13-grupo2.js
   Cada tema es una función real del banco
   ============================================================ */

/* ============================================================
   🎓 T7: "Ver detalle de valores" (nosotros.html)
   Navegación: título → párrafo hermano (nextElementSibling)
   ============================================================ */
(function () {
  const titulosValores = document.querySelectorAll(".card-valor h4");
  const resultado = document.getElementById("resultado-t7");
  if (!titulosValores.length || !resultado) return;

  titulosValores.forEach(function (titulo) {
    titulo.style.cursor = "pointer";
    titulo.title = "Haz clic para ver el detalle";
    
    titulo.addEventListener("click", function () {
      // Quitar resaltado anterior
      document.querySelectorAll(".detalle-valor-expandido").forEach(p => {
        p.classList.remove("detalle-valor-expandido");
      });
      
      // Navegación: obtener el párrafo hermano siguiente
      const parrafo = titulo.nextElementSibling;
      
      if (parrafo && parrafo.tagName === "P") {
        parrafo.classList.add("detalle-valor-expandido");
        resultado.innerHTML = 
          '<strong>✅ Función ejecutada:</strong> Detalle de "' + titulo.textContent + '"<br>' +
          '<strong>🔗 Navegación:</strong> titulo.nextElementSibling → &lt;p&gt;<br>' +
          '<strong>📝 Descripción:</strong> ' + parrafo.textContent;
      }
    });
  });
})();

/* ============================================================
   🎓 T8: "Producto destacado del día" (index.html)
   Navegación: firstElementChild del grid de tarjetas
   ============================================================ */
(function () {
  const btn = document.getElementById("btn-producto-destacado");
  const resultado = document.getElementById("resultado-t8");
  if (!btn || !resultado) return;

  btn.addEventListener("click", function () {
    const grid = document.querySelector(".grid-tarjetas");
    if (!grid) return;
    
    // Quitar destacado anterior
    document.querySelectorAll(".producto-destacado-dia").forEach(c => {
      c.classList.remove("producto-destacado-dia");
    });
    
    // Navegación: obtener el primer hijo del grid
    const primerProducto = grid.firstElementChild;
    
    if (primerProducto && primerProducto.classList.contains("card-producto")) {
      primerProducto.classList.add("producto-destacado-dia");
      const titulo = primerProducto.querySelector("h3");
      resultado.innerHTML = 
        '<strong>✅ Función ejecutada:</strong> Producto destacado del día<br>' +
        '<strong>🔗 Navegación:</strong> grid.firstElementChild → &lt;article class="card-producto"&gt;<br>' +
        '<strong>🎯 Producto:</strong> ' + (titulo ? titulo.textContent : 'N/A') + '<br>' +
        '<strong>💡 Acción:</strong> Resaltado como recomendado por el sistema';
      
      // Quitar después de 4 segundos
      setTimeout(() => primerProducto.classList.remove("producto-destacado-dia"), 4000);
    }
  });
})();

/* ============================================================
   🎓 T9: "Última noticia publicada" (blog.html)
   Navegación: lastElementChild del grid del blog
   ============================================================ */
(function () {
  const btn = document.getElementById("btn-ultima-noticia");
  const resultado = document.getElementById("resultado-t9");
  if (!btn || !resultado) return;

  btn.addEventListener("click", function () {
    const grid = document.querySelector(".grid-blog");
    if (!grid) return;
    
    // Quitar resaltado anterior
    document.querySelectorAll(".ultima-noticia-publicada").forEach(c => {
      c.classList.remove("ultima-noticia-publicada");
    });
    
    // Navegación: obtener el último hijo del grid
    const ultimaNoticia = grid.lastElementChild;
    
    if (ultimaNoticia && ultimaNoticia.classList.contains("card-blog")) {
      ultimaNoticia.classList.add("ultima-noticia-publicada");
      const titulo = ultimaNoticia.querySelector("h3");
      const categoria = ultimaNoticia.querySelector(".categoria-blog");
      resultado.innerHTML = 
        '<strong>✅ Función ejecutada:</strong> Última noticia identificada<br>' +
        '<strong>🔗 Navegación:</strong> grid.lastElementChild → &lt;article class="card-blog"&gt;<br>' +
        '<strong>📰 Título:</strong> ' + (titulo ? titulo.textContent : 'N/A') + '<br>' +
        '<strong>🏷️ Categoría:</strong> ' + (categoria ? categoria.textContent : 'N/A');
      
      setTimeout(() => ultimaNoticia.classList.remove("ultima-noticia-publicada"), 4000);
    }
  });
})();

/* ============================================================
   🎓 T10: "Comparador de tarjetas" (tarjetas.html)
   Navegación: nextElementSibling entre tarjetas
   ============================================================ */
(function () {
  const tarjetas = document.querySelectorAll(".grid-tarjetas .card-producto");
  const resultado = document.getElementById("resultado-t10");
  if (!tarjetas.length || !resultado) return;

  tarjetas.forEach(function (tarjeta, index) {
    tarjeta.style.cursor = "pointer";
    tarjeta.title = "Haz clic para comparar con la siguiente";
    
    tarjeta.addEventListener("click", function () {
      // Quitar comparado anterior
      document.querySelectorAll(".tarjeta-comparada").forEach(c => {
        c.classList.remove("tarjeta-comparada");
      });
      
      // Navegación: obtener la tarjeta hermana siguiente
      const siguiente = tarjeta.nextElementSibling;
      
      if (siguiente && siguiente.classList.contains("card-producto")) {
        siguiente.classList.add("tarjeta-comparada");
        const tituloActual = tarjeta.querySelector("h3");
        const tituloSiguiente = siguiente.querySelector("h3");
        resultado.innerHTML = 
          '<strong>✅ Función ejecutada:</strong> Comparación de tarjetas<br>' +
          '<strong>🔗 Navegación:</strong> tarjeta.nextElementSibling → &lt;article&gt;<br>' +
          '<strong>📊 Comparando:</strong> ' + (tituloActual ? tituloActual.textContent : 'N/A') + ' ↔ ' + (tituloSiguiente ? tituloSiguiente.textContent : 'N/A') + '<br>' +
          '<strong>💡 Acción:</strong> Tarjeta siguiente resaltada para comparación';
        
        setTimeout(() => siguiente.classList.remove("tarjeta-comparada"), 4000);
      } else {
        resultado.innerHTML = 
          '<strong>⚠️ Sin comparación:</strong> Esta es la última tarjeta del catálogo';
      }
    });
  });
})();

/* ============================================================
   🎓 T11: "Productos relacionados" (productos.html)
   Navegación: nextElementSibling + sombreado en filas de tabla
   ============================================================ */
(function () {
  const filas = document.querySelectorAll(".tabla-productos tbody tr");
  const resultado = document.getElementById("resultado-t11");
  if (!filas.length || !resultado) return;

  filas.forEach(function (fila, index) {
    fila.style.cursor = "pointer";
    fila.title = "Haz clic para ver productos relacionados";
    
    fila.addEventListener("click", function () {
      // Quitar sombreado anterior
      document.querySelectorAll(".fila-relacionada-sombreada").forEach(f => {
        f.classList.remove("fila-relacionada-sombreada");
      });
      
      // Navegación: obtener la fila hermana siguiente
      const siguienteFila = fila.nextElementSibling;
      
      if (siguienteFila && siguienteFila.tagName === "TR") {
        siguienteFila.classList.add("fila-relacionada-sombreada");
        const productoActual = fila.querySelector("td strong");
        const productoSiguiente = siguienteFila.querySelector("td strong");
        resultado.innerHTML = 
          '<strong>✅ Función ejecutada:</strong> Productos relacionados<br>' +
          '<strong>🔗 Navegación:</strong> fila.nextElementSibling → &lt;tr&gt;<br>' +
          '<strong>📦 Producto actual:</strong> ' + (productoActual ? productoActual.textContent : 'N/A') + '<br>' +
          '<strong>🔗 Producto relacionado:</strong> ' + (productoSiguiente ? productoSiguiente.textContent : 'N/A') + '<br>' +
          '<strong>💡 Acción:</strong> Fila siguiente sombreada como alternativa';
        
        setTimeout(() => siguienteFila.classList.remove("fila-relacionada-sombreada"), 4000);
      } else {
        resultado.innerHTML = 
          '<strong>⚠️ Sin relacionados:</strong> Este es el último producto de la tabla';
      }
    });
  });
})();

/* ============================================================
   🎓 T12: "Sucursal Premium" (agencias.html)
   Navegación: nextElementSibling + fondo negro
   ============================================================ */
(function () {
  const agencias = document.querySelectorAll(".grid-tarjetas .card-producto");
  const resultado = document.getElementById("resultado-t12");
  if (!agencias.length || !resultado) return;

  agencias.forEach(function (agencia, index) {
    agencia.addEventListener("dblclick", function () {
      // Quitar premium anterior
      document.querySelectorAll(".sucursal-premium").forEach(c => {
        c.classList.remove("sucursal-premium");
      });
      
      // Navegación: obtener la agencia hermana siguiente
      const siguiente = agencia.nextElementSibling;
      
      if (siguiente && siguiente.classList.contains("card-producto")) {
        siguiente.classList.add("sucursal-premium");
        const tituloActual = agencia.querySelector("h3");
        const tituloSiguiente = siguiente.querySelector("h3");
        resultado.innerHTML = 
          '<strong>✅ Función ejecutada:</strong> Sucursal marcada como Premium<br>' +
          '<strong>🔗 Navegación:</strong> agencia.nextElementSibling → &lt;article&gt;<br>' +
          '<strong>💎 Sucursal Premium:</strong> ' + (tituloSiguiente ? tituloSiguiente.textContent : 'N/A') + '<br>' +
          '<strong>📍 Seleccionada desde:</strong> ' + (tituloActual ? tituloActual.textContent : 'N/A') + '<br>' +
          '<strong>💡 Acción:</strong> Fondo negro y dorado aplicado (estilo VIP)';
        
        setTimeout(() => siguiente.classList.remove("sucursal-premium"), 4000);
      } else {
        resultado.innerHTML = 
          '<strong>⚠️ Sin siguiente:</strong> Esta es la última agencia de la lista';
      }
    });
  });
})();