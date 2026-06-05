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
  // FORMULARIO: Envío a API PHP (o simulación offline)
  // ============================================================
  $('.form-section form').on('submit', function (e) {
    e.preventDefault();
    var $form = $(this);
    var $mensaje = $('.form-mensaje');
    var $btn = $form.find('button[type="submit"]');

    $mensaje.removeClass('success error').hide();
    $btn.prop('disabled', true).text('Enviando...');

    // Construir payload
    var data = {
      cliente: {
        nombre:   $form.find('#nombre').val(),
        telefono: $form.find('#telefono').val(),
        email:    $form.find('#email').val()
      },
      items: [],
      mensaje: $form.find('#mensaje').val()
    };

    // Recuperar items del checkout si existen
    var checkoutData = sessionStorage.getItem('lapaz_checkout');
    if (checkoutData) {
      try {
        var items = JSON.parse(checkoutData);
        for (var ci = 0; ci < items.length; ci++) {
          data.items.push({
            id_paquete: items[ci].id,
            cantidad:   items[ci].cantidad,
            precio:     items[ci].precio
          });
        }
      } catch (e) {}
    }

    // Intentar POST a la API
    $.ajax({
      url: '/api/reservas',
      method: 'POST',
      contentType: 'application/json',
      data: JSON.stringify(data),
      timeout: 5000,
      success: function (res) {
        sessionStorage.removeItem('lapaz_checkout');
        localStorage.removeItem('lapaz_carrito');
        $mensaje
          .addClass('success')
          .html('<span>&#10003;</span> Nos comunicaremos con usted, gracias por su reserva.')
          .fadeIn(500);
        $form[0].reset();
        if (window.carrito) {
          window.carrito.items = [];
          window.carrito.guardar();
          window.carrito.actualizarUI();
        }
      },
      error: function () {
        // Fallback offline: guardar en localStorage
        var pendientes = JSON.parse(localStorage.getItem('lapaz_pendientes') || '[]');
        pendientes.push({ fecha: new Date().toISOString(), datos: data });
        localStorage.setItem('lapaz_pendientes', JSON.stringify(pendientes));
        $mensaje
          .addClass('success')
          .html('<span>&#10003;</span> Reserva guardada localmente. Se enviar\u00e1 cuando el servidor est\u00e9 disponible.')
          .fadeIn(500);
        $form[0].reset();
      },
      complete: function () {
        $btn.prop('disabled', false).text('Reservar');
        setTimeout(function () { $mensaje.fadeOut(500); }, 5000);
      }
    });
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

  // ============================================================
  // CARRITO DE RESERVAS - Módulo completo
  // ============================================================

  var carrito = {
    items: [],

    // Cargar del localStorage
    cargar: function () {
      try {
        var data = localStorage.getItem('lapaz_carrito');
        this.items = data ? JSON.parse(data) : [];
      } catch (e) {
        this.items = [];
      }
    },

    // Guardar en localStorage
    guardar: function () {
      localStorage.setItem('lapaz_carrito', JSON.stringify(this.items));
    },

    // Agregar ítem
    agregar: function (paquete) {
      var existente = this.items.find(function (i) { return i.id === paquete.id; });
      if (existente) {
        existente.cantidad += paquete.cantidad || 1;
      } else {
        this.items.push({
          id:       paquete.id,
          nombre:   paquete.nombre,
          precio:   paquete.precio,
          imagen:   paquete.imagen || '',
          cantidad: paquete.cantidad || 1
        });
      }
      this.guardar();
      this.actualizarUI();
      this.mostrarToast(paquete.nombre + ' agregado al carrito', 'success');
    },

    // Quitar ítem
    quitar: function (id) {
      this.items = this.items.filter(function (i) { return i.id !== id; });
      this.guardar();
      this.actualizarUI();
    },

    // Cambiar cantidad
    cambiarCantidad: function (id, delta) {
      var item = this.items.find(function (i) { return i.id === id; });
      if (!item) return;
      item.cantidad += delta;
      if (item.cantidad <= 0) {
        this.quitar(id);
        return;
      }
      this.guardar();
      this.actualizarUI();
    },

    // Vaciar carrito
    vaciar: function () {
      this.items = [];
      this.guardar();
      this.actualizarUI();
    },

    // Total
    total: function () {
      return this.items.reduce(function (sum, i) { return sum + (i.precio * i.cantidad); }, 0);
    },

    // Mostrar toast
    mostrarToast: function (mensaje, tipo) {
      tipo = tipo || 'info';
      var iconos = { success: '&#10003;', error: '&#10007;', info: '&#8505;' };
      var $toast = $(
        '<div class="toast-notification toast-' + tipo + '">' +
          '<span class="toast-icon">' + (iconos[tipo] || '&#8505;') + '</span>' +
          '<span class="toast-text">' + mensaje + '</span>' +
          '<button class="toast-close-btn">&times;</button>' +
        '</div>'
      );
      $('#toastContainer').append($toast);

      setTimeout(function () {
        $toast.addClass('toast-out');
        setTimeout(function () { $toast.remove(); }, 400);
      }, 3500);

      $toast.on('click', '.toast-close-btn', function () {
        $toast.addClass('toast-out');
        setTimeout(function () { $toast.remove(); }, 400);
      });
    },

    // Actualizar la UI del panel y el badge
    actualizarUI: function () {
      var totalItems = this.items.reduce(function (sum, i) { return sum + i.cantidad; }, 0);
      var $badge = $('#cartCount');
      $badge.text(totalItems);
      if (totalItems > 0) {
        $badge.addClass('pulse');
        setTimeout(function () { $badge.removeClass('pulse'); }, 400);
      }

      var $items = $('#cartItems');
      var $footer = $('#cartFooter');

      if (totalItems === 0) {
        $items.html(
          '<div class="cart-empty">' +
            '<svg width="48" height="48" fill="rgba(255,255,255,0.3)" viewBox="0 0 16 16">' +
              '<path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5zM3.102 4l1.313 7h8.17l1.313-7H3.102zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/>' +
            '</svg>' +
            '<p class="mt-2 mb-0">Tu carrito está vacío</p>' +
            '<small>Agrega paquetes desde la sección de Paquetes Turísticos</small>' +
          '</div>'
        );
        $footer.hide();
        return;
      }

      $footer.show();
      var html = '';
      for (var i = 0; i < this.items.length; i++) {
        var item = this.items[i];
        var imgSrc = item.imagen || 'imagenes/imagenes_centro/centro2.jpeg';
        html +=
          '<div class="cart-item" data-id="' + item.id + '">' +
            '<img class="cart-item-img" src="' + imgSrc + '" alt="' + item.nombre + '" loading="lazy">' +
            '<div class="cart-item-info">' +
              '<h6>' + item.nombre + '</h6>' +
              '<small>Bs. ' + item.precio.toFixed(2) + ' c/u</small>' +
              '<div class="cart-item-qty">' +
                '<button class="btn-qty-minus" data-id="' + item.id + '">-</button>' +
                '<span>' + item.cantidad + '</span>' +
                '<button class="btn-qty-plus" data-id="' + item.id + '">+</button>' +
              '</div>' +
            '</div>' +
            '<div class="cart-item-right">' +
              '<span class="item-precio">Bs. ' + (item.precio * item.cantidad).toFixed(2) + '</span>' +
              '<button class="btn-item-remove" data-id="' + item.id + '" title="Eliminar">&times;</button>' +
            '</div>' +
          '</div>';
      }
      $items.html(html);

      $('#cartTotal').text('Bs. ' + this.total().toFixed(2));
    }
  };

  // Inicializar carrito
  carrito.cargar();
  carrito.actualizarUI();

  // ============================================================
  // EVENTOS: Carrito toggle
  // ============================================================
  $(document).on('click', '#cartToggle', function () {
    $('#cartPanel').addClass('open');
    $('#cartOverlay').addClass('show');
    $('body').css('overflow', 'hidden');
  });

  function cerrarCarrito() {
    $('#cartPanel').removeClass('open');
    $('#cartOverlay').removeClass('show');
    $('body').css('overflow', '');
  }

  $(document).on('click', '#cartClose', cerrarCarrito);
  $(document).on('click', '#cartOverlay', cerrarCarrito);

  // Escape key
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape' && $('#cartPanel').hasClass('open')) {
      cerrarCarrito();
    }
  });

  // ============================================================
  // EVENTOS: Carrito cantidad +/- y eliminar
  // ============================================================
  $(document).on('click', '.btn-qty-plus', function () {
    var id = parseInt($(this).data('id'), 10);
    carrito.cambiarCantidad(id, 1);
  });

  $(document).on('click', '.btn-qty-minus', function () {
    var id = parseInt($(this).data('id'), 10);
    carrito.cambiarCantidad(id, -1);
  });

  $(document).on('click', '.btn-item-remove', function () {
    var id = parseInt($(this).data('id'), 10);
    carrito.quitar(id);
  });

  // ============================================================
  // EVENTO: Botón "Agregar al carrito" en paquetes
  // ============================================================
  $(document).on('click', '.btn-add-cart', function () {
    var $btn = $(this);
    var paquete = {
      id:       parseInt($btn.data('id'), 10),
      nombre:   $btn.data('nombre'),
      precio:   parseFloat($btn.data('precio')),
      imagen:   $btn.data('imagen') || '',
      cantidad: 1
    };
    carrito.agregar(paquete);

    // Feedback visual en el botón
    var textoOriginal = $btn.html();
    $btn.html('&#10003; Agregado');
    $btn.addClass('btn-ripple');
    setTimeout(function () {
      $btn.html(textoOriginal);
      $btn.removeClass('btn-ripple');
    }, 1200);
  });

  // ============================================================
  // EVENTO: Checkout - ir a formulario de reserva
  // ============================================================
  $(document).on('click', '#cartCheckout', function () {
    if (carrito.items.length === 0) {
      carrito.mostrarToast('El carrito está vacío', 'error');
      return;
    }

    // Guardar datos para la página de reserva
    sessionStorage.setItem('lapaz_checkout', JSON.stringify(carrito.items));
    cerrarCarrito();
    window.location.href = 'contactos.html';
  });

  // ============================================================
  // PARALLAX: Efecto de parallax en hero-home
  // ============================================================
  if ($('.hero-home').length && $(window).width() > 768) {
    $(window).on('scroll', function () {
      var scrollPos = $(this).scrollTop();
      $('.hero-home').css('background-position-y', -scrollPos * 0.35 + 'px');
    });
  }

  // ============================================================
  // COUNTER: Animación de contador numérico
  // ============================================================
  function animarContador($el, objetivo, duracion) {
    duracion = duracion || 1500;
    var inicio = 0;
    var paso = Math.ceil(objetivo / (duracion / 16));
    var $display = $el;

    function actualizar() {
      inicio += paso;
      if (inicio >= objetivo) {
        $display.text(objetivo);
        return;
      }
      $display.text(inicio);
      requestAnimationFrame(actualizar);
    }
    actualizar();
  }

  // Detectar contadores en vista
  var contadoresAnimados = false;
  function verificarContadores() {
    if (contadoresAnimados) return;
    $('.contador-auto').each(function () {
      var $el = $(this);
      var top = $el.offset().top;
      var scrollBottom = $(window).scrollTop() + $(window).height();
      if (top < scrollBottom - 50) {
        contadoresAnimados = true;
        animarContador($el, parseInt($el.data('objetivo'), 10) || 100, 1500);
      }
    });
  }

  $(window).on('scroll', verificarContadores);
  verificarContadores();

  // ============================================================
  // RIPPLE: Efecto ripple en botones
  // ============================================================
  $(document).on('click', '.btn-reserva, .btn-add-cart', function (e) {
    var $btn = $(this);
    var rect = $btn[0].getBoundingClientRect();
    var size = Math.max(rect.width, rect.height);
    var x = e.clientX - rect.left - size / 2;
    var y = e.clientY - rect.top - size / 2;

    var $ripple = $('<span class="ripple-effect"></span>');
    $ripple.css({
      width: size + 'px',
      height: size + 'px',
      left: x + 'px',
      top: y + 'px'
    });
    $btn.css('position', 'relative').append($ripple);
    setTimeout(function () { $ripple.remove(); }, 600);
  });

  // ============================================================
  // SHAKE: Efecto shake en formularios con error
  // ============================================================
  $(document).on('click', '.form-section form button[type="submit"]', function (e) {
    var $form = $(this).closest('form');
    var $inputs = $form.find('input, textarea, select');
    var valido = true;

    $inputs.each(function () {
      if ($(this).prop('required') && !$(this).val().trim()) {
        valido = false;
        $(this).addClass('shake');
        setTimeout(function () { $(this).removeClass('shake'); }.bind(this), 500);
      }
    });

    if (!valido) {
      e.preventDefault();
      carrito.mostrarToast('Completa todos los campos requeridos', 'error');
    }
  });

  // ============================================================
  // JQUERY: Efectos hover (mouseenter / mouseleave)
  // ============================================================
  $('.paquete').on('mouseenter', function () {
    var $header = $(this).find('.paquete-header');
    $header.stop(true).animate({ paddingLeft: '40px' }, 200);
  }).on('mouseleave', function () {
    var $header = $(this).find('.paquete-header');
    $header.stop(true).animate({ paddingLeft: '30px' }, 200);
  });

  // Efecto hover en imágenes del collage
  $('.imagen-con-nombre').on('mouseenter', function () {
    $(this).find('.nombre-lugar').stop(true).fadeIn(200);
  }).on('mouseleave', function () {
    $(this).find('.nombre-lugar').stop(true).fadeOut(200);
  });

  // ============================================================
  // JQUERY: $.getJSON — cargar datos desde archivo JSON
  // ============================================================
  $.getJSON('data/paquetes.json', function (data) {
    console.log('Paquetes cargados desde JSON:', data.length);

    // while — estructura de control para procesar datos
    var i = 0;
    var nombres = '';
    while (i < data.length) {
      nombres += (i > 0 ? ', ' : '') + data[i].nombre;
      i++;
    }
    console.log('Nombres (while loop):', nombres);

    // switch — estructura de control para ejemplo
    data.forEach(function (p) {
      var categoria = p.categoria;
      var tipo;
      switch (categoria) {
        case 'Miradores':
        case 'Valle de la Luna':
          tipo = 'Naturaleza';
          break;
        case 'Museos':
        case 'Centro Histórico':
          tipo = 'Cultura';
          break;
        default:
          tipo = 'Aventura';
      }
      p.tipo = tipo;
    });

    // Mostrar tipos en consola
    console.log('Tipos asignados (switch):',
      data.map(function (p) { return p.nombre + ' → ' + p.tipo; }).join(' | '));

    // (resumen JSON solo en consola — sección HTML oculta)
  }).fail(function () {
    console.log('JSON no disponible — usando datos locales');
  });

  // ============================================================
  // RECUPERAR CARRITO en contactos.html (checkout flow)
  // ============================================================
  if (currentPage === 'contactos.html') {
    var checkoutData = sessionStorage.getItem('lapaz_checkout');
    if (checkoutData) {
      try {
        var items = JSON.parse(checkoutData);
        if (items && items.length > 0) {
          var resumenHtml = '<div class="checkout-resumen" style="background:#f0f8f9;border-radius:12px;padding:20px;margin-bottom:25px;border:1px solid #d0e8eb;">' +
            '<h5 style="color:var(--primary);margin-bottom:15px;">Resumen de tu reserva</h5>';
          var totalCheckout = 0;
          for (var ci = 0; ci < items.length; ci++) {
            var it = items[ci];
            var subtotal = it.precio * it.cantidad;
            totalCheckout += subtotal;
            resumenHtml += '<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #e0e0e0;">' +
              '<span>' + it.nombre + ' <strong>x' + it.cantidad + '</strong></span>' +
              '<span>Bs. ' + subtotal.toFixed(2) + '</span>' +
              '</div>';
          }
          resumenHtml += '<div style="display:flex;justify-content:space-between;padding:10px 0;font-weight:700;font-size:1.1rem;color:var(--primary);">' +
            '<span>Total</span><span>Bs. ' + totalCheckout.toFixed(2) + '</span></div>';
          resumenHtml += '</div>';

          $('.form-section form').prepend(resumenHtml);

          // Agregar campo oculto con los items
          $('<input>').attr({ type: 'hidden', name: 'checkout_items', value: checkoutData }).appendTo('.form-section form');
        }
      } catch (e) {}
    }
  }

});
