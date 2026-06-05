from fastapi import APIRouter, HTTPException
from backend.database import fetch_rows, fetch_row, execute, get_pool
from backend.schemas import ReservaCreate, ReservaOut, DetalleOut

router = APIRouter()


@router.get("", response_model=list[ReservaOut])
async def listar_reservas():
    rows = await fetch_rows("""
        SELECT r.*, c.nombre AS cliente
        FROM reservas r
        JOIN clientes c ON c.id = r.id_cliente
        ORDER BY r.created_at DESC
    """)
    return [ReservaOut(**r) for r in rows]


@router.get("/{reserva_id}", response_model=ReservaOut)
async def obtener_reserva(reserva_id: int):
    row = await fetch_row("""
        SELECT r.*, c.nombre AS cliente, c.telefono, c.email
        FROM reservas r
        JOIN clientes c ON c.id = r.id_cliente
        WHERE r.id = $1
    """, reserva_id)
    if not row:
        raise HTTPException(404, "Reserva no encontrada")

    detalle_rows = await fetch_rows("""
        SELECT d.*, p.nombre AS paquete
        FROM detalle_reserva d
        JOIN paquetes p ON p.id = d.id_paquete
        WHERE d.id_reserva = $1
    """, reserva_id)

    reserva = ReservaOut(**row)
    reserva.detalle = [DetalleOut(**d) for d in detalle_rows]
    return reserva


@router.post("", status_code=201)
async def crear_reserva(data: ReservaCreate):
    try:
        pool = await get_pool()

        async with pool.acquire() as conn:
            async with conn.transaction():
                # Insertar cliente
                id_cliente = await conn.fetchval("""
                    INSERT INTO clientes (nombre, telefono, email)
                    VALUES ($1, $2, $3)
                    RETURNING id
                """, data.cliente.nombre, data.cliente.telefono, data.cliente.email)

                # Insertar reserva
                id_reserva = await conn.fetchval("""
                    INSERT INTO reservas (id_cliente, total, estado, fecha_reserva, mensaje)
                    VALUES ($1, 0, 'pendiente', CURRENT_DATE, $2)
                    RETURNING id
                """, id_cliente, data.mensaje or "")

                # Insertar detalle
                total = 0
                for item in data.items:
                    subtotal = float(item.precio) * item.cantidad
                    total += subtotal
                    await conn.execute("""
                        INSERT INTO detalle_reserva (id_reserva, id_paquete, cantidad, subtotal)
                        VALUES ($1, $2, $3, $4)
                    """, id_reserva, item.id_paquete, item.cantidad, subtotal)

                # Actualizar total
                await conn.execute("UPDATE reservas SET total = $1 WHERE id = $2", total, id_reserva)

        return {
            "success": True,
            "id": id_reserva,
            "total": total,
            "mensaje": "Reserva creada con éxito",
        }

    except Exception as e:
        raise HTTPException(500, str(e))


@router.put("/{reserva_id}")
async def actualizar_estado(reserva_id: int, data: dict):
    estado = data.get("estado")
    if estado not in ("pendiente", "confirmada", "cancelada"):
        raise HTTPException(400, "Estado no válido")

    updated = await execute(
        "UPDATE reservas SET estado = $1 WHERE id = $2 RETURNING id",
        estado, reserva_id
    )
    if not updated:
        raise HTTPException(404, "Reserva no encontrada")
    return {"success": True, "mensaje": "Estado actualizado"}


@router.delete("/{reserva_id}")
async def cancelar_reserva(reserva_id: int):
    updated = await execute(
        "UPDATE reservas SET estado = 'cancelada' WHERE id = $1 RETURNING id",
        reserva_id
    )
    if not updated:
        raise HTTPException(404, "Reserva no encontrada")
    return {"success": True, "mensaje": "Reserva cancelada"}
