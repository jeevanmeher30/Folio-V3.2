# Folio • V3.2

A React and FastAPI website builder for four industries and four pricing tiers. This release reorganises the working V3.1 application. It keeps the four PostgreSQL tables, public links, API paths, image URLs, account tokens and mock payment behaviour.

## Start on your Windows laptop

1. Stop V3.1 with Ctrl+C. Extract the entire download into a **new folder**. Keep the old project for rollback.
2. Copy **only the .env file** from your working V3.1 folder into the new folder containing main.py and Start-Folio.cmd. Keep the name exactly .env. Keep DATABASE_URL, CLOUDINARY_URL and JWT_SECRET unchanged. The file is private. Never upload it or include it in a team ZIP.
3. Double-click **Start-Folio.cmd**. It creates a Python 3.12 virtual environment and installs dependencies on the first run. Keep the window open. When the server starts, visit http://127.0.0.1:8000 and sign in using your existing account.

The frontend is already built. Running npm, migrating SQLite, uploading media again or creating new cloud projects is unnecessary. Your existing Neon database supplies all accounts, websites, orders and enquiries. Cloudinary supplies the images. Sample artwork ships in frontend/src/assets/art and is served at /art. An internet connection is required for cloud services. Nothing is deployed by this launcher.

## Verify or troubleshoot

After installation, open PowerShell in this folder and run the optional read-only check.

    .\.venv\Scripts\python.exe check_connections.py

It reads database totals and pings Cloudinary without printing credentials. For the original four sites expect four business_profiles and four orders_payments. Enquiry counts depend on your tests. If your account is missing, check the Neon branch and database in the copied .env before creating any new records. Do not rerun migrate.py. Confirm your original four public links and images. Changes made in either version use the same database.

If the launcher fails, run these commands manually from the project root using the Windows Python launcher and Python 3.12.

    py -3.12 -m venv .venv
    .\.venv\Scripts\python.exe -m pip install -r requirements.txt
    .\.venv\Scripts\python.exe -m uvicorn main:app --port 8000

If port 8000 is busy, stop the older server. If the browser shows cached files press Ctrl+Shift+R. To return to V3.1, stop this server and run your original folder. No schema rollback is needed. This application creates missing tables on a fresh database and does not migrate existing tables.

## Development

Keep credentials outside Git. Use a separate development database and Cloudinary account for teammate experiments, with their own secrets. The .env.example contains placeholders only. To inspect records in Neon, open SQL Editor on your original branch and run the read-only query in docs/WALKTHROUGH.md.

After changing React code or cloning from Git, use Node 24 and run these commands in the project root. The npm lockfile pins frontend dependencies.

    npm ci
    npm run build

The compiled dist folder is included in this download and ignored by Git. Keep frontend/src/assets/art with the deployed app. Back-end changes require restarting the server. The API explorer is at http://127.0.0.1:8000/docs.

## Isolated tests

Use the Python virtual environment. These tests set their own temporary SQLite databases and disposable JWT secrets. They do not use your .env. The browser suite needs a built frontend, Node and Playwright Chromium.

    python -m tests.test_api
    python -m pip install playwright
    python -m playwright install chromium
    python -m tests.test_browser

See docs/WALKTHROUGH.md for a code tour and five suggested work areas. See docs/VERIFICATION.md for what was tested. Payments are simulated. Requests arrive in the owner's inbox for manual follow-up. Uploaded image removal only removes profile references. The app does not delete Cloudinary files.
