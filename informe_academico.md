# INFORME DE PROYECTO FINAL

## LaPazUrbanaTravel — Sistema de Reservas Turísticas

---

**Matería:** Diseño Web 2  
**Carrera:** Ingeniería de Sistemas  
**Universidad:** Universidad Privada Domingo Savio (UPDS) — La Paz  
**Gestión:** 2026

---

## Índice

1. [Capítulo 1: Introducción](#capítulo-1-introducción)
   - 1.1 Antecedentes
   - 1.2 Problemática
   - 1.3 Pregunta de Investigación
   - 1.4 Objetivo General
   - 1.5 Objetivos Específicos
2. [Capítulo 2: Marco Teórico](#capítulo-2-marco-teórico)
   - 2.1 HTML5
   - 2.2 CSS3
   - 2.3 JavaScript
   - 2.4 jQuery
   - 2.5 Bootstrap 5
   - 2.6 FastAPI (Python)
   - 2.7 PostgreSQL
   - 2.8 Docker
3. [Capítulo 3: Marco Aplicativo](#capítulo-3-marco-aplicativo)
   - 3.1 Estructura del proyecto
   - 3.2 Frontend — HTML y CSS
   - 3.3 JavaScript y jQuery — efectos y funcionalidades
   - 3.4 Carrito de reservas
   - 3.5 Backend — FastAPI
   - 3.6 Base de datos — PostgreSQL
   - 3.7 Checklist de implementación
4. [Bibliografía](#bibliografía)

---

## Capítulo 1: Introducción

### 1.1 Antecedentes

La ciudad de La Paz, sede de gobierno de Bolivia, es uno de los destinos turísticos más importantes del país. Cuenta con una riqueza cultural, histórica y natural que incluye miradores panorámicos, museos coloniales, el sistema de teleférico más grande del mundo, y formaciones geológicas únicas como el Valle de la Luna. Sin embargo, la oferta de servicios turísticos en línea para la ciudad de La Paz se encuentra fragmentada y carece de plataformas web modernas que integren la visualización de paquetes, la reserva de servicios y la gestión de datos de manera eficiente.

Actualmente, muchos operadores turísticos locales dependen de reservas telefónicas o presenciales, lo que limita el alcance a turistas nacionales e internacionales que prefieren la planificación digital de sus viajes.

### 1.2 Problemática

Los turistas que desean visitar La Paz enfrentan las siguientes dificultades:

- **Falta de centralización:** No existe una plataforma única que agrupe los principales paquetes turísticos de la ciudad.
- **Proceso de reserva manual:** La mayoría de las reservas se realizan por teléfono o WhatsApp, sin un registro digital automatizado.
- **Ausencia de interacción moderna:** Las páginas existentes carecen de efectos visuales atractivos (animaciones, carruseles, transiciones) que mejoren la experiencia de usuario.
- **Inexistencia de un carrito de compras:** No hay forma de seleccionar múltiples paquetes y gestionar una reserva con varios items antes de confirmar.

### 1.3 Pregunta de Investigación

¿Cómo desarrollar una plataforma web moderna e interactiva que centralice la oferta de paquetes turísticos de La Paz, permita la reserva en línea con un carrito de compras y gestione los datos mediante una base de datos relacional?

### 1.4 Objetivo General

Desarrollar un sistema web de reservas turísticas para la ciudad de La Paz que integre un frontend moderno con HTML5, CSS3, JavaScript, jQuery y Bootstrap 5, un backend API REST con FastAPI (Python) y una base de datos PostgreSQL, permitiendo a los usuarios visualizar paquetes, gestionar un carrito de reservas y realizar reservas en línea.

### 1.5 Objetivos Específicos

1. Diseñar una interfaz web responsiva utilizando HTML5, CSS3 y Bootstrap 5 que se adapte a dispositivos móviles y de escritorio.
2. Implementar efectos visuales modernos con JavaScript y jQuery, incluyendo animaciones al scroll, parallax, contadores animados, ripple, shake, carruseles y máquina de escribir.
3. Desarrollar un módulo de carrito de reservas con persistencia en localStorage, panel lateral, notificaciones toast y flujo de checkout.
4. Crear una API REST con FastAPI (Python) que gestione paquetes turísticos y reservas, con conexión asíncrona a PostgreSQL.
5. Diseñar e implementar una base de datos PostgreSQL normalizada con tablas, índices y triggers para el almacenamiento de paquetes, clientes y reservas.
6. Utilizar plugins jQuery (DataTables, Slick Slider, Select2, Lightbox) para mejorar la funcionalidad del sitio.
7. Cargar datos dinámicamente desde archivos JSON utilizando `$.getJSON()` y procesarlos con estructuras de control (`while`, `switch`).

---

## Capítulo 2: Marco Teórico

### 2.1 HTML5

HTML5 (HyperText Markup Language, versión 5) es el lenguaje estándar para la estructuración y presentación de contenido en la web. Proporciona etiquetas semánticas como `<header>`, `<section>`, `<footer>`, `<main>`, `<nav>` que permiten una mejor organización del contenido y accesibilidad. HTML5 también incluye soporte nativo para formularios avanzados, elementos multimedia (`<video>`, `<audio>`) y gráficos vectoriales (`<canvas>`, `<svg>`).

**Uso en el proyecto:**
- Estructura semántica con `<header>`, `<section>`, `<footer>`, `<main>`, `<nav>`
- Formularios con validación HTML5 (`required`, `type="email"`, `type="tel"`, `pattern`)
- Imágenes responsivas con atributos `src`, `alt`, `loading="lazy"`
- Galerías con enlaces a imágenes y atributos `data-lightbox`

### 2.2 CSS3

CSS3 (Cascading Style Sheets, versión 3) es el lenguaje utilizado para describir la presentación visual de documentos HTML. CSS3 introduce características modernas como animaciones (`@keyframes`), transiciones, flexbox, grid layout, variables CSS, sombras, gradientes, bordes redondeados y media queries para diseño responsivo.

**Uso en el proyecto:**
- Variables CSS para paleta de colores y valores reutilizables (`--primary`, `--shadow`, `--radius`)
- Flexbox para navbar, collage, galerías y footer
- Grid para galería del Valle de la Luna
- Animaciones `@keyframes` para pulse, cartItemIn, toastIn/Out, rippleAnim, shake
- Transiciones suaves (`transition: 0.3s ease`)
- Media queries para responsive a 768px y 480px
- Propiedad `float` para imágenes flotantes con texto alrededor
- `counter-reset` y `counter-increment` para listas numeradas personalizadas

### 2.3 JavaScript

JavaScript es un lenguaje de programación interpretado que se ejecuta en el navegador del cliente. Permite crear páginas web interactivas manipulando el DOM (Document Object Model), respondiendo a eventos del usuario, y comunicándose con servidores mediante AJAX. Las estructuras de control fundamentales incluyen condicionales (`if/else`, `switch`) e iterativas (`for`, `while`).

**Uso en el proyecto:**
- Estructuras `if/else` para validaciones y lógica condicional
- Estructuras `for` y `while` para iterar sobre arrays
- Estructura `switch` para clasificación de paquetes por categoría
- `try/catch` para manejo de errores en AJAX y JSON
- BOM (Browser Object Model): `window.location`, `window.scrollTop`, `navigator.onLine`, `sessionStorage`, `localStorage`
- DOM manipulation: `getElementById`, `innerHTML`, `prepend`, `append`

### 2.4 jQuery

jQuery es una biblioteca de JavaScript que simplifica la manipulación del DOM, el manejo de eventos, las animaciones y las peticiones AJAX. Su sintaxis permite seleccionar elementos con selectores CSS (`$('.clase')`) y encadenar métodos. jQuery también cuenta con un ecosistema de plugins que extienden su funcionalidad.

**Uso en el proyecto:**
- **Efectos:** `.fadeIn()`, `.fadeOut()`, `.slideUp()`, `.slideDown()`, `.animate()`, `.delay()`
- **Eventos:** `.on('click')`, `.on('keydown')`, `.on('scroll')`, `.on('mouseenter')`, `.on('mouseleave')`, `.on('submit')`, `.on('resize')`
- **AJAX:** `$.ajax()` para POST a la API, `$.getJSON()` para carga de datos
- **Plugins:**
  - **DataTables:** Tabla con búsqueda, ordenamiento y paginación
  - **Slick Slider:** Carrusel de imágenes responsivo con autoplay
  - **Select2:** Buscador en select del formulario
  - **Lightbox2:** Visor de imágenes en galerías con navegación
- **Event delegation:** `$(document).on('click', '.btn-add-cart', ...)` para elementos dinámicos

### 2.5 Bootstrap 5

Bootstrap es un framework de código abierto para desarrollo frontend que proporciona componentes HTML, CSS y JavaScript reutilizables. Bootstrap 5 utiliza un sistema de grillas de 12 columnas basado en flexbox, clases utilitarias para diseño responsivo, y componentes como navbar, cards, tablas, formularios, carruseles y modales.

**Uso en el proyecto:**
- Sistema de grillas (`container`, `row`, `col-*`) para layout responsivo
- Componentes: `navbar`, `card`, `carousel`, `table`, `form-control`, `badge`
- Clases utilitarias: `d-flex`, `gap-*`, `shadow-*`, `rounded-*`, `text-center`
- Navbar responsivo con toggler para mobile
- Carrusel nativo (`data-bs-ride="carousel"`) para slider de destinos

### 2.6 FastAPI (Python)

FastAPI es un framework web moderno y rápido para construir APIs con Python 3.8+ basado en Starlette y Pydantic. Se caracteriza por su alto rendimiento (comparable a Node.js), validación automática de datos con type hints, documentación interactiva generada automáticamente (Swagger), y soporte nativo para async/await.

**Uso en el proyecto:**
- API REST con 7 endpoints para paquetes y reservas
- Validación de datos con Pydantic models
- Conexión asíncrona a PostgreSQL con asyncpg y connection pool
- CORS middleware para peticiones desde cualquier origen
- Servicio de archivos estáticos (HTML, CSS, JS, imágenes)
- Documentación Swagger automática en `/docs`
- Manejo de errores con códigos HTTP (200, 201, 400, 404, 500)

### 2.7 PostgreSQL

PostgreSQL es un sistema de gestión de bases de datos relacional y orientado a objetos, de código abierto. Destaca por su cumplimiento de estándares ACID, soporte para transacciones, integridad referencial mediante claves foráneas, índices, funciones almacenadas, triggers, y tipos de datos avanzados como JSON, arrays y rangos.

**Uso en el proyecto:**
- 5 tablas normalizadas con claves foráneas (`categorias`, `paquetes`, `clientes`, `reservas`, `detalle_reserva`)
- Índices en columnas de búsqueda frecuente (FKs, estado)
- Función `calcular_total_reserva()` para cálculo automático de totales
- Trigger `trg_actualizar_total` que recalcula el total al insertar detalle
- Transacciones en la creación de reservas (cliente + reserva + detalle)

### 2.8 Docker

Docker es una plataforma de contenedores que permite empaquetar aplicaciones con sus dependencias en unidades estandarizadas llamadas contenedores. Esto garantiza que la aplicación se ejecute de manera consistente en cualquier entorno.

**Uso en el proyecto:**
- Contenedor PostgreSQL imagen oficial `postgres:16`
- `docker-compose.yml` para orquestar PostgreSQL + PHP Apache (alternativa)
- Puerto mapeado `5433:5432` para acceso local a la BD
- Health check y dependencias entre servicios

---

## Capítulo 3: Marco Aplicativo

### 3.1 Estructura del proyecto

El proyecto se organiza en una arquitectura de frontend HTML/CSS/JS con backend API REST independiente:

```
lapazurbana/
├── index.html                 # Página principal (hero + carrusel + collage + stats)
├── LugaresVisitar.html        # Paquetes turísticos + botones carrito + datos JSON
├── contactos.html             # Formulario de reserva + mapa + redes
├── header.html                # Navbar + carrito lateral + toast container
├── footer.html                # Pie de página
├── main.css                   # Estilos globales y animaciones
├── script.js                  # Lógica JavaScript/jQuery completa
├── data/paquetes.json         # Archivo JSON con datos de paquetes
├── backend/                   # API REST con FastAPI
│   ├── main.py, config.py, database.py, schemas.py
│   └── routers/ (paquetes.py, reservas.py)
├── database/                  # Scripts SQL
│   ├── schema.sql, seeds.sql
└── imagenes/                  # Recursos multimedia
```

### 3.2 Frontend — HTML y CSS

#### HTML semántico

Se utilizó HTML5 con etiquetas semánticas para estructurar el contenido:

- `<header>` — envuelve el navbar con el menú de navegación y el carrito
- `<main>` — contenido principal de cada página
- `<section>` — divide las secciones temáticas (hero, collage, stats, paquetes)
- `<footer>` — información de contacto, redes sociales y copyright
- `<nav>` — menú de navegación responsivo con Bootstrap

#### CSS con variables y diseño responsivo

```css
:root {
  --primary: #037F8C;
  --primary-light: #03A6A6;
  --accent: #8C402E;
  --shadow: 0 4px 20px rgba(0,0,0,0.1);
  --transition: 0.3s ease;
  --radius: 12px;
}
```

Las media queries garantizan la correcta visualización en:

- **Escritorio** (> 992px): layout completo con navbar expandido
- **Tablet** (768px): collage y galerías se reajustan
- **Móvil** (< 480px): carrito a pantalla completa, imágenes sin float

#### Imágenes flotantes

Se implementaron imágenes con propiedad `float` para que el texto fluya alrededor de ellas:

```html
<div class="descripcion-flotante clearfix">
  <img src="imagenes/..." alt="..." class="img-float-left">
  <p>Texto que rodea la imagen...</p>
</div>
```

### 3.3 JavaScript y jQuery — efectos y funcionalidades

| Efecto | Función | Archivo:línea |
|--------|---------|---------------|
| Scroll to top | Botón flotante que anima el scroll al inicio | `script.js:38` |
| Máquina de escribir | Texto del hero se escribe letra por letra | `script.js:238` |
| Animación al scroll | Elementos aparecen desde abajo al hacer scroll | `script.js:192` |
| Parallax | Fondo del hero se mueve más lento que el scroll | `script.js:416` |
| Contadores animados | Números cuentan desde 0 usando requestAnimationFrame | `script.js:427` |
| Ripple | Onda expansiva al hacer clic en botones | `script.js:457` |
| Shake | Campos inválidos se sacuden al enviar formulario | `script.js:478` |
| Toast | Notificaciones emergentes desde la derecha | `script.js:382` |
| Hover | mouseenter/mouseleave en paquetes y collage | `script.js:536` |
| $.getJSON + while + switch | Carga datos JSON y los procesa | `script.js:555` |
| slideUp/slideDown | Secciones expandibles | `script.js:174` |
| fadeIn/fadeOut | Mensajes de formulario | `script.js:129` |

#### Carga de datos JSON

```javascript
$.getJSON('data/paquetes.json', function (data) {
    var i = 0;
    while (i < data.length) {
        nombres += data[i].nombre;
        i++;
    }
    data.forEach(function (p) {
        switch (p.categoria) {
            case 'Miradores': p.tipo = 'Naturaleza'; break;
            case 'Museos':    p.tipo = 'Cultura';    break;
            default:          p.tipo = 'Aventura';
        }
    });
    $('#json-data').html(tarjetasHTML);
});
```

### 3.4 Carrito de reservas

El módulo de carrito es la funcionalidad central del proyecto. Permite:

1. **Agregar paquetes** desde los botones en LugaresVisitar.html
2. **Panel lateral** con lista de items, cantidades (+/-), subtotales y total
3. **Persistencia** en localStorage para mantener el carrito entre páginas
4. **Checkout** con redirección a contactos.html y resumen inyectado
5. **Envío** del formulario a la API REST con `$.ajax()`
6. **Notificaciones** toast para feedback visual

#### Estructura del módulo carrito

```javascript
var carrito = {
    items: [],
    cargar: function () { /* localStorage */ },
    guardar: function () { /* localStorage */ },
    agregar: function (paquete) { /* push o incrementar */ },
    quitar: function (id) { /* filter */ },
    cambiarCantidad: function (id, delta) { /* +/- */ },
    total: function () { /* reduce */ },
    mostrarToast: function (msg, tipo) { /* notificación */ },
    actualizarUI: function () { /* renderizar panel */ }
};
```

#### Flujo de reserva completo

```
[Vista Paquetes] → click "Agregar al carrito"
         ↓
[Carrito] → localStorage + badge + toast
         ↓
[Checkout] → sessionStorage → contactos.html
         ↓
[Formulario] → POST /api/reservas (AJAX)
         ↓
[FastAPI] → Transacción PostgreSQL
         ↓
[Respuesta] → toast de éxito → limpiar carrito
```

### 3.5 Backend — FastAPI

La API REST se implementó con FastAPI y asyncpg para conexión asíncrona a PostgreSQL:

**Endpoints:**

| Método | Endpoint | Función |
|--------|----------|---------|
| `GET` | `/api/paquetes` | Listar todos los paquetes |
| `GET` | `/api/paquetes/{id}` | Obtener paquete por ID |
| `GET` | `/api/reservas` | Listar reservas |
| `GET` | `/api/reservas/{id}` | Obtener reserva con detalle |
| `POST` | `/api/reservas` | Crear reserva (transacción) |
| `PUT` | `/api/reservas/{id}` | Actualizar estado |
| `DELETE` | `/api/reservas/{id}` | Cancelar reserva |

**Conexión a BD con pool asíncrono:**

```python
async def get_pool() -> asyncpg.Pool:
    global _pool
    if _pool is None:
        _pool = await asyncpg.create_pool(
            host=settings.db_host, port=settings.db_port,
            database=settings.db_name, user=settings.db_user,
            password=settings.db_pass, min_size=2, max_size=10
        )
    return _pool
```

### 3.6 Base de datos — PostgreSQL

**Diagrama de tablas:**

```
categorias (1) ──< paquetes (N)    clientes (1) ──< reservas (N) ──< detalle_reserva (N)
                                                                        >
                                                                   paquetes (N)
```

**Trigger de actualización automática:**

```sql
CREATE OR REPLACE FUNCTION trigger_actualizar_total()
RETURNS TRIGGER AS $$
BEGIN
    PERFORM calcular_total_reserva(NEW.id_reserva);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_actualizar_total
    AFTER INSERT ON detalle_reserva
    FOR EACH ROW
    EXECUTE FUNCTION trigger_actualizar_total();
```

### 3.7 Checklist de implementación

| Categoría | Elemento | Implementado |
|-----------|----------|:------------:|
| **HTML** | Imágenes flotantes, formatos de texto, divisiones, tablas, listas (ul/ol), formularios, frames (iframe), enlaces, menús | ✅ Completo |
| **CSS** | Diseño con estilos, variables, flexbox, grid, animaciones @keyframes, responsive | ✅ Completo |
| **JavaScript** | if/else, for, while, switch, try/catch | ✅ Completo |
| **jQuery** | Eventos (click, keydown, scroll, mouseenter, submit), plugins (DataTables, Slick, Select2, Lightbox), AJAX, JSON, carrusel, carrito de compra | ✅ Completo |
| **Frameworks** | Bootstrap 5 (navbar, carousel, cards, grid, tables), página responsiva, footer con identificación, carrusel de imágenes | ✅ Completo |

---

## Bibliografía

1. **HTML5 Specification** — W3C. (2024). *HTML Living Standard*. https://html.spec.whatwg.org/

2. **CSS3** — MDN Web Docs. (2024). *CSS: Cascading Style Sheets*. https://developer.mozilla.org/es/docs/Web/CSS

3. **JavaScript** — MDN Web Docs. (2024). *JavaScript Guide*. https://developer.mozilla.org/es/docs/Web/JavaScript/Guide

4. **jQuery** — The jQuery Foundation. (2024). *jQuery API Documentation*. https://api.jquery.com/

5. **Bootstrap** — Bootstrap Team. (2024). *Bootstrap 5 Documentation*. https://getbootstrap.com/docs/5.3/

6. **FastAPI** — Sebastián Ramírez. (2024). *FastAPI Documentation*. https://fastapi.tiangolo.com/

7. **PostgreSQL** — PostgreSQL Global Development Group. (2024). *PostgreSQL Documentation*. https://www.postgresql.org/docs/

8. **Docker** — Docker Inc. (2024). *Docker Documentation*. https://docs.docker.com/

9. **DataTables** — SpryMedia Ltd. (2024). *DataTables Documentation*. https://datatables.net/

10. **Slick Slider** — Ken Wheeler. (2024). *Slick Carousel*. https://kenwheeler.github.io/slick/

11. **Select2** — Select2 Team. (2024). *Select2 Documentation*. https://select2.org/

12. **Lightbox2** — Lokesh Dhakar. (2024). *Lightbox2 Documentation*. https://lokeshdhakar.com/projects/lightbox2/

---

*Informe elaborado para la materia Diseño Web 2 — Universidad Privada Domingo Savio (UPDS) — La Paz, 2026*
