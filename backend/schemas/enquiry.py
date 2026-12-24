from pydantic import BaseModel, Field


class RequestDetails(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    contact: str = Field(min_length=5, max_length=160)
    subject: str = Field(min_length=1, max_length=250)
    message: str = Field(max_length=1500)
