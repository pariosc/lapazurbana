from pydantic import BaseModel
from typing import Optional
from decimal import Decimal
from datetime import date, datetime


# ── Cliente ───────────────────────────────────────────
class ClienteBase(BaseModel):
    nombre: str
    telefono: str
    email: str


class ClienteOut(ClienteBase):
    id: int
    created_at: Optional[datetime] = None


# ── Paquete ───────────────────────────────────────────
class PaqueteOut(BaseModel):
    id: int
    id_categoria: int
    nombre: str
    descripcion: Optional[str] = None
    duracion: Optional[str] = None
    precio: Decimal
    disponibilidad: Optional[str] = None
    imagen: Optional[str] = None
    created_at: Optional[datetime] = None
    categoria: Optional[str] = None


# ── Detalle de reserva ────────────────────────────────
class ItemReserva(BaseModel):
    id_paquete: int
    cantidad: int
    precio: Decimal


class DetalleOut(BaseModel):
    id: int
    id_reserva: int
    id_paquete: int
    cantidad: int
    subtotal: Decimal
    paquete: Optional[str] = None


# ── Reserva ───────────────────────────────────────────
class ReservaCreate(BaseModel):
    cliente: ClienteBase
    items: list[ItemReserva]
    mensaje: Optional[str] = None


class ReservaOut(BaseModel):
    id: int
    id_cliente: int
    total: Decimal
    estado: str
    fecha_reserva: Optional[date] = None
    mensaje: Optional[str] = None
    created_at: Optional[datetime] = None
    cliente: Optional[str] = None
    telefono: Optional[str] = None
    email: Optional[str] = None
    detalle: Optional[list[DetalleOut]] = None


class ReservaUpdate(BaseModel):
    estado: str
