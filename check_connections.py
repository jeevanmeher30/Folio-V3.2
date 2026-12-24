"""Optional live connection check. No inserts, uploads or schema changes."""

import sys


def check():
    from backend.core.config import CLOUDINARY_URL
    from backend.database import engine
    from sqlalchemy import text

    with engine.connect() as conn:
        conn.execute(text("SET TRANSACTION READ ONLY"))
        print("PostgreSQL connected")
        for name in ("users", "business_profiles", "orders_payments", "enquiries"):
            count = conn.execute(
                text(f"SELECT count(*) FROM public.{name}")
            ).scalar_one()
            print(f"{name}: {count}")
        local = conn.execute(
            text(
                "SELECT count(*) FROM public.business_profiles WHERE data::text LIKE '%/media/%'"
            )
        ).scalar_one()
        print("Profiles containing local media paths:", local)
    engine.dispose()
    print("Checking Cloudinary...")
    import cloudinary.api

    if cloudinary.api.ping().get("status") != "ok":
        raise RuntimeError("Unexpected Cloudinary result")
    print("Cloudinary connected")


if __name__ == "__main__":
    try:
        check()
    except Exception as exc:
        sys.exit(
            f"Check failed ({type(exc).__name__}). Check .env, internet and service access. No data changed."
        )
