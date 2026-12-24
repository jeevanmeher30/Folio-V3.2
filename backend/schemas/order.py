from pydantic import BaseModel, Field


class Checkout(BaseModel):
    tier: int = Field(ge=0, le=3)
