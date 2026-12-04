/* ============================================================
   🎓 SEMANA 11 - ESTRUCTURAS DE PROGRAMACIÓN
   Archivo: sem11.js
   Insertado en páginas existentes del proyecto BancoDEX
   ============================================================ */

/* ============================================================
   🎓 SEM11-T1-TIPOS-DATOS: Declaración e impresión de Tipos de Datos
   Página: banca.html
   ============================================================ */
(function () {
  const btnCargar = document.getElementById("btn-cargar-datos");
  const btnLimpiar = document.getElementById("btn-limpiar-datos");
  const consola = document.getElementById("consola-tipos-datos");
  
  // Si no estamos en la página banca.html, no hacer nada
  if (!btnCargar || !consola) return;

  // Declaración e inicialización de variables con tipos
  const esClienteVIP = true;           // BOOLEAN
  const tipoDocumento = 'D';           // CARÁCTER (char)
  const saldoCuenta = 15000;           // NUMÉRICO ENTERO (int)
  const tasaInteres = 6.50;            // NUMÉRICO DECIMAL (double)
  const nombreCliente = "Juan Pérez";  // STRING

  btnCargar.addEventListener("click", function () {
    // Mostrar en tarjetas
    document.getElementById("dato-boolean").textContent = esClienteVIP ? "SÍ (true)" : "NO (false)";
    document.getElementById("dato-char").textContent = tipoDocumento + " (DNI)";
    document.getElementById("dato-int").textContent = "S/ " + saldoCuenta;
    document.getElementById("dato-double").textContent = tasaInteres.toFixed(2) + " %";

    // Mostrar en consola
    consola.hidden = false;
    consola.innerHTML =
      '<div class="linea-titulo">📋 DECLARACIÓN E INICIALIZACIÓN DE TIPOS DE DATOS:</div>' +
      '<div class="linea-resultado">• <span class="linea-valor"><strong>Boolean:</strong> esClienteVIP = ' + esClienteVIP + '</span></div>' +
      '<div class="linea-resultado">• <span class="linea-valor"><strong>Carácter:</strong> tipoDocumento = \'' + tipoDocumento + '\' (DNI)</span></div>' +
      '<div class="linea-resultado">• <span class="linea-valor"><strong>Numérico Entero:</strong> saldoCuenta = ' + saldoCuenta + '</span></div>' +
      '<div class="linea-resultado">• <span class="linea-valor"><strong>Numérico Decimal:</strong> tasaInteres = ' + tasaInteres + '</span></div>' +
      '<div class="linea-resultado">• <span class="linea-valor"><strong>String:</strong> nombreCliente = "' + nombreCliente + '"</span></div>';
  });

  btnLimpiar.addEventListener("click", function () {
    document.getElementById("dato-boolean").textContent = "--";
    document.getElementById("dato-char").textContent = "--";
    document.getElementById("dato-int").textContent = "--";
    document.getElementById("dato-double").textContent = "--";
    consola.hidden = true;
  });
})();

/* ============================================================
   🎓 SEM11-T2-OPERADORES: Operadores Matemáticos
   Página: simuladores.html
   ============================================================ */
