"""Folio entry point. Serve the React build and the existing V3.1 API."""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from backend.core.config import ROOT
from backend.database import initialize_database, engine
from backend.routes import auth, websites, publishing, enquiries, uploads


@asynccontextmanager
async def lifespan(app):
    initialize_database()
    yield
    engine.dispose()


app = FastAPI(title="Folio Studio", lifespan=lifespan)
for module in (auth, websites, publishing, enquiries, uploads):
    app.include_router(module.router)

app.mount("/art", StaticFiles(directory=ROOT / "frontend/src/assets/art"))
app.mount("/assets", StaticFiles(directory=ROOT / "dist/assets", check_dir=False))


@app.get("/")
@app.get("/site/{slug}")
def page(slug: str = ""):
    return FileResponse(ROOT / "dist/index.html")
