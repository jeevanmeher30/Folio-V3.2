from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from backend.core.config import DATABASE_URL

engine = create_engine(
    DATABASE_URL, pool_pre_ping=True, pool_recycle=300, hide_parameters=True
)


def db():
    with Session(engine) as session:
        yield session
