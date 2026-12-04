/* ============================================================
   BANCO DEX - SCRIPT PRINCIPAL
   Versión: 4.0 (Con navegación completa y páginas dinámicas)
   ============================================================ */

/* ============================================================
   1. NAVEGACIÓN GLOBAL - ARRAY DE PÁGINAS LOCALES
   ============================================================ */
const paginasLocales = [
  "index.html",
  "productos.html",
  "nosotros.html",
  "blog.html",
  "contacto.html",
  "agencias.html",
  "banca.html",
  "tarjetas.html",
  "reclamaciones.html",
  "seguridad.html",
  "preguntas-frecuentes.html",
  "simuladores.html",
  "promociones.html",
  "requisitos.html",
  "transparencias.html",
  "gestion.html"  // ← NUEVA PÁGINA
];
/* ============================================================
   2. NAVEGACIÓN MEDIANTE BOTONES CON data-pagina
   ============================================================ */
document.addEventListener("click", function (event) {
  const boton = event.target.closest("[data-pagina]");
  if (boton) {
    const pagina = boton.getAttribute("data-pagina");
    if (paginasLocales.includes(pagina)) {
      window.location.assign(pagina);
    } else {
      console.warn("Página no registrada en paginasLocales:", pagina);
    }
  }
});

/* ============================================================
   3. MENÚ MÓVIL RESPONSIVO
   ============================================================ */
const botonMenu = document.getElementById("boton-menu-movil");
const menuPrincipal = document.getElementById("menu-principal");

if (botonMenu && menuPrincipal) {
  botonMenu.addEventListener("click", function () {
    const menuAbierto = menuPrincipal.classList.toggle("abierto");
    botonMenu.setAttribute("aria-expanded", menuAbierto);
    botonMenu.innerHTML = menuAbierto ? "✕ <span>Cerrar</span>" : "☰ <span>Menú</span>";
  });
}

/* ============================================================
   4. SIMULADOR DE AHORRO (Caja lateral del index)
   ============================================================ */
const formularioSimulador = document.getElementById("form-simulador");
const campoAhorro = document.getElementById("monto-ahorro");
const salidaAhorro = document.getElementById("resultado-ahorro");

// Constante, variable y arreglos de ejemplo
const tasaEjemplo = 0.04;
const movimientosEjemplo = [80, 120, 150];
const metasEjemplo = [["Emergencia", 500], ["Viaje", 1200]];
const cuentasEjemplo = [
  ["Cuenta flexible", 0.02],
  ["Cuenta meta", 0.04],
  ["Cuenta plus", 0.06]
];

if (formularioSimulador && campoAhorro && salidaAhorro) {
  formularioSimulador.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const ahorroMensual = Number(campoAhorro.value);
    if (!Number.isFinite(ahorroMensual) || ahorroMensual < 10) {
      alert("Ingresa un monto de al menos S/ 10.");
      return;
    }
    // prompt: pedir el plazo de la simulación
    const respuestaMeses = prompt("¿Por cuántos meses quieres proyectar el ahorro?", "12");
    if (respuestaMeses === null) {
      return;
    }
    const meses = Number(respuestaMeses);
    if (!Number.isInteger(meses) || meses < 1 || meses > 120) {
      alert("Ingresa un plazo entero entre 1 y 120 meses.");
      return;
    }
    // Decisión anidada y ELSE-IF
    let categoria;
    if (ahorroMensual > 0) {
      if (ahorroMensual >= 500) {
        categoria = "Ahorro mensual alto";
      } else {
        categoria = "Ahorro mensual inicial";
      }
    } else if (ahorroMensual === 0) {
      categoria = "Sin ahorro mensual";
    } else {
      categoria = "Monto no válido";
    }
    // SWITCH-CASE para seleccionar una cuenta de ejemplo
    let cuentaElegida;
    switch (true) {
      case ahorroMensual >= 1000:
        cuentaElegida = cuentasEjemplo[2];
        break;
      case ahorroMensual >= 300:
        cuentaElegida = cuentasEjemplo[1];
        break;
      default:
        cuentaElegida = cuentasEjemplo[0];
    }
    // FOR: sumar los aportes del plazo elegido
    let totalAportado = 0;
    for (let mes = 1; mes <= meses; mes++) {
      totalAportado += ahorroMensual;
    }
    // FOREACH: sumar movimientos de ejemplo
    let sumaMovimientos = 0;
    movimientosEjemplo.forEach(function (monto) {
      sumaMovimientos += monto;
    });
    // WHILE: contar los meses de la proyección
    let mesesContados = 0;
    while (mesesContados < meses) {
      mesesContados++;
    }
    const interesReferencial = totalAportado * cuentaElegida[1];
    const superaMeta = totalAportado >= metasEjemplo[0][1] && mesesContados === meses;
    const confirmar = confirm("¿Quieres mostrar la proyección en la página?");
    if (!confirmar) {
      return;
    }
    // DOM: insertar los resultados en la caja que ya existe
    salidaAhorro.innerHTML =
      "<p><strong>" + categoria + "</strong></p>" +
      "<p>Aportarías: S/ " + totalAportado.toFixed(2) + "</p>" +
      "<p>Interés referencial de ejemplo: S/ " + interesReferencial.toFixed(2) + "</p>" +
      "<p>Cuenta sugerida para el ejemplo: " + cuentaElegida[0] + "</p>" +
      "<p>Movimientos de muestra suman: S/ " + sumaMovimientos.toFixed(2) + "</p>" +
      "<p>Primera meta: " + metasEjemplo[0][0] + " (S/ " + metasEjemplo[0][1] + ")</p>" +
      "<p>¿Alcanza esa meta? " + (superaMeta ? "Sí" : "Aún no") + "</p>";
    alert("La proyección referencial está lista.");
  });
}

