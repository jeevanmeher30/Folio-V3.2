from fastapi import APIRouter, Depends
from backend.database import db
from backend.core.security import owner
from backend.schemas.enquiry import RequestDetails
from backend.services import enquiries as service

router = APIRouter(tags=["enquiries"])


@router.post("/api/public/site/{slug}/requests", status_code=201)
def enquire(slug: str, body: RequestDetails, s=Depends(db)):
    return service.enquire(slug, body, s)


@router.get("/api/websites/{site_id}/requests")
def requests(site_id: int, uid=Depends(owner), s=Depends(db)):
    return service.requests(site_id, uid, s)


@router.put("/api/websites/{site_id}/requests/{key}")
def handle(site_id: int, key: int, uid=Depends(owner), s=Depends(db)):
    return service.handle(site_id, key, uid, s)
