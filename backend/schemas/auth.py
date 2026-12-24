from pydantic import BaseModel, Field, EmailStr, field_validator


class Login(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)

    @field_validator("password")
    @classmethod
    def size(cls, v):
        if len(v.encode()) > 72:
            raise ValueError("Maximum 72 bytes")
        return v


class Signup(Login):
    name: str = Field(min_length=1)
