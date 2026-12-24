from fastapi import APIRouter, Depends, UploadFile
from backend.core.security import owner
from backend.services.cloudinary_service import store_image

router = APIRouter(tags=["uploads"])


@router.post("/api/upload")
def upload(file: UploadFile, uid=Depends(owner)):
    return store_image(file.file.read(5_000_001))