(function () {
  const contenedor = document.querySelector(".botones-operadores");
  const resultado = document.getElementById("resultado-operadores");
  const valorA = document.getElementById("op-valor-a");
  const valorB = document.getElementById("op-valor-b");
  if (!contenedor || !resultado) return;

  contenedor.addEventListener("click", function (e) {
    const btn = e.target.closest(".btn-op");
    if (!btn) return;

    const a = parseFloat(valorA.value);
    const b = parseFloat(valorB.value);
    const op = btn.dataset.op;
    let resultadoOp = 0;
    let formula = "";

    switch (op) {
      case "adicion":
        resultadoOp = a + b;
        formula = a + " + " + b + " = " + resultadoOp;
        break;
      case "sustraccion":
        resultadoOp = a - b;
        formula = a + " - " + b + " = " + resultadoOp;
        break;
      case "multiplicacion":
        resultadoOp = a * b;
        formula = a + " × " + b + " = " + resultadoOp;
        break;
      case "division":
        if (b === 0) {
          resultado.hidden = false;
          resultado.innerHTML = '<div class="linea-resultado">❌ Error: No se puede dividir entre cero</div>';
          return;
        }
        resultadoOp = a / b;
        formula = a + " ÷ " + b + " = " + resultadoOp.toFixed(4);
        break;
      case "exponencial":
        resultadoOp = Math.pow(a, b);
        formula = a + " ^ " + b + " = " + resultadoOp;
        break;
      case "incremento":
        const antesInc = a;
        resultadoOp = antesInc + 1;
        formula = "Antes: " + antesInc + " → Después (A++): " + resultadoOp;
        break;
      case "decremento":
        const antesDec = a;
        resultadoOp = antesDec - 1;
        formula = "Antes: " + antesDec + " → Después (A--): " + resultadoOp;
        break;
    }

    resultado.hidden = false;
    resultado.innerHTML =
      '<div class="linea-titulo">🧮 OPERADOR: ' + op.toUpperCase() + '</div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Valor A:</strong> ' + a + '</span></div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Valor B:</strong> ' + b + '</span></div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Resultado:</strong> ' + formula + '</span></div>';
  });
})();

/* ============================================================
   🎓 SEM11-T3-VARIABLES: Declaración, Inicialización y Manejo
   Página: productos.html
   ============================================================ */
(function () {
  const btnMostrar = document.getElementById("btn-mostrar-variables");
  const selectProducto = document.getElementById("var-producto");
  const consola = document.getElementById("consola-variables");
  if (!btnMostrar || !consola) return;

  btnMostrar.addEventListener("click", function () {
    const seleccion = selectProducto.value;
    if (!seleccion) {
      alert("Selecciona un producto primero.");
      return;
    }

    // Declaración, inicialización y manejo de variables
    let nombreProducto, tasaInteres, mantenimiento, beneficio, disponible;

    if (seleccion === "ahorro") {
      nombreProducto = "Cuenta Ahorro Fijo";
      tasaInteres = 6.50;
      mantenimiento = 0.00;
      beneficio = "Cero comisiones por operaciones interplaza";
      disponible = true;
    } else if (seleccion === "sueldo") {
      nombreProducto = "Cuenta Sueldo Express";
      tasaInteres = 4.00;
      mantenimiento = 0.00;
      beneficio = "Descuentos en restaurantes y cines";
      disponible = true;
    } else if (seleccion === "gold") {
      nombreProducto = "Tarjeta Gold Vino";
      tasaInteres = 38.5;
      mantenimiento = 10.00;
      beneficio = "Acumulas 2X Puntos por cada compra";
      disponible = true;
    } else {
      nombreProducto = "Tarjeta Black";
      tasaInteres = 45.0;
      mantenimiento = 25.00;
      beneficio = "Cashback 5% y salas VIP";
      disponible = false;
    }

    consola.hidden = false;
    consola.innerHTML =
      '<div class="linea-titulo">📦 VARIABLES DEL PRODUCTO:</div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>String nombreProducto:</strong> "' + nombreProducto + '"</span></div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>double tasaInteres:</strong> ' + tasaInteres + ' %</span></div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>double mantenimiento:</strong> S/ ' + mantenimiento.toFixed(2) + '</span></div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>String beneficio:</strong> "' + beneficio + '"</span></div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>boolean disponible:</strong> ' + disponible + '</span></div>';
  });
})();

/* ============================================================
   🎓 SEM11-T4-IF-SIMPLE: Estructura de Control Simple (IF)
   Página: seguridad.html
   ============================================================ */
(function () {
  const btnValidar = document.getElementById("btn-validar-if");
  const campoClave = document.getElementById("clave-validar");
  const resultado = document.getElementById("resultado-if");
  if (!btnValidar || !resultado) return;

  btnValidar.addEventListener("click", function () {
    const clave = campoClave.value;
    const longitud = clave.length;

    resultado.hidden = false;
    let html =
      '<div class="linea-titulo">🔑 ESTRUCTURA IF SIMPLE:</div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Clave ingresada:</strong> "' + clave + '"</span></div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Longitud:</strong> ' + longitud + ' caracteres</span></div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Condición:</strong> longitud >= 8 ? ' + (longitud >= 8) + '</span></div>';

    // ESTRUCTURA DE CONTROL SIMPLE (IF)
    if (longitud >= 8) {
      html += '<div class="linea-resultado">✅ <span class="linea-valor"><strong>IF cumple:</strong> La clave es aceptada</span></div>';
    }

    resultado.innerHTML = html;
  });
})();

