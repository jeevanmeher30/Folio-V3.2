# V3.2 verification

- Used V3.1 source from the uploaded archive, including the Home button, review controls and restaurant layout. Excluded personal settings, sample databases, local uploads, Python environments and dependency folders.
- Ran the original and refactored FastAPI apps against the same disposable PostgreSQL database. A synthetic account, four websites, orders, slugs and an enquiry survived the change. Checked original JWT, login, route paths and methods, public profiles, enquiry handling, image validation and WebP conversion.
- Built React and ran the Chromium suite with a temporary SQLite database. It opened all 16 templates at desktop and mobile widths, exercised enquiry flows, restaurant review arrows and section order, filtering, home navigation, preview, checkout, editing, four sites per account and signing back in.
- Checked ownership, unpaid access, pricing tier field restrictions, duplicate names and draft deletion through API tests.
- Cloudinary network calls were mocked. Google Maps requests were blocked for browser tests. No live Neon records, Cloudinary credentials, Windows desktop session or personal .env were used. The Windows launcher was prepared for Python 3.12 and the py launcher. Verify the live environment with check_connections.py and an existing website before your demo.
