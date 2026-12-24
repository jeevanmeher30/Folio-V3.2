from fastapi import APIRouter, Depends
from backend.database import db
from backend.core.security import owner
from backend.schemas.order import Checkout
from backend.services import publishing as service

router = APIRouter(tags=["publishing"])


@router.post("/api/websites/{site_id}/checkout")
def checkout(site_id: int, body: Checkout, uid=Depends(owner), s=Depends(db)):
    return service.checkout(site_id, body, uid, s)


@router.get("/api/public/site/{slug}")
def public(slug: str, s=Depends(db)):
    return service.public(slug, s)
