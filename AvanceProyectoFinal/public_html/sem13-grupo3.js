/* ============================================================
   🎓 SEM13-GRUPO3: ATRIBUTOS HTML+JS (T13-T19)
   Archivo: sem13-grupo3.js
   Funciones bancarias reales distribuidas en 7 páginas
   ============================================================ */

/* ============================================================
   🎓 T13: Enlace + Botón + Etiqueta (contacto.html)
   ============================================================ */
(function () {
  const btnEtiqueta = document.getElementById("btn-cambiar-etiqueta");
  const btnEnlace = document.getElementById("btn-cambiar-enlace");
  const btnBoton = document.getElementById("btn-cambiar-boton");
  const resultado = document.getElementById("resultado-t13");
  
  if (!btnEtiqueta || !resultado) return;

  const fecha = new Date().toLocaleTimeString('es-PE');

  btnEtiqueta.addEventListener("click", function () {
    const label = document.querySelector(".form-contacto label");
    if (label) {
      const textoOriginal = label.textContent;
      label.textContent = "🎓 [SEM13-T13] Etiqueta modificada dinámicamente";
      resultado.innerHTML = 
        '<strong>✅ T13 ejecutado:</strong> Etiqueta cambiada<br>' +
        '<strong>📝 Texto original:</strong> ' + textoOriginal + '<br>' +
        '<strong>🔧 Método:</strong> label.textContent = "nuevo texto"';
    }
  });

  btnEnlace.addEventListener("click", function () {
    const enlace = document.querySelector(".enlace-bloque");
    if (enlace) {
      const hrefOriginal = enlace.getAttribute("href") || "contacto.html";
      enlace.setAttribute("href", "productos.html");
      enlace.textContent = "🎓 Enlace modificado → Productos";
      resultado.innerHTML = 
        '<strong>✅ T13 ejecutado:</strong> Enlace cambiado<br>' +
        '<strong>🔗 href original:</strong> ' + hrefOriginal + '<br>' +
        '<strong>🔧 Método:</strong> enlace.setAttribute("href", "productos.html")';
    }
  });

  btnBoton.addEventListener("click", function () {
    const boton = document.querySelector(".btn-enviar-contacto");
    if (boton) {
      const textoOriginal = boton.textContent;
      boton.textContent = "🎓 Botón modificado - Enviando...";
      setTimeout(() => { boton.textContent = textoOriginal; }, 2000);
      resultado.innerHTML = 
        '<strong>✅ T13 ejecutado:</strong> Botón cambiado temporalmente<br>' +
        '<strong>📝 Texto original:</strong> ' + textoOriginal + '<br>' +
        '<strong>🔧 Método:</strong> boton.textContent = "nuevo texto"';
    }
  });
})();

/* ============================================================
   🎓 T14: Resultado seleccionado (reclamaciones.html)
   ============================================================ */
(function () {
  const btn = document.getElementById("btn-ver-seleccion");
  const resultado = document.getElementById("resultado-t14");
  
  if (!btn || !resultado) return;

  btn.addEventListener("click", function () {
    const selectTipo = document.getElementById("tipo-solicitud");
    const selectProducto = document.getElementById("producto-asociado");
    
    if (selectTipo && selectProducto) {
      const tipoSeleccionado = selectTipo.options[selectTipo.selectedIndex].text;
      const productoSeleccionado = selectProducto.options[selectProducto.selectedIndex].text;
      
      resultado.innerHTML = 
        '<strong>✅ T14 ejecutado:</strong> Selección obtenida<br>' +
        '<strong>📋 Tipo de registro:</strong> ' + tipoSeleccionado + '<br>' +
        '<strong>📦 Producto asociado:</strong> ' + productoSeleccionado + '<br>' +
        '<strong>🔧 Método:</strong> select.options[select.selectedIndex].text';
    }
  });
})();

/* ============================================================
   🎓 T15: Contenido botón seleccionado (banca.html)
   ============================================================ */
