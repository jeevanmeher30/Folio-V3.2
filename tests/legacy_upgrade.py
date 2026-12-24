"""One-time upgrade of V3's unique owner constraint."""

import sqlite3
from pathlib import Path
from sqlalchemy import inspect


def upgrade(engine):
    constraints = inspect(engine).get_unique_constraints("business_profiles")
    old = next(
        (item for item in constraints if item["column_names"] == ["owner"]), None
    )
    if not old:
        return
    if engine.dialect.name == "postgresql":
        name = engine.dialect.identifier_preparer.quote(old["name"])
        with engine.begin() as conn:
            conn.exec_driver_sql(
                f"ALTER TABLE business_profiles DROP CONSTRAINT {name}"
            )
            conn.exec_driver_sql(
                "CREATE INDEX ix_business_profiles_owner ON business_profiles(owner)"
            )
        return
    if engine.dialect.name != "sqlite":
        raise RuntimeError(
            "Remove the unique constraint on business_profiles.owner before upgrading"
        )
    with engine.connect() as conn:
        sql = conn.exec_driver_sql
        path = sql("PRAGMA database_list").first()[2]
        if path:
            backup = Path(path + ".before-multisite.bak")
            with backup.open("xb"):
                pass
            target = sqlite3.connect(backup)
            try:
                conn.connection.driver_connection.backup(target)
            finally:
                target.close()
        fk = sql("PRAGMA foreign_keys").scalar()
        sql("PRAGMA foreign_keys=OFF")
        try:
            sql("BEGIN IMMEDIATE")
            sql("""CREATE TABLE profiles_upgrade (
                id INTEGER PRIMARY KEY AUTOINCREMENT, owner INTEGER REFERENCES users(id),
                data JSON, slug VARCHAR UNIQUE)""")
            sql(
                "INSERT INTO profiles_upgrade(id, owner, data, slug) SELECT id, owner, data, slug FROM business_profiles"
            )
            sql("DROP TABLE business_profiles")
            sql("ALTER TABLE profiles_upgrade RENAME TO business_profiles")
            sql("CREATE INDEX ix_business_profiles_owner ON business_profiles(owner)")
            if sql("PRAGMA foreign_key_check").first():
                raise RuntimeError("Broken references detected. Upgrade cancelled.")
            conn.commit()
        finally:
            conn.rollback()
            sql(f"PRAGMA foreign_keys={fk}")
