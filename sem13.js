/* ============================================================
   🎓 SEMANA 13 - GRUPO 1: DOM Básico (T1-T6)
   Archivo: sem13.js
   Página: banca.html - Panel de Privacidad del Cliente
   ============================================================ */

/* ============================================================
   🎓 SEM13-G1-T1: DOM Párrafo (textContent)
   Cambia el saludo según la hora del día
   ============================================================ */
(function () {
  const btn = document.getElementById("btn-saludo");
  const parrafo = document.getElementById("saludo-cliente");
  if (!btn || !parrafo) return;

  btn.addEventListener("click", function () {
    const hora = new Date().getHours();
    let saludo;
    if (hora >= 6 && hora < 12) {
      saludo = "Buenos días, Juan Pérez. Que tengas un excelente inicio de jornada.";
    } else if (hora >= 12 && hora < 18) {
      saludo = "Buenas tardes, Juan Pérez. Revisa tus movimientos del día.";
    } else {
      saludo = "Buenas noches, Juan Pérez. Tu cuenta está protegida 24/7.";
    }
    // 🎓 T1: Modificación del párrafo con textContent
    parrafo.textContent = saludo;
  });
})();

/* ============================================================
   🎓 SEM13-G1-T2: DOM Fondo de página (backgroundColor)
   Cambia el fondo de la tarjeta según estado de seguridad
   ============================================================ */
(function () {
  const btn = document.getElementById("btn-estado");
  const tarjeta = document.getElementById("estado-cuenta");
  const badge = document.getElementById("estado-badge");
  if (!btn || !tarjeta) return;

  let enAlerta = false;

  btn.addEventListener("click", function () {
    enAlerta = !enAlerta;
    // 🎓 T2: Cambio del fondo con style.background
    if (enAlerta) {
      tarjeta.style.background = "linear-gradient(135deg, #FFEBEE 0%, #ffffff 100%)";
      tarjeta.style.borderColor = "#C62828";
      badge.textContent = "⚠️ Alerta";
      badge.style.background = "#C62828";
    } else {
      tarjeta.style.background = "linear-gradient(135deg, #FCE8E8 0%, #ffffff 100%)";
      tarjeta.style.borderColor = "#A32A2A";
      badge.textContent = "● Activa";
      badge.style.background = "#2E7D32";
    }
  });
})();

/* ============================================================
   🎓 SEM13-G1-T3: DOM Color de texto (color)
   Cambia el color del saldo según sea positivo o negativo
   ============================================================ */
(function () {
  const btn = document.getElementById("btn-saldo");
  const saldo = document.getElementById("saldo-valor");
  if (!btn || !saldo) return;

  let positivo = true;

  btn.addEventListener("click", function () {
    positivo = !positivo;
    // 🎓 T3: Cambio del color del texto con style.color
    if (positivo) {
      saldo.textContent = "S/ 15,420.50";
      saldo.style.color = "#2E7D32";
    } else {
      saldo.textContent = "- S/ 1,250.00";
      saldo.style.color = "#C62828";
    }
  });
})();

/* ============================================================
   🎓 SEM13-G1-T4: DOM Márgenes del párrafo (margin)
   Modo recibo: ajusta márgenes para impresión
   ============================================================ */
(function () {
  const btn = document.getElementById("btn-impresion");
  const tarjeta = document.getElementById("estado-cuenta");
  if (!btn || !tarjeta) return;

  let modoRecibo = false;

  btn.addEventListener("click", function () {
    modoRecibo = !modoRecibo;
    // 🎓 T4: Cambio de márgenes con style.margin
    if (modoRecibo) {
      tarjeta.style.margin = "40px auto";
      tarjeta.style.padding = "40px";
      tarjeta.style.borderStyle = "dashed";
    } else {
      tarjeta.style.margin = "";
      tarjeta.style.padding = "";
      tarjeta.style.borderStyle = "";
    }
  });
})();

/* ============================================================
   🎓 SEM13-G1-T5: DOM Ocultamiento (display: none)
   Oculta completamente el saldo (modo privacidad)
   ============================================================ */
(function () {
  const btn = document.getElementById("btn-ocultar-saldo");
  const saldo = document.getElementById("saldo-valor");
  if (!btn || !saldo) return;

  let oculto = false;

  btn.addEventListener("click", function () {
    oculto = !oculto;
    // 🎓 T5: Ocultar con display:none (desaparece del flujo)
    if (oculto) {
      saldo.style.display = "none";
      btn.textContent = "👁️ Mostrar saldo";
    } else {
      saldo.style.display = "";
      btn.textContent = "👁️ Ocultar saldo";
    }
  });
})();

/* ============================================================
   🎓 SEM13-G1-T6: DOM Visibilidad (visibility: hidden)
   Oculta el detalle de transacción (pero ocupa espacio)
   ============================================================ */
(function () {
  const btn = document.getElementById("btn-ocultar-trans");
  const trans = document.getElementById("transaccion-detalle");
  if (!btn || !trans) return;

  let invisible = false;

  btn.addEventListener("click", function () {
    invisible = !invisible;
    // 🎓 T6: Visibilidad con visibility:hidden (ocupa espacio)
    if (invisible) {
      trans.style.visibility = "hidden";
      btn.textContent = "🙈 Mostrar transacción";
    } else {
      trans.style.visibility = "";
      btn.textContent = "🙈 Ocultar transacción";
    }
  });
})();

/* ============================================================
   🎓 SEM13-G1-RESET: Restaurar todo
   ============================================================ */
(function () {
  const btn = document.getElementById("btn-reset-privacidad");
  if (!btn) return;

  btn.addEventListener("click", function () {
    const tarjeta = document.getElementById("estado-cuenta");
    const saldo = document.getElementById("saldo-valor");
    const trans = document.getElementById("transaccion-detalle");
    const badge = document.getElementById("estado-badge");
    const saludo = document.getElementById("saludo-cliente");

    if (tarjeta) {
      tarjeta.style.background = "";
      tarjeta.style.borderColor = "";
      tarjeta.style.margin = "";
      tarjeta.style.padding = "";
      tarjeta.style.borderStyle = "";
    }
    if (saldo) {
      saldo.style.color = "";
      saldo.style.display = "";
      saldo.textContent = "S/ 15,420.50";
    }
    if (trans) trans.style.visibility = "";
    if (badge) {
      badge.textContent = "● Activa";
      badge.style.background = "#2E7D32";
    }
    if (saludo) saludo.textContent = "Bienvenido de nuevo, Juan Pérez.";

    // Restaurar textos de botones
    const btnOcultarSaldo = document.getElementById("btn-ocultar-saldo");
    const btnOcultarTrans = document.getElementById("btn-ocultar-trans");
    if (btnOcultarSaldo) btnOcultarSaldo.textContent = "👁️ Ocultar saldo";
    if (btnOcultarTrans) btnOcultarTrans.textContent = "🙈 Ocultar transacción";
  });
})();