"""Runtime configuration. Only isolated tests can use SQLite without cloud credentials."""

import os
from pathlib import Path
from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parents[2]
TESTING = os.getenv("FOLIO_TESTING") == "1"
if not TESTING:
    load_dotenv(ROOT / ".env")


def required(name):
    value = os.getenv(name)
    if not value:
        raise RuntimeError(
            f"Missing {name}. Copy your working V3.1 .env next to main.py."
        )
    return value


DATABASE_URL = required("DATABASE_URL")
if DATABASE_URL.startswith(("postgresql://", "postgres://")):
    DATABASE_URL = "postgresql+psycopg://" + DATABASE_URL.split("://", 1)[1]
if TESTING:
    if not DATABASE_URL.startswith("sqlite:///"):
        raise RuntimeError("Isolated tests require a temporary SQLite database.")
else:
    if not DATABASE_URL.startswith("postgresql+psycopg://"):
        raise RuntimeError("Folio needs a PostgreSQL connection URL.")
CLOUDINARY_URL = "" if TESTING else required("CLOUDINARY_URL")
JWT_SECRET = required("JWT_SECRET")
JWT_ALGORITHM = "HS256"
JWT_EXPIRY_HOURS = 24
