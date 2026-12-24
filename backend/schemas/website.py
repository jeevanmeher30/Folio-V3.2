from backend.core.catalog import themes
from pydantic import BaseModel, Field, EmailStr, HttpUrl, field_validator


class Entry(BaseModel):
    title: str = Field(min_length=1)
    description: str = Field(min_length=1)

    image: str = ""
    category: str = ""
    price: int = Field(default=0, ge=0)
    diet: str = ""
    spice: str = ""
    schedule: str = ""
    tech: str = ""
    result: str = ""
    area: int = Field(default=0, ge=0)
    bhk: int = Field(default=0, ge=0)
    locality: str = ""
    status: str = ""
    features: str = ""
    plan: str = ""


class Profile(BaseModel):
    doctors: list[Entry] = []
    faq: list[Entry] = []
    hours: str = ""
    amenities: str = ""
    stack: str = ""
    banner: str = ""
    demo: bool = False
    company: str = Field(min_length=1, max_length=120)
    tagline: str
    about: str
    industry: str
    phone: str = Field(pattern=r"^\+?[0-9]{7,15}$")
    email: EmailStr
    address: str
    location: str = ""
    social: list[HttpUrl] = []
    logo: str = ""
    photo: str = ""
    founder: str = ""
    bio: str = ""
    clients: int = Field(default=0, ge=0)
    completed: int = Field(default=0, ge=0)
    services: list[Entry] = []
    projects: list[Entry] = []
    reviews: list[Entry] = []
    gallery: list[str] = []

    @field_validator("industry")
    @classmethod
    def industry_valid(cls, v):
        if v not in themes:
            raise ValueError("Unknown industry")
        return v
