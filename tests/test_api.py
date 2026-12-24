"""Exercise the V3 schema upgrade and isolation of multiple websites."""

import os, tempfile, sqlite3, json
from pathlib import Path
from fastapi.testclient import TestClient

with tempfile.TemporaryDirectory() as tmp:
    dbfile = Path(tmp, "check.db")
    os.environ["DATABASE_URL"] = "sqlite:///" + dbfile.as_posix()
    old = sqlite3.connect(dbfile)
    old.executescript("""
 CREATE TABLE users(id INTEGER PRIMARY KEY,email VARCHAR UNIQUE,name VARCHAR,password VARCHAR);
 INSERT INTO users VALUES (1,'legacy@example.com','Legacy','unused');
 CREATE TABLE business_profiles(id INTEGER PRIMARY KEY,owner INTEGER UNIQUE REFERENCES users(id),data JSON,slug VARCHAR UNIQUE);
 INSERT INTO business_profiles VALUES(7,1,'{"company":"Legacy","industry":"Restaurant"}','legacy');
 CREATE TABLE orders_payments(ref VARCHAR PRIMARY KEY,site INTEGER UNIQUE REFERENCES business_profiles(id),tier INTEGER,amount INTEGER,status VARCHAR);
 INSERT INTO orders_payments VALUES ('ref',7,3,3999,'paid');
 CREATE TABLE enquiries(id INTEGER PRIMARY KEY,site INTEGER REFERENCES business_profiles(id),details JSON,status VARCHAR);
 INSERT INTO enquiries VALUES (1,7,'{"subject":"Existing"}','New');
 """)
    old.close()
    os.environ.update(FOLIO_TESTING="1", JWT_SECRET=os.urandom(32).hex())
    import main
    from backend.core.security import token
    from backend.models import User
    from tests.legacy_upgrade import upgrade

    upgrade(main.engine)
    c = TestClient(main.app)
    assert Path(str(dbfile) + ".before-multisite.bak").exists()
    endpoint = "/api/websites"
    assert c.get(endpoint).status_code == 401
    h = {"Authorization": "Bearer " + token(User(id=1))["token"]}
    assert c.get(endpoint + "/7/requests", headers=h).json()[0]["subject"] == "Existing"
    assert c.get("/api/public/site/legacy").json()["tier"] == 3
    auth = c.post(
        "/api/auth/register",
        json=dict(name="Test", email="other@example.com", password="example-password"),
    ).json()
    other = {"Authorization": "Bearer " + auth["token"]}
    body = dict(
        company="Legacy",
        industry="Hospital",
        tagline="Hello",
        about="Demo",
        phone="1234567890",
        email="test@example.com",
        address="Hyderabad",
        bio="Hidden",
    )
    for i in range(2):
        site = c.post(endpoint, headers=h, json=body).json()
        path = endpoint + "/" + str(site["id"])
        assert c.get(path, headers=other).status_code == 404
        assert c.put(path, headers=other, json=body).status_code == 404
        assert c.delete(path, headers=other).status_code == 404
        assert (
            c.post(path + "/checkout", headers=other, json={"tier": 0}).status_code
            == 404
        )
        assert c.get(path + "/requests", headers=h).json() == []
        assert c.put(path + "/requests/1", headers=h).status_code == 404
        slug = f"legacy-{i+2}"
        url = "/api/public/site/" + slug
        assert c.get(url).status_code == 404
        for _ in range(2):
            assert (
                c.post(path + "/checkout", headers=h, json={"tier": i}).json()["slug"]
                == slug
            )
        assert ("bio" in c.get(url).json()["data"]) == bool(i)
        assert c.put(
            path, headers=h, json={**body, "company": "Edited" + str(i)}
        ).is_success
        assert c.delete(path, headers=h).status_code == 409
    draft = c.post(endpoint, headers=h, json=body).json()
    assert c.delete(endpoint + "/" + str(draft["id"]), headers=h).is_success
    assert c.get(endpoint, headers=other).json() == []
    assert [x["company"] for x in c.get(endpoint, headers=h).json()] == [
        "Edited1",
        "Edited0",
        "Legacy",
    ]
    assert c.get("/api/public/site/legacy-2").json()["data"]["company"] == "Edited0"
    main.engine.dispose()
    print("Upgrade and site isolation checks passed")