/* ============================================================
   🎓 SEM11-T5-IF-ELSE: Estructura de Control Doble (IF-ELSE)
   Página: tarjetas.html
   ============================================================ */
(function () {
  const btnVerificar = document.getElementById("btn-verificar-else");
  const campoIngreso = document.getElementById("ingreso-cliente");
  const resultado = document.getElementById("resultado-else");
  if (!btnVerificar || !resultado) return;

  const INGRESO_MINIMO = 1500;

  btnVerificar.addEventListener("click", function () {
    const ingreso = parseFloat(campoIngreso.value);

    if (isNaN(ingreso)) {
      resultado.hidden = false;
      resultado.innerHTML = '<div class="linea-resultado">❌ Ingresa un número válido</div>';
      return;
    }

    resultado.hidden = false;
    let html =
      '<div class="linea-titulo">💳 ESTRUCTURA IF-ELSE:</div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Ingreso del cliente:</strong> S/ ' + ingreso.toFixed(2) + '</span></div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Requisito mínimo:</strong> S/ ' + INGRESO_MINIMO + '</span></div>';

    // ESTRUCTURA DE CONTROL DOBLE (IF-ELSE)
    if (ingreso >= INGRESO_MINIMO) {
      html += '<div class="linea-resultado">✅ <span class="linea-valor"><strong>IF cumple:</strong> APROBADO - Puedes solicitar la Tarjeta Gold</span></div>';
    } else {
      html += '<div class="linea-resultado">❌ <span class="linea-valor"><strong>ELSE cumple:</strong> NO APROBADO - Tus ingresos no alcanzan el mínimo de S/ ' + INGRESO_MINIMO + '</span></div>';
    }

    resultado.innerHTML = html;
  });
})();

/* ============================================================
   🎓 SEM11-T6-ANIDADO: Estructura de Control Anidada (IF-ELSE-IF)
   Página: promociones.html
   ============================================================ */
(function () {
  const btnCalcular = document.getElementById("btn-calcular-anidado");
  const resultado = document.getElementById("resultado-anidado");
  if (!btnCalcular || !resultado) return;

  btnCalcular.addEventListener("click", function () {
    const monto = parseFloat(document.getElementById("anid-monto").value);
    const antiguedad = parseFloat(document.getElementById("anid-antiguedad").value);
    const tipo = document.getElementById("anid-tipo").value;

    if (isNaN(monto) || isNaN(antiguedad)) {
      resultado.hidden = false;
      resultado.innerHTML = '<div class="linea-resultado">❌ Completa todos los campos numéricos</div>';
      return;
    }

    let nivel, descuento;

    // ESTRUCTURA DE CONTROL ANIDADA (IF-ELSE-IF)
    if (tipo === "vip") {
      if (monto >= 1000 && antiguedad >= 24) {
        nivel = "PLATINO 💎";
        descuento = 25;
      } else if (monto >= 500) {
        nivel = "ORO 🥇";
        descuento = 15;
      } else {
        nivel = "PLATA 🥈";
        descuento = 10;
      }
    } else if (tipo === "regular") {
      if (monto >= 800 && antiguedad >= 12) {
        nivel = "ORO 🥇";
        descuento = 12;
      } else if (monto >= 300) {
        nivel = "PLATA 🥈";
        descuento = 8;
      } else {
        nivel = "BRONCE 🥉";
        descuento = 5;
      }
    } else {
      if (monto >= 500) {
        nivel = "BRONCE 🥉";
        descuento = 3;
      } else {
        nivel = "SIN NIVEL";
        descuento = 0;
      }
    }

    resultado.hidden = false;
    resultado.innerHTML =
      '<div class="linea-titulo">🏆 ESTRUCTURA IF ANIDADA:</div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Monto:</strong> S/ ' + monto + '</span></div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Antigüedad:</strong> ' + antiguedad + ' meses</span></div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Tipo cliente:</strong> ' + tipo.toUpperCase() + '</span></div>' +
      '<div class="linea-resultado">🎉 <span class="linea-valor"><strong>NIVEL ASIGNADO:</strong> ' + nivel + '</span></div>' +
      '<div class="linea-resultado">💰 <span class="linea-valor"><strong>DESCUENTO:</strong> ' + descuento + '%</span></div>';
  });
})();

