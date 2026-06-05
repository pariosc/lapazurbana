-- ============================================================
-- LaPazUrbanaTravel - Datos de ejemplo
-- ============================================================
\c lapazurbana_travel;

-- ============================================================
-- CATEGORÍAS
-- ============================================================
INSERT INTO categorias (nombre, slug, descripcion) VALUES
('Miradores', 'miradores', 'Los mejores miradores de La Paz para vistas panorámicas'),
('Museos', 'museos', 'Ruta cultural por los museos del centro histórico'),
('Centro Histórico', 'centro-historico', 'Recorrido por el corazón colonial de La Paz'),
('Teleférico', 'teleferico', 'Experiencia en el sistema de teleférico más grande del mundo'),
('Valle de la Luna', 'valle-de-la-luna', 'Paisaje geológico único a las afueras de La Paz');

-- ============================================================
-- PAQUETES
-- ============================================================
INSERT INTO paquetes (id_categoria, nombre, descripcion, duracion, precio, disponibilidad, imagen) VALUES
(1, 'Ruta de Miradores + Centro Histórico', 'Recorre los miradores Killi Killi y Laikakota, luego camina por Plaza Murillo, Calle Jaén y Mercado de las Brujas.', '1 día', 150.00, 'Lun - Sáb', 'imagenes/imagenes_centro/centro2.jpeg'),
(2, 'Teleférico + Ruta de Museos', 'Sube al teleférico línea roja, visita la Iglesia San Francisco y recorre los museos del centro histórico.', '4 horas', 120.00, 'Lun - Dom', 'imagenes/imagenes_teleferico/teleferico_rojo.jpg'),
(3, 'Valle de la Luna', 'Explora el paisaje lunar con senderos guiados, ideal para fotografía y naturaleza.', 'Medio día', 100.00, 'Mar - Dom', 'imagenes/valle de luna.jpg'),
(4, 'City Tour Completo', 'Paquete de dos días que incluye miradores, museos, teleférico y Valle de la Luna con hospedaje.', '2 días', 450.00, 'Prev. reserva', 'imagenes/imagenes_centro/plaza murillo.jpg'),
(5, 'La Paz Nocturna', 'Recorrido nocturno en teleférico con cena incluida y vista de la ciudad iluminada.', '3 horas', 200.00, 'Vie - Sáb', 'imagenes/imagenes_teleferico/teleferico_noche.jpg'),
(5, 'Ruta de las Iglesias', 'Visita guiada por las iglesias coloniales del centro histórico de La Paz.', '5 horas', 130.00, 'Lun - Vie', 'imagenes/imagenes_sanfrancisco/sanfrancisco_portada.jpg'),
(3, 'Mercados y Sabores', 'Tour gastronómico por los mercados tradicionales con degustaciones incluidas.', '4 horas', 110.00, 'Mié - Dom', 'imagenes/imagenes_centro/mercado de las brujas.webp');

-- ============================================================
-- CLIENTES de ejemplo
-- ============================================================
INSERT INTO clientes (nombre, telefono, email) VALUES
('Juan Pérez', '59171234567', 'juan@email.com'),
('María García', '59179876543', 'maria@email.com'),
('Carlos López', '59175551234', 'carlos@email.com');

-- ============================================================
-- RESERVAS de ejemplo
-- ============================================================
INSERT INTO reservas (id_cliente, total, estado, fecha_reserva, mensaje) VALUES
(1, 150.00, 'confirmada', '2026-06-10', 'Gracias por el tour, excelente atención'),
(2, 240.00, 'pendiente', '2026-06-15', 'Quisiera horario flexible');

INSERT INTO detalle_reserva (id_reserva, id_paquete, cantidad, subtotal) VALUES
(1, 1, 1, 150.00),
(2, 2, 2, 240.00);
