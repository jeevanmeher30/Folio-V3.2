from sqlalchemy import Column, Integer, String, JSON, ForeignKey
from backend.database.base import Base


class Site(Base):

    __tablename__ = "business_profiles"

    __table_args__ = {"sqlite_autoincrement": True}

    id = Column(Integer, primary_key=True)

    owner = Column(ForeignKey("users.id"), index=True)

    data = Column(JSON)

    slug = Column(String, unique=True)
