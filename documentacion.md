# Documentación Técnica — LaPazUrbanaTravel

**Materia:** Diseño Web 2  
**Tecnologías:** HTML5, CSS3, JavaScript, jQuery, Bootstrap 5, PostgreSQL, FastAPI (Python)  

---

## Índice

1. [Estructura del proyecto](#1-estructura-del-proyecto)
2. [JavaScript / jQuery — efectos y funcionalidades](#2-javascript--jquery)
3. [CSS — animaciones y estilos](#3-css--animaciones)
4. [Backend FastAPI — API REST](#4-backend-fastapi)
5. [Base de datos PostgreSQL](#5-base-de-datos-postgresql)
6. [Carrito de reservas (flujo completo)](#6-carrito-de-reservas)

---

## 1. Estructura del proyecto

```
lapazurbana/
├── index.html                 # Página principal
├── LugaresVisitar.html        # Paquetes turísticos + botones carrito
├── contactos.html             # Formulario de reserva
├── header.html                # Navbar + carrito lateral + toast container
├── footer.html                # Pie de página
├── main.css                   # Todos los estilos + animaciones
├── script.js                  # Todo el JavaScript/jQuery
├── destinos.css               # Estilos de páginas de destino
├── run.py                     # Script para iniciar el servidor
├── backend/
│   ├── main.py                # App FastAPI (CORS + estáticos + routers)
│   ├── config.py              # Configuración de BD
│   ├── database.py            # asyncpg pool + helpers
│   ├── schemas.py             # Modelos Pydantic
│   └── routers/
│       ├── paquetes.py        # API de paquetes
│       └── reservas.py        # API de reservas (CRUD)
├── database/
│   ├── schema.sql             # Creación de tablas PostgreSQL
│   ├── seeds.sql              # Datos de ejemplo
│   └── config.php             # (legado PHP, ya no se usa)
├── imagenes/                  # Imágenes del sitio
└── docker-compose.yml         # Orquestación Docker
```

---

## 2. JavaScript / jQuery

Todo el código JavaScript está en **`script.js`**, ejecutado dentro de `$(document).ready(function () { ... })`.

### 2.1 Navegación activa (BOM)

**Ubicación:** `script.js` — líneas 3-15

```javascript
var currentPage = window.location.pathname.split('/').pop();
```

**Qué hace:** Detecta qué página HTML está abierta usando `window.location.pathname` y marca el enlace correspondiente en el navbar agregando la clase `active` y el atributo `aria-current="page"`.

**Técnica:** BOM (Browser Object Model) — `window.location`

---

### 2.2 Scroll to top (BOM + jQuery animate)

**Ubicación:** `script.js` — líneas 25-40

```javascript
$(window).on('scroll', function () {
    if ($(this).scrollTop() > 300) $('.scroll-top').fadeIn(300);
    else $('.scroll-top').fadeOut(300);
});

$(document).on('click', '.scroll-top', function () {
    $('html, body').animate({ scrollTop: 0 }, 600);
});
```

**Qué hace:** Muestra/oculta un botón flotante al hacer scroll. Al clickearlo, anima el scroll hacia arriba.

**Técnicas:**
- `$(window).scrollTop()` — BOM, posición actual del scroll
- `.fadeIn()` / `.fadeOut()` — efecto jQuery de opacidad
- `.animate()` — animación jQuery de propiedades CSS

---

### 2.3 Cerrar menú móvil al navegar (BOM + DOM)

**Ubicación:** `script.js` — líneas 44-50

```javascript
$(document).on('click', '.navbar .nav-link', function () {
    var navbarCollapse = document.getElementById('mainNavbar');
    if (navbarCollapse && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(navbarCollapse, { toggle: false }).hide();
    }
});
```

**Qué hace:** Cuando el usuario elige una página en el menú móvil, lo cierra automáticamente.

**Técnicas:** Bootstrap Collapse API + DOM (`getElementById`)

---

### 2.4 Resize — reset navbar (BOM)

**Ubicación:** `script.js` — líneas 55-62

```javascript
$(window).on('resize', function () {
    if ($(window).width() > 992) { /* oculta el menú */ }
});
```

**Qué hace:** Si el usuario redimensiona la ventana a escritorio, fuerza el cierre del menú móvil.

**Técnicas:** `$(window).width()` + evento `resize` de BOM

---

### 2.5 DataTables (jQuery plugin)

**Ubicación:** `script.js` — líneas 67-76

```javascript
$('#tabla-paquetes').DataTable({
    language: { url: '//cdn.datatables.net/plug-ins/1.13.6/i18n/es-ES.json' },
    pageLength: 5,
    ...
});
```

**Qué hace:** Inicializa la tabla comparativa de paquetes con búsqueda, ordenamiento y paginación.

**Técnicas:** Plugin jQuery **DataTables** con idioma español

---

### 2.6 Slick Slider (jQuery plugin)

**Ubicación:** `script.js` — líneas 81-98

```javascript
$('.slick-slider').slick({
    slidesToShow: 3,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [ ... ]
});
```

**Qué hace:** Carrusel de imágenes con autoplay, flechas y dots. Se adapta a 2 slides en tablet y 1 en móvil.

**Técnicas:** Plugin jQuery **Slick Slider** + diseño responsive

---

### 2.7 Select2 (jQuery plugin)

**Ubicación:** `script.js` — líneas 103-110

```javascript
$('#destino-select').select2({
    placeholder: 'Seleccione un destino',
    allowClear: true,
    language: 'es'
});
```

**Qué hace:** Convierte el `<select>` del formulario en un buscador con diseño moderno.

**Técnicas:** Plugin jQuery **Select2**

---

### 2.8 Lightbox (jQuery plugin)

**Ubicación:** `script.js` — líneas 115-123

```javascript
lightbox.option({
    resizeDuration: 300,
    wrapAround: true,
    albumLabel: 'Imagen %1 de %2'
});
```

**Qué hace:** Configura el visor de imágenes en galerías con navegación entre fotos.

**Técnicas:** Plugin **Lightbox2**

---

### 2.9 Formulario — fadeIn / fadeOut (jQuery effects)

**Ubicación:** `script.js` — líneas 129-170

```javascript
$('.form-section form').on('submit', function (e) {
    e.preventDefault();
    $mensaje.fadeIn(500).delay(4000).fadeOut(500);
});
```

**Qué hace:** Envía los datos del formulario a la API via AJAX. Si la API no responde, guarda los datos en `localStorage` como respaldo y muestra un mensaje de éxito.

**Técnicas:** `.fadeIn()`, `.fadeOut()`, `.delay()`, AJAX `$.ajax()`

---

### 2.10 slideUp / slideDown (jQuery effects)

**Ubicación:** `script.js` — líneas 174-187

```javascript
$(document).on('click', '.btn-expandir', function () {
    var target = $(this).data('target');
    $target.slideToggle(400);
});
```

**Qué hace:** Expande/contrae secciones de contenido con una animación deslizante.

**Técnicas:** `.slideUp()`, `.slideDown()`, `.slideToggle()`

---

### 2.11 Animación al hacer scroll (jQuery animate)

**Ubicación:** `script.js` — líneas 192-209

```javascript
function animarAlScroll() {
    $('.animar-entrada').each(function () {
        if (elementTop < scrollTop + windowHeight - 100) {
            $(this).animate({ opacity: 1, transform: 'translateY(0)' }, 600);
        }
    });
}
```

**Qué hace:** Los elementos con clase `.animar-entrada` aparecen deslizándose desde abajo cuando el usuario hace scroll hasta ellos.

**Técnicas:** `.animate()` + evento `scroll` + cálculo de posición con `$(window).scrollTop()` y `$(element).offset().top`

---

### 2.12 DOM manipulation — año dinámico en footer

**Ubicación:** `script.js` — líneas 214-220

```javascript
var year = new Date().getFullYear();
$('.footer-bottom p').each(function () {
    $(this).text($(this).text().replace('2025', year));
});
```

**Qué hace:** Reemplaza el año 2025 por el año actual automáticamente.

**Técnicas:** `Date().getFullYear()` + `.text()` + DOM manipulation

---

### 2.13 Bienvenida con sessionStorage (BOM)

**Ubicación:** `script.js` — líneas 225-234

```javascript
if (currentPage === 'index.html' && !sessionStorage.getItem('bienvenido')) {
    $('.hero-content').prepend('<div class="bienvenida-alerta">...</div>');
    sessionStorage.setItem('bienvenido', 'true');
}
```

**Qué hace:** Muestra un mensaje de bienvenida en la homepage solo una vez por sesión.

**Técnicas:** BOM `sessionStorage`, DOM `.prepend()`

---

### 2.14 Efecto máquina de escribir (jQuery + setTimeout)

**Ubicación:** `script.js` — líneas 238-251

```javascript
function escribir() {
    if (i < textoOriginal.length) {
        $('.tipo-maquina').append(textoOriginal.charAt(i));
        i++;
        setTimeout(escribir, 50);
    }
}
```

**Qué hace:** El texto del hero se escribe letra por letra simulando una máquina de escribir.

**Técnicas:** `setTimeout()` recursivo + `.append()` + `.charAt()`

---

### 2.15 Detectar conexión (BOM navigator)

**Ubicación:** `script.js` — líneas 256-266

```javascript
if (navigator.onLine) {
    console.log('Conectado a Internet');
} else {
    $('.form-section').prepend('<div class="form-mensaje error">Sin conexión</div>');
}
```

**Qué hace:** Si el usuario está offline, muestra una advertencia en el formulario.

**Técnicas:** BOM `navigator.onLine`

---

### 2.16 Carrito de reservas (módulo completo)

**Ubicación:** `script.js` — líneas 272-337

```javascript
var carrito = {
    items: [],
    cargar: function () { /* carga desde localStorage */ },
    guardar: function () { /* guarda en localStorage */ },
    agregar: function (paquete) { /* agrega ítem */ },
    quitar: function (id) { /* elimina ítem */ },
    cambiarCantidad: function (id, delta) { /* +/- cantidad */ },
    vaciar: function () { /* vacía todo */ },
    total: function () { /* calcula total */ },
    mostrarToast: function (mensaje, tipo) { /* notificación */ },
    actualizarUI: function () { /* renderiza el panel */ }
};
```

**Qué hace:** Módulo completo de carrito con persistencia en `localStorage`. Permite agregar/quitar paquetes, cambiar cantidades, calcular total y mostrar notificaciones toast.

**Técnicas:**
- `localStorage.getItem/setItem` — persistencia
- DOM manipulation: `.html()`, `.append()`, `.show()`, `.hide()`
- Event delegation: `$(document).on('click', '.btn-qty-plus', ...)`
- Reducción: `.reduce()` para sumar totales

---

### 2.17 Carrito — eventos de UI

**Ubicación:** `script.js` — líneas 342-392

```javascript
$(document).on('click', '#cartToggle', function () { /* abre panel */ });
$(document).on('click', '#cartClose', cerrarCarrito);
$(document).on('keydown', function (e) { if (e.key === 'Escape') cerrarCarrito(); });
$(document).on('click', '.btn-qty-plus', function () { ... });
$(document).on('click', '.btn-add-cart', function () { ... });
```

**Qué hace:** Maneja todos los eventos del carrito: abrir/cerrar panel, tecla Escape, modificar cantidades, eliminar items, y agregar desde botones en paquetes.

**Técnicas:** Event delegation de jQuery, BOM `keydown`

---

### 2.18 Checkout — redirección con sessionStorage

**Ubicación:** `script.js` — líneas 398-410

```javascript
$(document).on('click', '#cartCheckout', function () {
    sessionStorage.setItem('lapaz_checkout', JSON.stringify(carrito.items));
    window.location.href = 'contactos.html';
});
```

**Qué hace:** Guarda los items del carrito en `sessionStorage` y redirige al formulario de contacto.

**Técnicas:** BOM `sessionStorage`, `window.location`

---

### 2.19 Parallax scroll (jQuery + CSS)

**Ubicación:** `script.js` — líneas 416-421

```javascript
if ($('.hero-home').length && $(window).width() > 768) {
    $(window).on('scroll', function () {
        $('.hero-home').css('background-position-y', -scrollPos * 0.35 + 'px');
    });
}
```

**Qué hace:** El fondo del hero se mueve más lento que el scroll, creando efecto de profundidad (parallax).

**Técnicas:** Evento `scroll` + `.css()` + cálculo de posición

---

### 2.20 Contadores animados (requestAnimationFrame)

**Ubicación:** `script.js` — líneas 427-451

```javascript
function animarContador($el, objetivo, duracion) {
    function actualizar() {
        inicio += paso;
        if (inicio >= objetivo) { $display.text(objetivo); return; }
        $display.text(inicio);
        requestAnimationFrame(actualizar);
    }
    actualizar();
}
```

**Qué hace:** Los números en las estadísticas (paquetes, destinos, viajeros) cuentan desde 0 hasta su valor final cuando aparecen en pantalla.

**Técnicas:** `requestAnimationFrame()` para animación fluida, `$(window).scrollTop()` + `offset().top` para detectar visibilidad

---

### 2.21 Ripple effect en botones (jQuery + CSS)

**Ubicación:** `script.js` — líneas 457-472

```javascript
$(document).on('click', '.btn-reserva, .btn-add-cart', function (e) {
    var $ripple = $('<span class="ripple-effect"></span>');
    $ripple.css({ width: size + 'px', height: size + 'px', left: x + 'px', top: y + 'px' });
    $btn.append($ripple);
    setTimeout(function () { $ripple.remove(); }, 600);
});
```

**Qué hace:** Al hacer clic en un botón, aparece una onda expansiva desde el punto de clic.

**Técnicas:** DOM manipulation (`append`, `remove`), `getBoundingClientRect()` para posición del clic

---

### 2.22 Shake en inputs inválidos (jQuery + CSS)

**Ubicación:** `script.js` — líneas 478-493

```javascript
$(document).on('click', '.form-section form button[type="submit"]', function () {
    $inputs.each(function () {
        if ($(this).prop('required') && !$(this).val().trim()) {
            $(this).addClass('shake');
            setTimeout(function () { $(this).removeClass('shake'); }.bind(this), 500);
        }
    });
});
```

**Qué hace:** Si hay campos requeridos vacíos al enviar el formulario, se sacuden con una animación.

**Técnicas:** `.addClass()`, `.removeClass()`, animación CSS `@keyframes shake`

---

### 2.23 Checkout resumen en contactos.html (DOM)

**Ubicación:** `script.js` — líneas 499-528

```javascript
var checkoutData = sessionStorage.getItem('lapaz_checkout');
if (checkoutData) {
    // Inyecta un resumen con los items antes del formulario
    $('.form-section form').prepend(resumenHtml);
}
```

**Qué hace:** Si el usuario llegó desde el carrito, muestra un resumen de su reserva antes del formulario.

**Técnicas:** DOM `.prepend()`, `sessionStorage`

---

## 3. CSS — animaciones

Todas definidas en **`main.css`**.

### 3.1 Pulse en badge del carrito

```css
@keyframes cartPulse {
    0%   { transform: scale(1); }
    50%  { transform: scale(1.4); }
    100% { transform: scale(1); }
}
```

**Ubicación:** `main.css` — línea 590  
**Uso:** Se activa con JS al agregar items al carrito.

---

### 3.2 Cart item slide-in

```css
@keyframes cartItemIn {
    from { opacity: 0; transform: translateX(30px); }
    to   { opacity: 1; transform: translateX(0); }
}
```

**Ubicación:** `main.css` — línea 678  
**Uso:** Cada ítem del carrito aparece deslizándose desde la derecha.

---

### 3.3 Toast — entrada y salida

```css
@keyframes toastIn {
    from { opacity: 0; transform: translateX(100px); }
    to   { opacity: 1; transform: translateX(0); }
}
@keyframes toastOut {
    from { opacity: 1; transform: translateX(0); }
    to   { opacity: 0; transform: translateX(100px); }
}
```

**Ubicación:** `main.css` — líneas 782, 786  
**Uso:** Notificaciones toast que aparecen desde la derecha y se desvanecen.

---

### 3.4 Ripple

```css
@keyframes rippleAnim {
    to { transform: scale(4); opacity: 0; }
}
```

**Ubicación:** `main.css` — línea 804  
**Uso:** Onda expansiva en botones al hacer clic.

---

### 3.5 Shake

```css
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%      { transform: translateX(-8px); }
    40%      { transform: translateX(8px); }
    60%      { transform: translateX(-6px); }
    80%      { transform: translateX(6px); }
}
```

**Ubicación:** `main.css` — línea 814  
**Uso:** Campos de formulario inválidos se sacuden.

---

### 3.6 Hover en collage (homepage)

```css
.collage img:hover {
    transform: scale(1.1) rotate(0deg);
    border-color: var(--accent-light);
}
```

**Ubicación:** `main.css` — línea 183  
**Uso:** Las imágenes del collage se agrandan al pasar el mouse.

---

### 3.7 Hover en galería Valle de la Luna

```css
.galeria-luna img:hover {
    transform: scale(1.12) rotate(3deg) translateY(-8px);
    box-shadow: 0 15px 30px rgba(102,204,255,0.9);
    filter: drop-shadow(0 0 0.5rem #66ccffdd) brightness(1.15);
}
```

**Ubicación:** `main.css` — línea 365  
**Uso:** Efecto de hover con rotación, sombra neón y brillo.

---

### 3.8 Transiciones suaves (variables CSS)

```css
--transition: 0.3s ease;
--shadow: 0 4px 20px rgba(0,0,0,0.1);
--shadow-hover: 0 8px 30px rgba(0,0,0,0.15);
--radius: 12px;
```

**Ubicación:** `main.css` — líneas 15-17  
**Uso:** Consistencia visual en todas las tarjetas, botones y sombras.

---

## 4. Backend FastAPI

**Ubicación:** `backend/`

### 4.1 main.py — punto de entrada

```python
app = FastAPI(title="LaPazUrbanaTravel API")
app.add_middleware(CORSMiddleware, allow_origins=["*"], ...)
app.include_router(paquetes.router, prefix="/api/paquetes")
app.include_router(reservas.router, prefix="/api/reservas")
app.mount("/", StaticFiles(directory=frontend_dir, html=True), name="frontend")
```

**Qué hace:**
- Configura CORS para peticiones desde cualquier origen
- Monta las rutas de la API bajo `/api/`
- Sirve los archivos HTML/CSS/JS estáticos desde la raíz del proyecto
- Inicia/cierra la conexión a PostgreSQL con el ciclo de vida `lifespan`

### 4.2 API endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/api/paquetes` | Lista todos los paquetes |
| `GET` | `/api/paquetes/{id}` | Paquete por ID |
| `GET` | `/api/reservas` | Lista todas las reservas |
| `GET` | `/api/reservas/{id}` | Reserva con detalle y cliente |
| `POST` | `/api/reservas` | Crea reserva (cliente + items) |
| `PUT` | `/api/reservas/{id}` | Actualiza estado |
| `DELETE` | `/api/reservas/{id}` | Cancela reserva |
| `GET` | `/docs` | Documentación Swagger automática |

---

## 5. Base de datos PostgreSQL

**Ubicación:** `database/schema.sql`

### 5.1 Tablas

| Tabla | Columnas | Función |
|-------|----------|---------|
| `categorias` | id, nombre, slug, descripcion | Categorías de paquetes |
| `paquetes` | id, id_categoria, nombre, precio, duracion, imagen, ... | Paquetes turísticos |
| `clientes` | id, nombre, telefono, email | Clientes que reservan |
| `reservas` | id, id_cliente, total, estado, fecha_reserva, mensaje | Cabecera de reserva |
| `detalle_reserva` | id, id_reserva, id_paquete, cantidad, subtotal | Líneas de cada reserva |

### 5.2 Trigger automático

```sql
CREATE TRIGGER trg_actualizar_total
    AFTER INSERT ON detalle_reserva
    FOR EACH ROW
    EXECUTE FUNCTION trigger_actualizar_total();
```

**Qué hace:** Al insertar un detalle, recalcula automáticamente el total de la reserva.

---

## 6. Carrito de reservas

### Flujo completo

```
Usuario navega en LugaresVisitar.html
         │
         ▼
Click "Agregar al carrito"
         │
         ▼
script.js: carrito.agregar()
   ├── Guarda en localStorage (lapaz_carrito)
   ├── Actualiza badge con contador + animación pulse
   └── Muestra toast notification "agregado al carrito"
         │
         ▼
Click icono carrito (navbar)
         │
         ▼
Abre panel lateral (cart-panel)
   ├── Muestra items con imagen, nombre, precio
   ├── Botones +/- para cambiar cantidad
   ├── Botón eliminar (×)
   └── Total actualizado en tiempo real
         │
         ▼
Click "Ir a reservar"
         │
         ▼
sessionStorage → contactos.html
   ├── Inyecta resumen de la reserva
   └── Formulario con datos del cliente
         │
         ▼
Submit → POST /api/reservas (AJAX)
         │
         ▼
FastAPI recibe → transacción PostgreSQL
   ├── Crea cliente
   ├── Crea reserva
   ├── Crea detalle (items)
   └── Calcula total automáticamente
         │
         ▼
Respuesta → toast de éxito
         │
         ▼
Limpia carrito (localStorage + sessionStorage)
```

### Archivos involucrados

| Archivo | Rol en el carrito |
|---------|-------------------|
| `header.html` | Icono SVG con badge, panel lateral, overlay, toast container |
| `script.js` | Módulo `carrito` (agregar, quitar, actualizarUI, localStorage) |
| `main.css` | Estilos del panel, overlay, items, badge, toast, animaciones |
| `LugaresVisitar.html` | Botones `.btn-add-cart` con data-atributos |
| `contactos.html` | Formulario que recibe el checkout |
| `backend/routers/reservas.py` | API que guarda la reserva en PostgreSQL |

---

*Documentación generada para la materia Diseño Web 2 — UPDS*