/* ============================================================
   5. SIMULADOR DE AHORRO AVANZADO (simuladores.html)
   ============================================================ */
(function () {
  const form = document.getElementById("simulador-ahorro-form");
  if (!form) return;

  const monto = document.getElementById("sim-monto");
  const meses = document.getElementById("sim-meses");
  const mesesValor = document.getElementById("sim-meses-valor");
  const tasa = document.getElementById("sim-tasa");
  const resultado = document.getElementById("resultado-simulador");

  // Actualizar valor del slider en tiempo real
  if (meses && mesesValor) {
    meses.addEventListener("input", function () {
      mesesValor.textContent = meses.value;
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const m = parseFloat(monto.value);
    const n = parseInt(meses.value);
    const t = parseFloat(tasa.value) / 100;

    if (!m || !n || isNaN(t)) {
      alert("Completa todos los campos correctamente.");
      return;
    }

    const aportado = m * n;
    const tasaMensual = t / 12;
    let total = 0;
    if (tasaMensual > 0) {
      total = m * ((Math.pow(1 + tasaMensual, n) - 1) / tasaMensual) * (1 + tasaMensual);
    } else {
      total = aportado;
    }
    const interes = total - aportado;

    document.getElementById("res-aportado").textContent = "S/ " + aportado.toFixed(2);
    document.getElementById("res-interes").textContent = "S/ " + interes.toFixed(2);
    document.getElementById("res-total").textContent = "S/ " + total.toFixed(2);
    resultado.hidden = false;
    resultado.scrollIntoView({ behavior: "smooth", block: "center" });
  });
})();

/* ============================================================
   6. PREGUNTAS FRECUENTES - ACORDEÓN + BUSCADOR + FILTRO
   ============================================================ */
(function () {
  const acordeon = document.getElementById("acordeon-faq");
  if (!acordeon) return;

  // Acordeón: abrir/cerrar
  acordeon.addEventListener("click", function (e) {
    const btn = e.target.closest(".faq-pregunta");
    if (!btn) return;
    const item = btn.parentElement;
    const estabaActivo = item.classList.contains("activo");
    // Cerrar todos
    acordeon.querySelectorAll(".faq-item.activo").forEach(function (el) {
      el.classList.remove("activo");
    });
    // Abrir el clickeado (si no estaba abierto)
    if (!estabaActivo) item.classList.add("activo");
  });

  // Chips de categoría
  const chips = document.querySelectorAll(".chip-categoria");
  const items = acordeon.querySelectorAll(".faq-item");
  const sinResultados = document.getElementById("sin-resultados");

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("activo"); });
      chip.classList.add("activo");
      const cat = chip.dataset.cat;
      let visibles = 0;
      items.forEach(function (item) {
        if (cat === "todas" || item.dataset.cat === cat) {
          item.classList.remove("oculto");
          visibles++;
        } else {
          item.classList.add("oculto");
        }
      });
      if (sinResultados) sinResultados.hidden = visibles > 0;
    });
  });

  // Buscador
  const buscador = document.getElementById("buscador-faq");
  if (buscador) {
    buscador.addEventListener("input", function () {
      const texto = buscador.value.toLowerCase().trim();
      let visibles = 0;
      items.forEach(function (item) {
        const pregunta = item.querySelector(".faq-pregunta").textContent.toLowerCase();
        const respuesta = item.querySelector(".faq-respuesta").textContent.toLowerCase();
        if (pregunta.includes(texto) || respuesta.includes(texto)) {
          item.classList.remove("oculto");
          visibles++;
        } else {
          item.classList.add("oculto");
        }
      });
      if (sinResultados) sinResultados.hidden = visibles > 0;
      // Resetear chip activo a "Todas"
      chips.forEach(function (c) { c.classList.remove("activo"); });
      const chipTodas = document.querySelector('.chip-categoria[data-cat="todas"]');
      if (chipTodas) chipTodas.classList.add("activo");
    });
  }
})();

/* ============================================================
   7. COUNTDOWN PROMOCIONES (promociones.html)
   ============================================================ */
(function () {
  const dias = document.getElementById("cd-dias");
  if (!dias) return;

  // Fecha objetivo: 30 de noviembre 2026
  const objetivo = new Date("2026-11-30T23:59:59").getTime();

  function actualizar() {
    const ahora = new Date().getTime();
    let diff = objetivo - ahora;
    if (diff < 0) diff = 0;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const min = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("cd-dias").textContent = String(d).padStart(2, "0");
    document.getElementById("cd-horas").textContent = String(h).padStart(2, "0");
    document.getElementById("cd-min").textContent = String(min).padStart(2, "0");
    document.getElementById("cd-seg").textContent = String(s).padStart(2, "0");
  }
  actualizar();
  setInterval(actualizar, 1000);
})();

/* ============================================================
   8. VENTANA FLOTANTE DE AYUDA
   ============================================================ */
const botonAbrirAyuda = document.getElementById("abrir-ayuda");
const botonCerrarAyuda = document.getElementById("cerrar-ayuda");
const ventanaAyuda = document.getElementById("ventana-ayuda");

if (botonAbrirAyuda && botonCerrarAyuda && ventanaAyuda) {
  botonAbrirAyuda.addEventListener("click", function () {
    ventanaAyuda.hidden = !ventanaAyuda.hidden;
    botonAbrirAyuda.setAttribute("aria-expanded", !ventanaAyuda.hidden);
    document.getElementById("datos-navegador").textContent =
      "Idioma: " + navigator.language +
      " | Página actual: " + window.location.pathname;
  });
  botonCerrarAyuda.addEventListener("click", function () {
    ventanaAyuda.hidden = true;
    botonAbrirAyuda.setAttribute("aria-expanded", "false");
  });
}