(function () {
  const btnLeer = document.getElementById("btn-leer-contenido");
  const btnCambiar = document.getElementById("btn-cambiar-contenido");
  const resultado = document.getElementById("resultado-t15");
  
  if (!btnLeer || !resultado) return;

  btnLeer.addEventListener("click", function () {
    const botonLogin = document.querySelector(".btn-login");
    if (botonLogin) {
      const contenido = botonLogin.textContent.trim();
      const tipo = botonLogin.tagName;
      const clase = botonLogin.className;
      
      resultado.innerHTML = 
        '<strong>✅ T15 ejecutado:</strong> Contenido leído<br>' +
        '<strong>🎯 Elemento:</strong> &lt;' + tipo + ' class="' + clase + '"&gt;<br>' +
        '<strong>📝 Contenido:</strong> "' + contenido + '"<br>' +
        '<strong>🔧 Método:</strong> boton.textContent';
    }
  });

  btnCambiar.addEventListener("click", function () {
    const botonLogin = document.querySelector(".btn-login");
    if (botonLogin) {
      const original = botonLogin.textContent;
      botonLogin.textContent = "🔐 Procesando...";
      setTimeout(() => { botonLogin.textContent = original; }, 2000);
      
      resultado.innerHTML = 
        '<strong>✅ T15 ejecutado:</strong> Contenido cambiado temporalmente<br>' +
        '<strong>📝 Original:</strong> "' + original + '"<br>' +
        '<strong>✏️ Nuevo:</strong> "🔐 Procesando..."<br>' +
        '<strong>🔧 Método:</strong> boton.textContent = "nuevo texto"';
    }
  });
})();

/* ============================================================
   🎓 T16: setAttribute() (contacto.html)
   ============================================================ */
(function () {
  const btnValidar = document.getElementById("btn-validar-campos");
  const btnQuitar = document.getElementById("btn-quitar-validacion");
  const resultado = document.getElementById("resultado-t16");
  
  if (!btnValidar || !resultado) return;

  btnValidar.addEventListener("click", function () {
    const inputs = document.querySelectorAll(".form-contacto input, .form-contacto textarea");
    let count = 0;
    
    inputs.forEach(function (input) {
      input.setAttribute("required", "required");
      input.setAttribute("data-validado", "true");
      input.classList.add("campo-validado");
      count++;
    });
    
    resultado.innerHTML = 
      '<strong>✅ T16 ejecutado:</strong> Atributos establecidos<br>' +
      '<strong>🔒 Campos validados:</strong> ' + count + ' campos<br>' +
      '<strong>📝 Atributos agregados:</strong> required, data-validado<br>' +
      '<strong>🔧 Método:</strong> input.setAttribute("required", "required")';
  });

  btnQuitar.addEventListener("click", function () {
    const inputs = document.querySelectorAll(".form-contacto input, .form-contacto textarea");
    let count = 0;
    
    inputs.forEach(function (input) {
      input.removeAttribute("required");
      input.removeAttribute("data-validado");
      input.classList.remove("campo-validado");
      count++;
    });
    
    resultado.innerHTML = 
      '<strong>✅ T16 ejecutado:</strong> Validación removida<br>' +
      '<strong>🔓 Campos liberados:</strong> ' + count + ' campos<br>' +
      '<strong>🔧 Método:</strong> input.removeAttribute("required")';
  });
})();

/* ============================================================
   🎓 T17: hasAttribute() (simuladores.html)
   ============================================================ */
(function () {
  const btn = document.getElementById("btn-verificar-campos");
  const resultado = document.getElementById("resultado-t17");
  
  if (!btn || !resultado) return;

  btn.addEventListener("click", function () {
    const inputMonto = document.getElementById("monto-ahorro");
    
    if (inputMonto) {
      const tieneId = inputMonto.hasAttribute("id");
      const tieneType = inputMonto.hasAttribute("type");
      const tienePlaceholder = inputMonto.hasAttribute("placeholder");
      const tieneRequired = inputMonto.hasAttribute("required");
      const valorId = inputMonto.getAttribute("id");
      const valorType = inputMonto.getAttribute("type");
      
      resultado.innerHTML = 
        '<strong>✅ T17 ejecutado:</strong> Atributos verificados<br>' +
        '<strong>🎯 Elemento:</strong> &lt;input id="' + valorId + '"&gt;<br>' +
        '<strong>❓ hasAttribute("id"):</strong> ' + tieneId + ' → "' + valorId + '"<br>' +
        '<strong>❓ hasAttribute("type"):</strong> ' + tieneType + ' → "' + valorType + '"<br>' +
        '<strong>❓ hasAttribute("placeholder"):</strong> ' + tienePlaceholder + '<br>' +
        '<strong>❓ hasAttribute("required"):</strong> ' + tieneRequired + '<br>' +
        '<strong>🔧 Método:</strong> input.hasAttribute("nombre")';
    }
  });
})();

