from .connection import engine, db
from .base import Base


def initialize_database():
    # Register all four models before creating missing tables in a fresh database.
    import backend.models

    Base.metadata.create_all(engine)
