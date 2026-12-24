import bcrypt, jwt, time
from fastapi import Depends, Header, HTTPException
from backend.database import db
from backend.models import User
from .config import JWT_SECRET, JWT_ALGORITHM, JWT_EXPIRY_HOURS


def hash_password(value):
    return bcrypt.hashpw(value.encode(), bcrypt.gensalt()).decode()


def matches(value, stored):
    return bcrypt.checkpw(value.encode(), stored.encode())


def owner(authorization: str = Header(""), s=Depends(db)):
    try:
        uid = int(
            jwt.decode(
                authorization.removeprefix("Bearer "),
                JWT_SECRET,
                algorithms=[JWT_ALGORITHM],
            )["sub"]
        )
        if s.get(User, uid):
            return uid
    except (jwt.InvalidTokenError, KeyError, ValueError, TypeError):
        pass
    raise HTTPException(401, "Please sign in again")


def token(u):
    return {
        "token": jwt.encode(
            {"sub": str(u.id), "exp": int(time.time()) + JWT_EXPIRY_HOURS * 3600},
            JWT_SECRET,
            algorithm=JWT_ALGORITHM,
        )
    }
