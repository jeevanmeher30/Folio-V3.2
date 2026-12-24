from fastapi import APIRouter, Depends
from backend.database import db
from backend.schemas.auth import Login, Signup
from backend.services import auth as service

router = APIRouter(tags=["auth"])


@router.post("/api/auth/login")
def login(body: Login, s=Depends(db)):
    return service.login(body, s)


@router.post("/api/auth/register")
def register(body: Signup, s=Depends(db)):
    return service.register(body, s)
