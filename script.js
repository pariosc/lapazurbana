$(document).ready(function () {

  // ============================================================
  // BOM MANIPULATION: Detectar página activa para el navbar
  // ============================================================
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  $('.nav-menu a').each(function () {
    var href = $(this).attr('href');
    if (href === currentPage) {
      $(this).addClass('active');
    }
  });

  // ============================================================
  // BOM + DOM: Navbar hide/show on scroll (ocultar al bajar, mostrar al subir)
  // ============================================================
  var lastScroll = 0;
  var $navbar = $('.navbar');

  $(window).on('scroll', function () {
    var currentScroll = $(this).scrollTop();

    if (currentScroll > lastScroll && currentScroll > 100) {
      $navbar.addClass('nav-hidden');
    } else {
      $navbar.removeClass('nav-hidden');
    }
    lastScroll = currentScroll;

    // BOM: Scroll to top button visibility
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
  // DOM + jQuery EFFECTS: Navbar toggle (hamburger menu)
  // ============================================================
  $('.nav-toggle').on('click', function () {
    $(this).toggleClass('active');
    $('.nav-menu').slideToggle(300);
  });

  // Cerrar menú al hacer clic en un enlace
  $('.nav-menu a').on('click', function () {
    $('.nav-toggle').removeClass('active');
    $('.nav-menu').slideUp(300);
  });

  // ============================================================
  // BOM: Window resize - reset navbar style on desktop
  // ============================================================
  $(window).on('resize', function () {
    if ($(window).width() > 768) {
      $('.nav-menu').removeAttr('style');
      $('.nav-toggle').removeClass('active');
    }
  });

  // ============================================================
  // SLICK SLIDER: Inicializar en páginas de destino
  // ============================================================
  if ($('.slick-slider').length) {
    $('.slick-slider').slick({
      slidesToShow: 3,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 4000,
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
  // jQuery EFFECTS: hide() / show() / toggle()
  // ============================================================
  // Toggle info extra en paquetes turísticos
  $(document).on('click', '.toggle-info', function () {
    var $extra = $(this).closest('.paquete-body').find('.info-extra');
    $extra.slideToggle(400);
    $(this).text(function (i, text) {
      return text === 'Ver más detalles' ? 'Ocultar detalles' : 'Ver más detalles';
    });
  });

  // Toggle detalles en páginas de destino
  $(document).on('click', '.toggle-detalle', function () {
    var $detalle = $(this).closest('.texto').find('.detalle-extra');
    $detalle.slideToggle(400);
    $(this).text(function (i, text) {
      return text === 'Ver más' ? 'Ver menos' : 'Ver más';
    });
  });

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
