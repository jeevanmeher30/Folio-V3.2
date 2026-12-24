from sqlalchemy import Column, Integer, String, ForeignKey
from backend.database.base import Base


class Order(Base):

    __tablename__ = "orders_payments"

    ref = Column(String, primary_key=True)

    site = Column(ForeignKey("business_profiles.id"), unique=True)

    tier = Column(Integer)
    amount = Column(Integer)
    status = Column(String)
