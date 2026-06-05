-- ============================================================
-- LaPazUrbanaTravel - Esquema de Base de Datos PostgreSQL
-- Diseño Web 2 - UPDS
-- ============================================================

CREATE DATABASE lapazurbana_travel;

\c lapazurbana_travel;

-- ============================================================
-- CATEGORÍAS de paquetes turísticos
-- ============================================================
CREATE TABLE categorias (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    descripcion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- PAQUETES turísticos
-- ============================================================
CREATE TABLE paquetes (
    id SERIAL PRIMARY KEY,
    id_categoria INTEGER NOT NULL REFERENCES categorias(id) ON DELETE CASCADE,
    nombre VARCHAR(200) NOT NULL,
    descripcion TEXT,
    duracion VARCHAR(50),
    precio DECIMAL(10, 2) NOT NULL,
    disponibilidad VARCHAR(100) DEFAULT 'Lun - Sáb',
    imagen VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- CLIENTES
-- ============================================================
CREATE TABLE clientes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    email VARCHAR(200) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- RESERVAS (cabecera)
-- ============================================================
CREATE TABLE reservas (
    id SERIAL PRIMARY KEY,
    id_cliente INTEGER NOT NULL REFERENCES clientes(id) ON DELETE CASCADE,
    total DECIMAL(10, 2) NOT NULL DEFAULT 0,
    estado VARCHAR(20) NOT NULL DEFAULT 'pendiente'
        CHECK (estado IN ('pendiente', 'confirmada', 'cancelada')),
    fecha_reserva DATE NOT NULL DEFAULT CURRENT_DATE,
    mensaje TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- DETALLE_RESERVA (líneas de cada reserva)
-- ============================================================
CREATE TABLE detalle_reserva (
    id SERIAL PRIMARY KEY,
    id_reserva INTEGER NOT NULL REFERENCES reservas(id) ON DELETE CASCADE,
    id_paquete INTEGER NOT NULL REFERENCES paquetes(id) ON DELETE CASCADE,
    cantidad INTEGER NOT NULL DEFAULT 1 CHECK (cantidad > 0),
    subtotal DECIMAL(10, 2) NOT NULL
);

-- ============================================================
-- ÍNDICES para búsquedas rápidas
-- ============================================================
CREATE INDEX idx_paquetes_categoria ON paquetes(id_categoria);
CREATE INDEX idx_reservas_cliente ON reservas(id_cliente);
CREATE INDEX idx_reservas_estado ON reservas(estado);
CREATE INDEX idx_detalle_reserva ON detalle_reserva(id_reserva);

-- ============================================================
-- FUNCIÓN: calcular total de una reserva
-- ============================================================
CREATE OR REPLACE FUNCTION calcular_total_reserva(p_id_reserva INTEGER)
RETURNS DECIMAL AS $$
DECLARE
    v_total DECIMAL;
BEGIN
    SELECT COALESCE(SUM(subtotal), 0) INTO v_total
    FROM detalle_reserva
    WHERE id_reserva = p_id_reserva;

    UPDATE reservas SET total = v_total WHERE id = p_id_reserva;
    RETURN v_total;
END;
$$ LANGUAGE plpgsql;

-- ============================================================
-- TRIGGER: actualizar total automáticamente al insertar detalle
-- ============================================================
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
