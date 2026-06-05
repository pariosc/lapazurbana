from fastapi import APIRouter, HTTPException
from backend.database import fetch_rows, fetch_row
from backend.schemas import PaqueteOut

router = APIRouter()


@router.get("", response_model=list[PaqueteOut])
async def listar_paquetes():
    rows = await fetch_rows("""
        SELECT p.*, c.nombre AS categoria
        FROM paquetes p
        JOIN categorias c ON c.id = p.id_categoria
        ORDER BY p.id
    """)
    return [PaqueteOut(**r) for r in rows]


@router.get("/{paquete_id}", response_model=PaqueteOut)
async def obtener_paquete(paquete_id: int):
    row = await fetch_row("""
        SELECT p.*, c.nombre AS categoria
        FROM paquetes p
        JOIN categorias c ON c.id = p.id_categoria
        WHERE p.id = $1
    """, paquete_id)
    if not row:
        raise HTTPException(404, "Paquete no encontrado")
    return PaqueteOut(**row)
