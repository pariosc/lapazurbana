$(document).ready(function () {
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';

  function updateActiveNav() {
    $('.navbar .nav-link').removeClass('active').removeAttr('aria-current');

    $('.navbar .nav-link').each(function () {
      var href = $(this).attr('href');
      if (href === currentPage) {
        $(this).addClass('active').attr('aria-current', 'page');
      }
    });
  }

  window.updateActiveNav = updateActiveNav;

  // ============================================================
  // BOM MANIPULATION: Detectar página activa para el navbar
  // ============================================================
  updateActiveNav();

  // ============================================================
  // BOM: Scroll to top button visibility
  // ============================================================
  $(window).on('scroll', function () {
    var currentScroll = $(this).scrollTop();

    if (currentScroll > 300) {
      $('.scroll-top').fadeIn(300);
    } else {
      $('.scroll-top').fadeOut(300);
    }
  });

  // ============================================================
  // BOM: Scroll to top button
  // ============================================================
  $(document).on('click', '.scroll-top', function () {
    $('html, body').animate({ scrollTop: 0 }, 600);
  });

  // ============================================================
  // Cerrar el menú de Bootstrap al hacer clic en un enlace móvil
  $(document).on('click', '.navbar .nav-link', function () {
    var navbarCollapse = document.getElementById('mainNavbar');
    if (navbarCollapse && window.bootstrap) {
      var collapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse, { toggle: false });
      collapse.hide();
    }
  });

  // ============================================================
  // BOM: Window resize - reset navbar style on desktop
  // ============================================================
  $(window).on('resize', function () {
    if ($(window).width() > 992) {
      var navbarCollapse = document.getElementById('mainNavbar');
      if (navbarCollapse && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(navbarCollapse, { toggle: false }).hide();
      }
    }
  });

  // ============================================================
  // DATATABLES: Inicializar en LugaresVisitar.html
  // ============================================================
  if ($('#tabla-paquetes').length) {
    $('#tabla-paquetes').DataTable({
      language: {
        url: '//cdn.datatables.net/plug-ins/1.13.6/i18n/es-ES.json'
      },
      pageLength: 5,
      lengthMenu: [[5, 10, 25, -1], [5, 10, 25, "Todos"]],
      order: [[0, 'asc']]
    });
  }

  // ============================================================
  // SLICK SLIDER: Carruseles de destinos
  // ============================================================
  if ($('.slick-slider').length && $.fn.slick) {
    $('.slick-slider').slick({
      slidesToShow: 3,
      slidesToScroll: 1,
      infinite: true,
      autoplay: true,
      autoplaySpeed: 2000,
      speed: 600,
      dots: true,
      arrows: true,
      prevArrow: '<button class="slick-prev" aria-label="Anterior">&#10094;</button>',
      nextArrow: '<button class="slick-next" aria-label="Siguiente">&#10095;</button>',
      responsive: [
        { breakpoint: 992, settings: { slidesToShow: 2 } },
        { breakpoint: 576, settings: { slidesToShow: 1 } }
      ]
    });
  }

  // ============================================================
  // SELECT2: Inicializar en contactos.html
  // ============================================================
  if ($('#destino-select').length) {
    $('#destino-select').select2({
      placeholder: 'Seleccione un destino',
      allowClear: true,
      width: '100%',
      language: 'es'
    });
  }

  // ============================================================
  // LIGHTBOX: Configuración
  // ============================================================
  if (typeof lightbox !== 'undefined') {
    lightbox.option({
      'resizeDuration': 300,
      'wrapAround': true,
      'albumLabel': 'Imagen %1 de %2',
      'fadeDuration': 300,
      'imageFadeDuration': 300
    });
  }

  // ============================================================
  // jQuery EFFECTS: fadeIn() / fadeOut()
  // ============================================================
  // Form submit - mostrar mensaje con fadeIn
  $('.form-section form').on('submit', function (e) {
    e.preventDefault();
    var $mensaje = $('.form-mensaje');

    $mensaje.removeClass('success error').hide();

    // Simular envío
    $mensaje
      .addClass('success')
      .html('<span>&#10003;</span> Reserva enviada con éxito. Nos pondremos en contacto pronto.')
      .fadeIn(500)
      .delay(4000)
      .fadeOut(500);
  });

  // ============================================================
  // jQuery EFFECTS: slideDown() / slideUp()
  // ============================================================
  // Secciones que se expanden al hacer clic en botones de categoría
  $(document).on('click', '.btn-expandir', function () {
    var target = $(this).data('target');
    var $target = $(target);

    if ($target.is(':visible')) {
      $target.slideUp(400);
      $(this).text('Expandir secci\u00f3n');
    } else {
      $('.expandible').slideUp(400);
      $target.slideDown(400);
      $(this).text('Contraer secci\u00f3n');
      $('.btn-expandir').not(this).text('Expandir secci\u00f3n');
    }
  });

  // ============================================================
  // jQuery EFFECTS: animate()
  // ============================================================
  // Animación al hacer scroll - elementos aparecen desde abajo
  function animarAlScroll() {
    var windowHeight = $(window).height();
    var scrollTop = $(window).scrollTop();

    $('.animar-entrada').each(function () {
      var elementTop = $(this).offset().top;
      if (elementTop < scrollTop + windowHeight - 100) {
        $(this).animate({ opacity: 1, transform: 'translateY(0)' }, 600);
      }
    });
  }

  // Inicializar elementos ocultos para animación scroll
  $('.animar-entrada').css({ opacity: 0, transform: 'translateY(40px)' });

  $(window).on('scroll', animarAlScroll);
  animarAlScroll();

  // ============================================================
  // DOM MANIPULATION: append / prepend / remove
  // ============================================================
  // Agregar año actual al footer
  var year = new Date().getFullYear();
  $('.footer-bottom p').each(function () {
    var text = $(this).text();
    text = text.replace('2025', year);
    $(this).text(text);
  });

  // ============================================================
  // BOM: Mostrar alerta de bienvenida (solo homepage, una vez)
  // ============================================================
  if (currentPage === 'index.html' && !sessionStorage.getItem('bienvenido')) {
    setTimeout(function () {
      $('.hero-content').prepend(
        '<div class="bienvenida-alerta" style="background:rgba(3,127,140,0.9);color:white;padding:15px 25px;border-radius:12px;margin-bottom:20px;font-weight:600;font-size:1.1rem;">' +
        '&#128075; Bienvenido a LaPazUrbanaTravel - Descubre La Paz con nosotros' +
        '</div>'
      );
      sessionStorage.setItem('bienvenido', 'true');
    }, 500);
  }

  // ============================================================
  // EFECTO: Tipo máquina de escribir en hero (si existe .tipo-maquina)
  // ============================================================
  if ($('.tipo-maquina').length) {
    var textoOriginal = $('.tipo-maquina').text();
    $('.tipo-maquina').empty();
    var i = 0;
    function escribir() {
      if (i < textoOriginal.length) {
        $('.tipo-maquina').append(textoOriginal.charAt(i));
        i++;
        setTimeout(escribir, 50);
      }
    }
    escribir();
  }

  // ============================================================
  // BOM: Detectar conexión y mostrar estado
  // ============================================================
  if (currentPage === 'contactos.html') {
    if (navigator.onLine) {
      console.log('Conectado a Internet');
    } else {
      $('.form-section').prepend(
        '<div class="form-mensaje error" style="display:block;">' +
        '&#9888; No hay conexión a Internet. El formulario se enviará cuando vuelva a conectarse.' +
        '</div>'
      );
    }
  }

});
