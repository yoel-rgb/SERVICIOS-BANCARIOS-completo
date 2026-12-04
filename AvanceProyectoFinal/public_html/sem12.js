/* ============================================================
   🎓 SEMANA 12 - ESTRUCTURAS DE DATOS Y CICLOS
   Archivo: sem12.js
   Insertado en páginas existentes del proyecto BancoDEX
   ============================================================ */

/* ============================================================
   🎓 SEM12-T2-ARREGLOS-1D: Arreglos Unidimensionales
   Página: productos.html
   ============================================================ */
(function () {
  const btnCargar = document.getElementById("btn-cargar-tasas");
  const contenedor = document.getElementById("lista-tasas");
  if (!btnCargar || !contenedor) return;

  // Declaración e inicialización de Arreglo Unidimensional
  const tasasTREA = [6.50, 4.00, 3.20, 5.80, 7.10];
  const nombresProductos = ["Ahorro Fijo", "Sueldo Express", "Jóvenes", "Depósito Plazo", "Cuenta Premium"];

  btnCargar.addEventListener("click", function () {
    let html = '<div class="linea-titulo">📊 ARREGLO UNIDIMENSIONAL (Vector de Tasas):</div>';
    
    // Recorrido del arreglo con FOR
    for (let i = 0; i < tasasTREA.length; i++) {
      html += '<div class="linea-resultado"><span class="linea-valor">👉 <strong>' + nombresProductos[i] + ':</strong> TREA ' + tasasTREA[i] + '%</span></div>';
    }
    
    html += '<div class="linea-resultado" style="margin-top:10px; border-top:1px dashed #00ff88; padding-top:5px;"><span class="linea-valor">📏 <strong>Tamaño del arreglo:</strong> ' + tasasTREA.length + ' elementos</span></div>';
    
    contenedor.innerHTML = html;
    contenedor.hidden = false;
  });
})();

/* ============================================================
   🎓 SEM12-T3-ARREGLOS-2D: Arreglos Bidimensionales (Matrices)
   Página: tarjetas.html
   ============================================================ */
(function () {
  const btnCargar = document.getElementById("btn-cargar-matriz");
  const contenedor = document.getElementById("tabla-matriz");
  if (!btnCargar || !contenedor) return;

  // Declaración de Arreglo Bidimensional (Matriz 3x3)
  // Filas: Tipos de tarjeta | Columnas: [Nombre, Límite S/, Cuotas máx]
  const matrizTarjetas = [
    ["Débito Digital", 0, 0],
    ["Gold Vino", 5000, 24],
    ["Black Premium", 15000, 36]
  ];

  btnCargar.addEventListener("click", function () {
    let html = '<div class="linea-titulo">🗂️ ARREGLO BIDIMENSIONAL (Matriz 3x3):</div>';
    html += '<div class="linea-resultado"><span class="linea-valor" style="color:#FFD700;">[Fila][Col] | Nombre | Límite | Cuotas</span></div>';
    
    // Recorrido de matriz con FOR anidado
    for (let f = 0; f < matrizTarjetas.length; f++) {
      let filaHTML = '<div class="linea-resultado"><span class="linea-valor">';
      for (let c = 0; c < matrizTarjetas[f].length; c++) {
        filaHTML += '[' + f + '][' + c + ']=' + matrizTarjetas[f][c] + ' | ';
      }
      filaHTML += '</span></div>';
      html += filaHTML;
    }
    
    contenedor.innerHTML = html;
    contenedor.hidden = false;
  });
})();

/* ============================================================
   🎓 SEM12-T9-SWITCH: Estructura SWITCH-CASE
   Página: contacto.html
   ============================================================ */
