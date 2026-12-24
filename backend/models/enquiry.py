from sqlalchemy import Column, Integer, String, JSON, ForeignKey
from backend.database.base import Base


class Enquiry(Base):

    __tablename__ = "enquiries"

    id = Column(Integer, primary_key=True)

    site = Column(ForeignKey("business_profiles.id"), nullable=False, index=True)

    details = Column(JSON)

    status = Column(String, default="New")
