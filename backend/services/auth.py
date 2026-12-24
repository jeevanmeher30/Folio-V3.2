from fastapi import HTTPException
from backend.schemas.auth import Login, Signup
from backend.core.security import hash_password, matches, token
from backend.models import User
from sqlalchemy.exc import IntegrityError


def login(body: Login, s):
    u = s.query(User).filter_by(email=body.email.lower()).first()
    if not u or not matches(body.password, u.password):
        raise HTTPException(401, "Invalid login")
    return token(u)


def register(body: Signup, s):
    u = User(
        name=body.name,
        email=body.email.lower(),
        password=hash_password(body.password),
    )
    s.add(u)
    try:
        s.commit()
    except IntegrityError:
        raise HTTPException(409, "Email already registered")
    return token(u)
