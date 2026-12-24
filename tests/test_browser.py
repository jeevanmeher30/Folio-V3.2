"""Optional local Chromium tests. Uses a temporary database and local port."""

import os, sys, socket, tempfile, subprocess, time, httpx, json, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright


def run(base):
    c = httpx.Client(trust_env=False, base_url=base)
    sites = {}
    samples = json.loads(
        subprocess.check_output(
            [
                "node",
                "--input-type=module",
                "-e",
                "import {samples} from './frontend/src/templates/data.js';console.log(JSON.stringify(samples))",
            ]
        )
    )
    for d in samples:
        if d["industry"] == "Restaurant":
            d["reviews"].append(
                {"title": "Second reviewer", "description": "Test review"}
            )
        for t in range(4):
            name = (
                "e" if d["industry"] == "Real Estate" else d["industry"][0].lower()
            ) + str(t)
            auth = c.post(
                "/api/auth/register",
                json=dict(
                    name="Tester",
                    email=name + "@example.com",
                    password="example-password",
                ),
            ).json()
            headers = {"Authorization": "Bearer " + auth["token"]}
            sid = (
                c.post("/api/websites", headers=headers, json=d)
                .raise_for_status()
                .json()["id"]
            )
            slug = c.post(
                f"/api/websites/{sid}/checkout", headers=headers, json=dict(tier=t)
            ).json()["slug"]
            sites[name] = [base + "/site/" + slug, headers]

    def login(n):
        token = c.post(
            "/api/auth/login",
            json=dict(email=n + "@example.com", password="example-password"),
        ).json()["token"]
        return {"Authorization": "Bearer " + token}

    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.getenv("CHROME_BIN"))
        a = b.new_page()
        a.set_default_timeout(8000)
        errors = []
        a.on("pageerror", lambda e: errors.append(str(e)))
        a.route("https://**/*", lambda r: r.abort())
        loc = a.locator

        def click(txt):
            a.get_by_role("button", name=txt).first.click()

        def visit(n):
            a.goto(sites[n][0], wait_until="domcontentloaded")
            a.wait_for_selector(".web footer")
            print(n)

        def send(n):
            loc("dialog input[name=name]").fill("Demo")
            loc("dialog input[name=contact]").fill("1234567890")
            click("Send request")
            a.get_by_text("Request received", exact=False).wait_for()
            h = login(n)
            sid = c.get("/api/websites", headers=h).json()[0]["id"]
            msg = c.get(f"/api/websites/{sid}/requests", headers=h).json()[0]
            print(msg["subject"], msg["message"][:60])
            path = f"/api/websites/{sid}/requests/" + str(msg["id"])
            assert c.put(path, headers=login("i0")).status_code == 404
            assert c.put(path, headers=h).json()["status"] == "Handled"

        for key in sites:
            a.set_viewport_size(dict(width=1180, height=850))
            visit(key)
            assert a.evaluate("document.documentElement.scrollWidth") <= 1180
            assert a.locator(".web header h1").inner_text()
            a.set_viewport_size(dict(width=390, height=810))
            assert a.evaluate("document.documentElement.scrollWidth") <= 390
            a.locator(".hamburger").click()
            assert a.locator(".webnav").is_visible()
        a.set_viewport_size(dict(width=1280, height=900))
        visit("e3")
        loc(".heart").first.click()
        click("Saved")
        assert loc(".heart").count() == 1
        click("Show all")
        loc("#tour input").fill(
            time.strftime("%Y-%m-%d", time.localtime(time.time() + 86400 * 5))
        )
        loc("#tour button").click()
        send("e3")
        visit("e2")
        assert loc("#property [aria-label=plan]").count()
        click("Amenities")
        loc("select[aria-label=BHK]").select_option("2")
        assert loc(".listings article").count() == 1
        visit("r3")
        assert a.evaluate(
            "[...document.querySelectorAll('#gallery,#groups,.review-slider,#faq,#contact')].map(e=>e.id||e.className)"
        ) == ["gallery", "groups", "review-slider", "faq", "contact"]
        click("Next review")
        assert "Second reviewer" in loc(".review-slider").inner_text()
        click("Previous review")
        assert "Second reviewer" not in loc(".review-slider").inner_text()
        loc(".tabs input").check()
        assert "Chicken" not in loc(".menu").inner_text()
        loc("#services input[type=text],#services input[placeholder]").first.fill(
            "Paneer"
        )
        assert loc(".menu article").count() == 1
        click("Ask about catering")
        send("r3")
        visit("h3")
        loc("header input").fill("Sen")
        click("Search")
        assert loc(".doctors button").count() == 1
        loc(".doctors button").click()
        loc("dialog .cta").click()
        send("h3")
        visit("i3")
        loc(".selector input").nth(1).check()
        loc(".selector button").click()
        send("i3")
        a.goto(base)
        click("Build my site")
        loc("input[name=name]").fill("Test Owner")
        loc("input[name=email]").fill("multiple@example.com")
        loc("input[name=password]").fill("test-password")
        click("Continue")
        for i, d in enumerate(samples):
            if i:
                click("Create website")
            loc("form select").select_option(d["industry"])
            click("Use " + d["industry"] + " example")
            click("Continue")
            if i == 0:
                a.route("**/api/upload", lambda r: r.fulfill(json="/art/e0.png"))
                loc("input[multiple]").set_input_files(
                    {"name": "a.png", "mimeType": "image/png", "buffer": b"test"}
                )
                a.wait_for_selector("button[title='Remove image'] img")
            click("Continue")
            click("Continue")
            click("Save & choose")
            a.get_by_role("button", name="Preview").last.click()
            a.wait_for_selector(".overlay .web footer")
            click("Close preview")
            a.get_by_role("button", name="Choose").last.click()
            click("Pay")
            click("Edit details")
            for _ in range(3):
                click("Continue")
            click("Save live")
            click("Refresh inbox")
            print("Wizard passed")
            click("My websites")
            a.wait_for_selector(".manager")
            assert loc(".manager article").count() == i + 1
        click("Home")
        a.wait_for_selector(".landing")
        click("Explore Real Estate sample")
        a.wait_for_selector(".overlay .web.e3 footer")
        click("Close preview")
        click("Build my site")
        a.wait_for_selector("form select")
        click("My websites")
        a.wait_for_selector(".manager")
        click("Sign out")
        a.wait_for_selector(".landing")
        click("Log in")
        loc("input[name=email]").fill("multiple@example.com")
        loc("input[name=password]").fill("test-password")
        click("Continue")
        a.wait_for_selector(".manager")
        assert loc(".manager article").count() == 4
        loc(".manager article").last.locator("button").click()
        click("Refresh inbox")
        assert loc(".panel h2").inner_text() == samples[0]["company"]
        print("Four sites under one account passed")
        assert not errors, errors


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as tmp:
        with socket.socket() as sock:
            sock.bind(("127.0.0.1", 0))
            port = sock.getsockname()[1]
        base = f"http://127.0.0.1:{port}"
        env = dict(
            os.environ,
            DATABASE_URL="sqlite:///" + Path(tmp, "ui.db").as_posix(),
            CLOUDINARY_URL="",
            FOLIO_TESTING="1",
            JWT_SECRET=os.urandom(32).hex(),
        )
        server = subprocess.Popen(
            [
                sys.executable,
                "-m",
                "uvicorn",
                "main:app",
                "--port",
                str(port),
                "--log-level",
                "warning",
            ],
            env=env,
        )
        try:
            for _ in range(80):
                try:
                    if httpx.get(base + "/api/config", trust_env=False).is_success:
                        break
                except httpx.ConnectError:
                    time.sleep(0.2)
            run(base)
        finally:
            server.terminate()
            server.wait()
