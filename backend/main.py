import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from backend.database import get_pool, close_pool
from backend.routers import paquetes, reservas


@asynccontextmanager
async def lifespan(app: FastAPI):
    try:
        await get_pool()
        app.state.db_available = True
        print("DB connected")
    except Exception as e:
        app.state.db_available = False
        print(f"DB not available: {e}")
    yield
    await close_pool()


app = FastAPI(
    title="LaPazUrbanaTravel API",
    description="Backend para el sistema de reservas turísticas de La Paz Urbana Travel",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(paquetes.router, prefix="/api/paquetes", tags=["Paquetes"])
app.include_router(reservas.router, prefix="/api/reservas", tags=["Reservas"])

# Servir archivos estáticos del frontend desde la raíz del proyecto
frontend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
app.mount("/", StaticFiles(directory=frontend_dir, html=True), name="frontend")