/* ============================================================
   🎓 SEM11-T7-FUNCIONES: Uso de Estructuras de Función
   Página: transparencias.html
   ============================================================ */
(function () {
  const resultado = document.getElementById("resultado-funciones");
  const btnTrea = document.getElementById("btn-func-trea");
  const btnComision = document.getElementById("btn-func-comision");
  const btnConversion = document.getElementById("btn-func-conversion");
  if (!resultado || !btnTrea) return;

  // FUNCIÓN 1: Calcular TREA
  function calcularTREA(monto, tasaAnual, meses) {
    const tasaMensual = tasaAnual / 100 / 12;
    const total = monto * Math.pow(1 + tasaMensual, meses);
    return total - monto;
  }

  // FUNCIÓN 2: Calcular Comisión
  function calcularComision(monto, porcentajeComision) {
    return (monto * porcentajeComision) / 100;
  }

  // FUNCIÓN 3: Convertir Moneda
  function convertirMoneda(montoSoles, destino) {
    const tasas = { USD: 3.70, EUR: 4.05, CLP: 0.0042 };
    return (montoSoles / tasas[destino]).toFixed(2);
  }

  function obtenerDatos() {
    const monto = parseFloat(document.getElementById("func-monto").value);
    const tasa = parseFloat(document.getElementById("func-tasa").value);
    const moneda = document.getElementById("func-moneda").value;
    return { monto, tasa, moneda };
  }

  btnTrea.addEventListener("click", function () {
    const d = obtenerDatos();
    if (isNaN(d.monto) || isNaN(d.tasa)) {
      alert("Ingresa monto y tasa válidos");
      return;
    }
    const ganancia = calcularTREA(d.monto, d.tasa, 12);
    resultado.hidden = false;
    resultado.innerHTML =
      '<div class="linea-titulo">⚙️ FUNCIÓN: calcularTREA(monto, tasa, meses)</div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Parámetros:</strong> monto=' + d.monto + ', tasa=' + d.tasa + '%, meses=12</span></div>' +
      '<div class="linea-resultado">💰 <span class="linea-valor"><strong>Retorno:</strong> S/ ' + ganancia.toFixed(2) + ' ganancia anual</span></div>';
  });

  btnComision.addEventListener("click", function () {
    const d = obtenerDatos();
    if (isNaN(d.monto) || isNaN(d.tasa)) {
      alert("Ingresa monto y tasa válidos");
      return;
    }
    const comision = calcularComision(d.monto, d.tasa);
    resultado.hidden = false;
    resultado.innerHTML =
      '<div class="linea-titulo">⚙️ FUNCIÓN: calcularComision(monto, porcentaje)</div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Parámetros:</strong> monto=' + d.monto + ', porcentaje=' + d.tasa + '%</span></div>' +
      '<div class="linea-resultado">💸 <span class="linea-valor"><strong>Retorno:</strong> S/ ' + comision.toFixed(2) + ' de comisión</span></div>';
  });

  btnConversion.addEventListener("click", function () {
    const d = obtenerDatos();
    if (isNaN(d.monto)) {
      alert("Ingresa un monto válido");
      return;
    }
    const convertido = convertirMoneda(d.monto, d.moneda);
    resultado.hidden = false;
    resultado.innerHTML =
      '<div class="linea-titulo">⚙️ FUNCIÓN: convertirMoneda(montoSoles, destino)</div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Parámetros:</strong> monto=' + d.monto + ', destino=' + d.moneda + '</span></div>' +
      '<div class="linea-resultado">🔄 <span class="linea-valor"><strong>Retorno:</strong> ' + convertido + ' ' + d.moneda + '</span></div>';
  });
})();