/* ==========================================================
   Ruta Móvil — app.js
   - Header y footer idénticos en todas las páginas
   - Menú móvil, animaciones al hacer scroll, carrusel
   - Acordeón de preguntas frecuentes
   - Formulario de solicitud SIN redirección automática
   ========================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------
     DATOS DEL COMERCIO
     Cambie aquí el correo (u otro dato) y se actualiza en el
     header, el footer y en cada elemento con data-biz="clave".
     ------------------------------------------------------------ */
  var BUSINESS = {
    name: "Ruta Móvil",
    nit: "1.001.618.394-1",
    legalRep: "Juliana Ardila Florez",
    address: "Cra. 8 #127-76, Usaquén, Bogotá, Cundinamarca, Colombia",
    phoneDisplay: "+57 301 045 1585",
    phoneIntl: "573010451585",
    email: "contacto.rutamovilbogota@gmail.com",
    hours: "Lunes a sábado, 8:00 a. m. a 7:00 p. m. (hora Colombia)"
  };

  /* ------------------------------------------------------------
     REDES SOCIALES
     Los iconos solo se muestran si la URL tiene un valor real.
     Ejemplo:  facebook: "https://www.facebook.com/tu-pagina"
     ------------------------------------------------------------ */
  var SOCIAL = {
    facebook: "",
    instagram: "",
    tiktok: ""
  };

  var INDEPENDENCE = "Servicio independiente. No somos un operador móvil ni el sitio oficial de ninguna marca de telefonía.";

  var NAV = [
    { id: "inicio", label: "Inicio", href: "index.html" },
    { id: "como-funciona", label: "Cómo funciona", href: "index.html#como-funciona" },
    { id: "nosotros", label: "Nosotros", href: "nosotros.html" },
    { id: "contacto", label: "Contacto", href: "contacto.html" }
  ];

  var LEGAL = [
    { label: "Política de privacidad", href: "privacidad.html" },
    { label: "Tratamiento de datos", href: "privacidad.html#tratamiento-datos" },
    { label: "Términos y condiciones", href: "terminos.html" },
    { label: "Política de reembolsos", href: "reembolsos.html" },
    { label: "Nosotros", href: "nosotros.html" },
    { label: "Contacto", href: "contacto.html" }
  ];

  var root = document.documentElement;
  var page = document.body.getAttribute("data-page") || "";
  var isHome = page === "inicio";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Utilidades ---------- */
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function waLink(text) {
    var base = "https://wa.me/" + BUSINESS.phoneIntl;
    return text ? base + "?text=" + encodeURIComponent(text) : base;
  }
  function localHref(href) {
    // En la página de inicio, los anclajes se resuelven sin recargar
    return isHome && href.indexOf("index.html#") === 0 ? href.slice(10) : href;
  }

  var ICONS = {
    logo:
      '<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M5 19c0-4.2 3.2-5.5 7-5.5s7-1.3 7-5.5" stroke="#3fbf94" stroke-width="2.2"/>' +
      '<circle cx="5" cy="19" r="2" fill="#ffffff"/><circle cx="19" cy="8" r="2" fill="#3fbf94"/></svg>',
    arrowUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v6h4v-6h3l1-4h-4V8.6c0-.4.3-.6.6-.6z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 3c.4 2.2 1.8 3.6 4 3.9v3.3c-1.5 0-2.9-.4-4-1.2v6.3A5.7 5.7 0 1 1 10.8 9.6v3.4a2.4 2.4 0 1 0 2.4 2.3V3h3.3z"/></svg>'
  };

  function brandMarkup() {
    return '<a class="brand" href="index.html" aria-label="' + esc(BUSINESS.name) + ', ir al inicio">' +
      '<span class="brand-mark">' + ICONS.logo + "</span>" +
      '<span class="brand-text"><span class="brand-name">' + esc(BUSINESS.name) + "</span>" +
      '<span class="brand-tag">Asistencia por WhatsApp</span></span></a>';
  }

  /* ---------- Header ---------- */
  function renderHeader() {
    var mount = document.getElementById("site-header");
    if (!mount) return;

    var items = NAV.map(function (n) {
      var current = n.id === page ? ' aria-current="page"' : "";
      return '<li><a href="' + localHref(n.href) + '"' + current + ">" + esc(n.label) + "</a></li>";
    }).join("");

    mount.outerHTML =
      '<header class="site-header" id="top">' +
      '<div class="container header-inner">' + brandMarkup() +
      '<nav class="nav" id="main-nav" aria-label="Navegación principal">' +
      '<ul class="nav-list">' + items + "</ul>" +
      '<a class="btn btn--primary btn--sm" href="' + localHref("index.html#solicitud") + '">Solicitar gestión</a>' +
      "</nav>" +
      '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Abrir menú"><span></span><span></span><span></span></button>' +
      "</div></header>";

    var header = document.querySelector(".site-header");
    var toggle = header.querySelector(".menu-toggle");
    var nav = header.querySelector(".nav");

    function setMenu(open) {
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    }
    toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 940) setMenu(false); });

    var toTop = document.createElement("button");
    toTop.className = "to-top";
    toTop.type = "button";
    toTop.setAttribute("aria-label", "Volver arriba");
    toTop.innerHTML = ICONS.arrowUp;
    toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });
    document.body.appendChild(toTop);

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      header.classList.toggle("is-scrolled", y > 10);
      toTop.classList.toggle("is-visible", y > 700);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    var mount = document.getElementById("site-footer");
    if (!mount) return;

    var legal = LEGAL.map(function (l) {
      return '<li><a href="' + l.href + '">' + esc(l.label) + "</a></li>";
    }).join("");

    var social = Object.keys(SOCIAL).filter(function (k) {
      return /^https:\/\/\S+$/.test(SOCIAL[k]);
    }).map(function (k) {
      var name = k.charAt(0).toUpperCase() + k.slice(1);
      return '<a href="' + esc(SOCIAL[k]) + '" target="_blank" rel="noopener noreferrer" aria-label="' + name + ' de Ruta Móvil">' + ICONS[k] + "</a>";
    }).join("");

    mount.outerHTML =
      '<footer class="site-footer">' +
      '<div class="container">' +
      '<div class="footer-grid">' +
        '<div class="footer-brand">' + brandMarkup() +
          "<p>Asistencia, orientación y gestión de recargas móviles, vigencias y consultas de líneas, coordinada por WhatsApp desde Bogotá. Primero te informamos las condiciones; después decides.</p>" +
          (social ? '<div class="social">' + social + "</div>" : "") +
        "</div>" +
        "<div>" +
          '<h2 class="footer-title">Datos del comercio</h2>' +
          '<ul class="footer-list">' +
            '<li><span class="label">Nombre comercial · NIT</span>' + esc(BUSINESS.name) + " · " + esc(BUSINESS.nit) + "</li>" +
            '<li><span class="label">Representante legal</span>' + esc(BUSINESS.legalRep) + "</li>" +
            '<li><span class="label">Dirección</span>' + esc(BUSINESS.address) + "</li>" +
            '<li><span class="label">Teléfono / WhatsApp</span><a href="' + waLink() + '" target="_blank" rel="noopener noreferrer">' + esc(BUSINESS.phoneDisplay) + "</a></li>" +
            '<li><span class="label">Correo</span><a href="mailto:' + esc(BUSINESS.email) + '">' + esc(BUSINESS.email) + "</a></li>" +
            '<li><span class="label">Horario</span>' + esc(BUSINESS.hours) + "</li>" +
          "</ul>" +
        "</div>" +
        "<div>" +
          '<h2 class="footer-title">Información</h2>' +
          '<ul class="footer-list">' + legal + "</ul>" +
        "</div>" +
      "</div>" +
      '<div class="footer-independence">' +
        "<p><strong>" + esc(INDEPENDENCE) + "</strong></p>" +
        "<p>Ruta Móvil es un servicio independiente de asistencia y gestión. No procesamos pagos en este sitio.</p>" +
      "</div>" +
      '<div class="footer-bottom">' +
        "<span>© " + new Date().getFullYear() + " " + esc(BUSINESS.name) + " · NIT " + esc(BUSINESS.nit) + ". Todos los derechos reservados.</span>" +
        "<span>Representante legal: " + esc(BUSINESS.legalRep) + " · Bogotá, Colombia</span>" +
      "</div>" +
      "</div></footer>";
  }

  /* ---------- Datos del comercio dentro del contenido ---------- */
  function fillBusinessData() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-biz]"), function (el) {
      var key = el.getAttribute("data-biz");
      if (!BUSINESS[key]) return;
      el.textContent = BUSINESS[key];
      if (el.tagName === "A" && key === "email") el.href = "mailto:" + BUSINESS.email;
    });
  }

  /* ---------- Reveal al hacer scroll ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(items, function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  }

  /* ---------- Carrusel ---------- */
  function initCarousel() {
    var carousel = document.querySelector("[data-carousel]");
    if (!carousel) return;

    var track = carousel.querySelector(".carousel-track");
    var slides = carousel.querySelectorAll(".slide");
    var prev = carousel.querySelector(".carousel-btn--prev");
    var next = carousel.querySelector(".carousel-btn--next");
    var dotsWrap = carousel.querySelector(".carousel-dots");
    var live = carousel.querySelector(".carousel-live");
    var interval = parseInt(carousel.getAttribute("data-interval"), 10) || 6000;
    var index = 0;
    var timer = null;
    var hovering = false;
    var focused = false;

    carousel.style.setProperty("--interval", interval / 1000 + "s");

    // Si una imagen aún no existe, la diapositiva conserva su fondo degradado
    Array.prototype.forEach.call(slides, function (slide) {
      var img = slide.querySelector("img");
      if (!img) { slide.classList.add("img-missing"); return; }
      function missing() { slide.classList.add("img-missing"); }
      img.addEventListener("error", missing);
      if (img.complete && img.naturalWidth === 0) missing();
    });

    var dots = [];
    Array.prototype.forEach.call(slides, function (slide, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "carousel-dot";
      b.setAttribute("aria-label", "Ir a la diapositiva " + (i + 1) + " de " + slides.length);
      b.addEventListener("click", function () { go(i); restart(); });
      dotsWrap.appendChild(b);
      dots.push(b);
    });

    function go(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = "translateX(" + -index * 100 + "%)";
      Array.prototype.forEach.call(slides, function (s, n) {
        var active = n === index;
        s.classList.toggle("is-active", active);
        s.setAttribute("aria-hidden", active ? "false" : "true");
        if ("inert" in s) s.inert = !active;
      });
      dots.forEach(function (d, n) {
        // Reinicia la animación de progreso del indicador activo
        d.removeAttribute("aria-current");
        if (n === index) { void d.offsetWidth; d.setAttribute("aria-current", "true"); }
      });
      if (live) live.textContent = "Diapositiva " + (index + 1) + " de " + slides.length;
    }

    function stop() { clearInterval(timer); timer = null; }
    function start() {
      if (reduceMotion || hovering || focused) return;
      stop();
      timer = setInterval(function () { go(index + 1); }, interval);
    }
    function restart() { stop(); start(); }
    function updatePaused() {
      var paused = reduceMotion || hovering || focused;
      carousel.classList.toggle("is-paused", paused);
      if (paused) stop(); else start();
    }

    prev.addEventListener("click", function () { go(index - 1); restart(); });
    next.addEventListener("click", function () { go(index + 1); restart(); });

    carousel.addEventListener("mouseenter", function () { hovering = true; updatePaused(); });
    carousel.addEventListener("mouseleave", function () { hovering = false; updatePaused(); });
    carousel.addEventListener("focusin", function () { focused = true; updatePaused(); });
    carousel.addEventListener("focusout", function (e) {
      if (!carousel.contains(e.relatedTarget)) { focused = false; updatePaused(); }
    });
    carousel.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { go(index - 1); restart(); }
      if (e.key === "ArrowRight") { go(index + 1); restart(); }
    });

    // Deslizar con el dedo en móviles
    var startX = null;
    carousel.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; stop(); }, { passive: true });
    carousel.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1));
      startX = null;
      start();
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else updatePaused();
    });

    go(0);
    updatePaused();
  }

  /* ---------- Estado del horario (hora Colombia) ---------- */
  function initHoursStatus() {
    var pills = document.querySelectorAll("[data-hours-status]");
    if (!pills.length) return;
    var day, hour;
    try {
      var parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Bogota", weekday: "short", hour: "numeric", hour12: false }).formatToParts(new Date());
      parts.forEach(function (p) {
        if (p.type === "weekday") day = p.value;
        if (p.type === "hour") hour = parseInt(p.value, 10) % 24;
      });
    } catch (err) { return; }
    var open = day !== "Sun" && hour >= 8 && hour < 19;
    Array.prototype.forEach.call(pills, function (el) {
      el.classList.toggle("is-open", open);
      el.textContent = open ? "En horario de atención" : "Fuera de horario: respondemos en la siguiente jornada";
    });
  }

  /* ---------- Acordeón ---------- */
  function initAccordion() {
    Array.prototype.forEach.call(document.querySelectorAll(".acc-btn"), function (btn) {
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      if (!panel) return;
      function set(open) {
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        panel.classList.toggle("is-open", open);
        if ("inert" in panel) panel.inert = !open;
      }
      set(btn.getAttribute("aria-expanded") === "true");
      btn.addEventListener("click", function () { set(btn.getAttribute("aria-expanded") !== "true"); });
    });
  }

  /* ---------- Formulario de solicitud ---------- */
  function initForm() {
    var form = document.getElementById("form-solicitud");
    if (!form) return;

    var card = document.getElementById("confirmacion");
    var list = document.getElementById("resumen-lista");
    var waBtn = document.getElementById("btn-whatsapp");
    var again = document.getElementById("btn-nueva");

    var f = {
      nombre: form.querySelector("#nombre"),
      whatsapp: form.querySelector("#whatsapp"),
      tipo: form.querySelector("#tipo"),
      comentario: form.querySelector("#comentario"),
      consentimiento: form.querySelector("#consentimiento")
    };

    function mark(input, bad) {
      var wrap = input.closest(".field") || input.closest(".consent");
      if (wrap) wrap.classList.toggle("has-error", bad);
      input.setAttribute("aria-invalid", bad ? "true" : "false");
      return !bad;
    }
    function digits(v) {
      return v.replace(/[\s\-().]/g, "").replace(/^\+?57(?=3\d{9}$)/, "");
    }

    Object.keys(f).forEach(function (k) {
      var el = f[k];
      el.addEventListener(el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input", function () { mark(el, false); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault(); // Permanece en la página: sin envío ni redirección

      var nombre = f.nombre.value.trim().replace(/\s+/g, " ");
      var phone = digits(f.whatsapp.value.trim());
      var checks = [
        [f.nombre, nombre.length >= 3 && /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' .-]+$/.test(nombre) && nombre.indexOf(" ") > 0],
        [f.whatsapp, /^3\d{9}$/.test(phone)],
        [f.tipo, f.tipo.value !== ""],
        [f.consentimiento, f.consentimiento.checked]
      ];
      var firstBad = null;
      checks.forEach(function (c) { if (!mark(c[0], !c[1]) && !firstBad) firstBad = c[0]; });
      if (firstBad) { firstBad.focus(); return; }

      var data = {
        nombre: nombre,
        whatsapp: "+57 " + phone.replace(/(\d{3})(\d{3})(\d{4})/, "$1 $2 $3"),
        tipo: f.tipo.options[f.tipo.selectedIndex].text,
        comentario: f.comentario.value.trim() || "Sin comentarios adicionales"
      };

      list.innerHTML = [
        ["Nombre completo", data.nombre],
        ["Número de WhatsApp", data.whatsapp],
        ["Tipo de solicitud", data.tipo],
        ["Valor o comentario", data.comentario]
      ].map(function (r) {
        return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>";
      }).join("");

      var message =
        "Hola, Ruta Móvil. Envié una solicitud desde su página web.\n" +
        "Nombre: " + data.nombre + "\n" +
        "WhatsApp: " + data.whatsapp + "\n" +
        "Tipo de solicitud: " + data.tipo + "\n" +
        "Valor o comentario: " + data.comentario + "\n" +
        "Acepto la Política de privacidad y el Tratamiento de datos de Ruta Móvil para atender mi solicitud.\n" +
        "Quedo atento(a) a la confirmación de condiciones.";

      // El enlace solo se abre si la persona hace clic en el botón
      waBtn.href = waLink(message);

      form.hidden = true;
      card.hidden = false;
      card.focus({ preventScroll: true });
      card.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    });

    // Vuelve al formulario conservando lo escrito para que pueda corregirse
    again.addEventListener("click", function () {
      waBtn.removeAttribute("href");
      card.hidden = true;
      form.hidden = false;
      f.nombre.focus();
    });
  }

  /* ---------- Inicio ---------- */
  function init() {
    renderHeader();
    renderFooter();
    fillBusinessData();
    initReveal();
    initCarousel();
    initHoursStatus();
    initAccordion();
    initForm();
  }

  root.classList.add("js");
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
