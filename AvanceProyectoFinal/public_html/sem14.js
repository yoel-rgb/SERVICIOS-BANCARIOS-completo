/* ============================================================
   🎓 SEMANA 14 - MENÚ RESPONSIVE Y WINDOW RESPONSIVE
   Archivo: sem14.js
   Aplicado de forma INVISIBLE al proyecto BancoDEX existente
   ============================================================ */

/* ============================================================
   🎓 SEM14-T1 a T4: MENÚ RESPONSIVE (HTML + CSS + Media Queries + JS)
   Mejora el menú existente con detección de tamaño
   ============================================================ */
(function () {
  const botonMenu = document.getElementById("boton-menu-movil");
  const menuPrincipal = document.getElementById("menu-principal");
  
  if (!botonMenu || !menuPrincipal) return;

  // Función para adaptar el menú según el tamaño
  function adaptarMenu() {
    const ancho = window.innerWidth;
    
    // Si la ventana es grande, cerrar el menú automáticamente
    if (ancho >= 769 && menuPrincipal.classList.contains("abierto")) {
      menuPrincipal.classList.remove("abierto");
      botonMenu.setAttribute("aria-expanded", "false");
      botonMenu.innerHTML = '☰ <span>Menú</span>';
    }
  }

  // Escuchar el evento resize
  window.addEventListener("resize", adaptarMenu);
})();

/* ============================================================
   🎓 SEM14-T5 y T6: WINDOW RESPONSIVE (JS + CSS dinámico)
   Detecta tamaño de ventana y aplica clases al body
   ============================================================ */
(function () {
  const body = document.body;
  if (!body) return;

  // Función principal de detección
  function detectarVentana() {
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    const orientacion = ancho > alto ? "horizontal" : "vertical";
    
    // Limpiar clases anteriores
    body.classList.remove("modo-desktop", "modo-tablet", "modo-movil");
    body.classList.remove("orientacion-horizontal", "orientacion-vertical");
    
    // Aplicar clase según ancho (breakpoints)
    if (ancho >= 1200) {
      body.classList.add("modo-desktop");
    } else if (ancho >= 769) {
      body.classList.add("modo-tablet");
    } else {
      body.classList.add("modo-movil");
    }
    
    // Aplicar clase según orientación
    body.classList.add("orientacion-" + orientacion);
    
    // Guardar en consola (solo para demostración académica)
    console.log("📱 Window Responsive:", {
      ancho: ancho + "px",
      alto: alto + "px",
      modo: ancho >= 1200 ? "Desktop" : ancho >= 769 ? "Tablet" : "Móvil",
      orientacion: orientacion
    });
  }

  // Ejecutar al cargar
  detectarVentana();

  // Ejecutar cada vez que se redimensiona la ventana
  window.addEventListener("resize", detectarVentana);

  // También detectar cambio de orientación en móviles
  window.addEventListener("orientationchange", function () {
    setTimeout(detectarVentana, 100);
  });
})();

/* ============================================================
   🎓 SEM14-BONUS: Adaptación dinámica de elementos existentes
   Cambia el comportamiento de elementos según el tamaño
   ============================================================ */
(function () {
  const bannerHero = document.querySelector(".banner-hero");
  const contenedorBanner = document.querySelector(".contenedor-banner");
  
  if (!bannerHero || !contenedorBanner) return;

  function adaptarBanner() {
    const ancho = window.innerWidth;
    
    // En móvil, hacer la imagen más pequeña
    const imagenBanner = document.querySelector(".imagen-banner img");
    if (imagenBanner) {
      if (ancho < 768) {
        imagenBanner.style.maxWidth = "80%";
      } else if (ancho < 1200) {
        imagenBanner.style.maxWidth = "90%";
      } else {
        imagenBanner.style.maxWidth = "100%";
      }
    }
  }

  adaptarBanner();
  window.addEventListener("resize", adaptarBanner);
})();