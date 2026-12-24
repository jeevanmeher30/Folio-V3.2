from fastapi import APIRouter, Depends
from backend.database import db
from backend.core.security import owner
from backend.schemas.website import Profile
from backend.services import websites as service

router = APIRouter(tags=["websites"])


@router.get("/api/websites")
def websites(uid=Depends(owner), s=Depends(db)):
    return service.websites(uid, s)


@router.get("/api/websites/{site_id}")
def read(site_id: int, uid=Depends(owner), s=Depends(db)):
    return service.read(site_id, uid, s)


@router.post("/api/websites", status_code=201)
def create(body: Profile, uid=Depends(owner), s=Depends(db)):
    return service.create(body, uid, s)


@router.put("/api/websites/{site_id}")
def save(site_id: int, body: Profile, uid=Depends(owner), s=Depends(db)):
    return service.save(site_id, body, uid, s)


@router.delete("/api/websites/{site_id}")
def delete_draft(site_id: int, uid=Depends(owner), s=Depends(db)):
    return service.delete_draft(site_id, uid, s)


from backend.core.catalog import config

router.get("/api/config")(config)