(function () {
  const btnBuscar = document.getElementById("btn-buscar-area");
  const select = document.getElementById("switch-departamento");
  const resultado = document.getElementById("resultado-switch");
  if (!btnBuscar || !resultado) return;

  btnBuscar.addEventListener("click", function () {
    const area = select.value;
    let extension = "";
    let horario = "";

    // ESTRUCTURA SWITCH-CASE
    switch (area) {
      case "ventas":
        extension = "101";
        horario = "Lun-Vie 9am-6pm";
        break;
      case "soporte":
        extension = "205";
        horario = "Lun-Dom 24 horas";
        break;
      case "reclamos":
        extension = "300";
        horario = "Lun-Vie 9am-5pm";
        break;
      case "vip":
        extension = "999";
        horario = "24/7 Línea exclusiva";
        break;
      default:
        extension = "N/A";
        horario = "Selecciona un área válida";
    }

    resultado.hidden = false;
    resultado.innerHTML =
      '<div class="linea-titulo">📞 ESTRUCTURA SWITCH-CASE:</div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Área seleccionada:</strong> ' + (area.toUpperCase() || "NINGUNA") + '</span></div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Extensión asignada:</strong> ' + extension + '</span></div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Horario de atención:</strong> ' + horario + '</span></div>';
  });
})();

/* ============================================================
   🎓 SEM12-T8-WHILE: Estructura Repetitiva WHILE
   Página: simuladores.html
   ============================================================ */
(function () {
  const btnCalcular = document.getElementById("btn-calcular-meses");
  const resultado = document.getElementById("resultado-while");
  if (!btnCalcular || !resultado) return;

  btnCalcular.addEventListener("click", function () {
    const meta = parseFloat(document.getElementById("while-meta").value);
    const aporte = parseFloat(document.getElementById("while-aporte").value);

    if (isNaN(meta) || isNaN(aporte) || aporte <= 0) {
      alert("Ingresa valores válidos (Meta y Aporte mayores a 0).");
      return;
    }

    let ahorroActual = 0;
    let meses = 0;

    // ESTRUCTURA WHILE: Repite mientras no alcance la meta
    while (ahorroActual < meta) {
      ahorroActual += aporte;
      meses++;
    }

    resultado.hidden = false;
    resultado.innerHTML =
      '<div class="linea-titulo">⏳ ESTRUCTURA WHILE (Bucle condicional):</div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Meta objetivo:</strong> S/ ' + meta + '</span></div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Aporte mensual:</strong> S/ ' + aporte + '</span></div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Meses necesarios:</strong> ' + meses + ' meses</span></div>' +
      '<div class="linea-resultado"><span class="linea-valor"><strong>Ahorro final:</strong> S/ ' + ahorroActual.toFixed(2) + '</span></div>';
  });
})();

/* ============================================================
   🎓 SEM12-T10-FOR: Estructura Repetitiva FOR
   Página: transparencias.html
   ============================================================ */
(function () {
  const btnGenerar = document.getElementById("btn-generar-tabla");
  const resultado = document.getElementById("resultado-for");
  if (!btnGenerar || !resultado) return;

  btnGenerar.addEventListener("click", function () {
    const capital = parseFloat(document.getElementById("for-capital").value);
    const tasa = parseFloat(document.getElementById("for-tasa").value);

    if (isNaN(capital) || isNaN(tasa)) {
      alert("Ingresa capital y tasa válidos.");
      return;
    }

    let html = '<div class="linea-titulo">📈 ESTRUCTURA FOR (Tabla 12 Meses):</div>';
    html += '<div class="linea-resultado"><span class="linea-valor" style="color:#FFD700;">Mes | Capital Inicial | Interés | Capital Final</span></div>';
    
    let capitalActual = capital;
    const tasaDecimal = tasa / 100;

    // ESTRUCTURA FOR: Repite exactamente 12 veces
    for (let mes = 1; mes <= 12; mes++) {
      const interes = capitalActual * tasaDecimal;
      const capitalFinal = capitalActual + interes;
      
      html += '<div class="linea-resultado"><span class="linea-valor">Mes ' + mes + ': S/ ' + capitalActual.toFixed(2) + ' + S/ ' + interes.toFixed(2) + ' = <strong>S/ ' + capitalFinal.toFixed(2) + '</strong></span></div>';
      
      capitalActual = capitalFinal; // El capital final se convierte en el inicial del siguiente mes
    }

    resultado.innerHTML = html;
    resultado.hidden = false;
  });
})();