/* ============================================================
   🎓 T18: removeAttribute() (preguntas-frecuentes.html)
   ============================================================ */
(function () {
  const btnAgregar = document.getElementById("btn-agregar-filtro");
  const btnLimpiar = document.getElementById("btn-limpiar-filtros");
  const resultado = document.getElementById("resultado-t18");
  
  if (!btnAgregar || !resultado) return;

  btnAgregar.addEventListener("click", function () {
    const details = document.querySelectorAll("details");
    let count = 0;
    
    details.forEach(function (detail, index) {
      const categorias = ["cuentas", "tarjetas", "seguridad", "prestamos"];
      const categoria = categorias[index % categorias.length];
      detail.setAttribute("data-categoria", categoria);
      detail.classList.add("filtro-categoria");
      count++;
    });
    
    resultado.innerHTML = 
      '<strong>✅ T18 ejecutado:</strong> Filtros agregados<br>' +
      '<strong>🏷️ Preguntas filtradas:</strong> ' + count + ' elementos<br>' +
      '<strong>📝 Atributo agregado:</strong> data-categoria<br>' +
      '<strong>🔧 Método:</strong> detail.setAttribute("data-categoria", "cuentas")';
  });

  btnLimpiar.addEventListener("click", function () {
    const details = document.querySelectorAll("details");
    let count = 0;
    
    details.forEach(function (detail) {
      detail.removeAttribute("data-categoria");
      detail.classList.remove("filtro-categoria");
      count++;
    });
    
    resultado.innerHTML = 
      '<strong>✅ T18 ejecutado:</strong> Filtros eliminados<br>' +
      '<strong>🧹 Preguntas limpiadas:</strong> ' + count + ' elementos<br>' +
      '<strong>🔧 Método:</strong> detail.removeAttribute("data-categoria")';
  });
})();

/* ============================================================
   🎓 T19: Atributo concatenado (promociones.html)
   ============================================================ */
(function () {
  const btn = document.getElementById("btn-generar-codigo");
  const resultado = document.getElementById("resultado-t19");
  
  if (!btn || !resultado) return;

  btn.addEventListener("click", function () {
    const botones = document.querySelectorAll(".btn-principal, .btn-secundario");
    
    if (botones.length > 0) {
      const primerBoton = botones[0];
      const tipo = primerBoton.getAttribute("type") || "button";
      const clase = primerBoton.getAttribute("class") || "btn";
      const pagina = primerBoton.getAttribute("data-pagina") || "index.html";
      
      // Concatenar atributos para crear código
      const codigo = "PROMO-" + tipo.toUpperCase() + "-" + clase.split(" ")[0].toUpperCase() + "-" + Math.floor(Math.random() * 1000);
      
      primerBoton.setAttribute("data-codigo-promo", codigo);
      
      resultado.innerHTML = 
        '<strong>✅ T19 ejecutado:</strong> Código de promoción generado<br>' +
        '<strong>🎟️ Código:</strong> <code style="background:#FFD700; padding:4px 8px; border-radius:4px; font-weight:bold;">' + codigo + '</code><br>' +
        '<strong>🔗 Atributos concatenados:</strong><br>' +
        '&nbsp;&nbsp;• type="' + tipo + '"<br>' +
        '&nbsp;&nbsp;• class="' + clase + '"<br>' +
        '&nbsp;&nbsp;• data-pagina="' + pagina + '"<br>' +
        '<strong>🔧 Método:</strong> atributo1 + "-" + atributo2 + "-" + random()';
    }
  });
})();