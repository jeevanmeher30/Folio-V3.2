# Folio

Folio is a website builder for small businesses. An owner can enter business details once, preview four designs with the same content, and publish a website without writing code. One account can manage several websites, each with its own link and enquiry inbox.

For example, a restaurant owner can add a menu and photos, publish at `/site/the-deccan-table`, and receive group dining requests. When the owner updates a dish, visitors see the change at the same link after refreshing.

[Run locally](#run-locally) · [Try it](#try-it) · [Architecture](#architecture) · [Database](#database) · [Tests](#tests)

## What you can build

Folio includes **16 designs** across four industries. Each industry has four tiers. The available sections depend on the tier and the content the owner provides.

| Industry | Example content | Example visitor request |
| --- | --- | --- |
| Restaurant | Menu, venue photos, catering and reviews | Ask about group dining |
| Hospital | Specialties, doctors and facilities | Request an appointment |
| IT & Software | Services, projects and client stories | Discuss a project |
| Real Estate | Property listings, photos and locations | Request a site visit |

| Design tier | Demo price | What it adds |
| --- | ---: | --- |
| Basic | ₹999 | Business overview, logo, services and contact details |
| Standard | ₹1,999 | Founder information, business statistics and a map |
| Professional | ₹2,999 | Projects, galleries, reviews and industry-specific listings |
| Premium | ₹3,999 | FAQs, interactive tools and expanded layouts |

**Checkout is simulated.** No money changes hands. Visitor requests go to the owner's inbox for follow-up. Submitting a request does not confirm a booking.

## Run locally

Use Git, Node.js 24 with npm, and Python 3.12. For the full application, you'll also need a PostgreSQL database such as [Neon](https://neon.com/) and a [Cloudinary](https://cloudinary.com/) account. Use development credentials. The [automated tests](#tests) can run without cloud accounts.

### 1. Clone and build

```sh
git clone https://github.com/jeevanmeher30/Folio-V3.2.git
cd Folio-V3.2
npm ci
npm run build
```

Vite writes the React application to `dist/`. FastAPI serves that build, so you only need one server. Run `npm run build` again after frontend changes.

### 2. Configure the application

Copy [`.env.example`](.env.example) to `.env` in the project root, alongside `main.py`.

**Windows PowerShell**

```powershell
Copy-Item .env.example .env
```

**macOS or Linux**

```sh
cp .env.example .env
```

Replace all three placeholders in `.env`.

| Variable | What to use |
| --- | --- |
| `DATABASE_URL` | Your PostgreSQL connection string. Keep the SSL options supplied by your provider. |
| `CLOUDINARY_URL` | Your Cloudinary environment URL in the format `cloudinary://API_KEY:API_SECRET@CLOUD_NAME`. |
| `JWT_SECRET` | A random private value used to sign login tokens. Generate it once and keep it stable. |

Generate a signing secret locally with `python -c "import secrets; print(secrets.token_urlsafe(48))"`. On Windows you can use `py -3.12` in place of `python`. Keep `.env` private and commit only placeholder values in `.env.example`.

### 3. Start the server

**Windows PowerShell**

```powershell
.\Start-Folio.cmd
```

The launcher creates a Python virtual environment, installs dependencies on the first run and starts FastAPI.

**macOS or Linux**

```sh
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m uvicorn main:app --host 127.0.0.1 --port 8000
```

Open [Folio](http://127.0.0.1:8000) or the [interactive API documentation](http://127.0.0.1:8000/docs). On first startup, Folio creates missing tables. The database user needs permission to create them.

## Try it

1. On the homepage, use **See designs** to browse samples or **Build my site** to create an account.
2. Create a restaurant website. Add business details, a menu item, an image and a group dining option under events or catering.
3. Preview the designs, choose Premium and complete the simulated checkout.
4. Open the published link in a private browser window and select **Ask about catering** to submit an enquiry.
5. Return to the owner's dashboard. Open the site's inbox and select **Mark handled**.
6. Edit the menu, save it and refresh the published page to see the change.

Publishing creates a route on the running Folio server. A link beginning with `127.0.0.1` works only on your computer. Sharing a site over the internet requires deploying the application to a publicly reachable host.

## Architecture

```mermaid
flowchart TD
    A["Owner dashboard"] --> C["FastAPI"]
    B["Published website"] --> C
    C --> D["SQLAlchemy"]
    D --> E["PostgreSQL"]
    C -->|"Upload processed images"| F["Cloudinary"]
    F -->|"Image URLs"| C
    B -->|"Load images"| F
```

React renders the editor, previews and published pages. FastAPI checks ownership, saves profiles and handles publishing. When a visitor opens a site, the API looks up its URL slug and returns the content allowed by its tier. React then renders the matching industry template.

Uploaded photos are resized and converted to WebP before they go to Cloudinary. PostgreSQL stores image URLs in the business profile. Removing a photo from a profile leaves the original Cloudinary asset in place.

### Where to find the code

| Path | Responsibility |
| --- | --- |
| [main.py](main.py) | Starts FastAPI, registers routes and serves the frontend |
| [frontend/src/pages](frontend/src/pages) | Account, dashboard, editor, design picker and checkout |
| [frontend/src/templates](frontend/src/templates) | Industry layouts, shared components and sample data |
| [backend/routes](backend/routes) | HTTP endpoints for accounts, websites, uploads, publishing and enquiries |
| [backend/services](backend/services) | Business rules, ownership checks and image processing |
| [backend/core](backend/core) | Configuration, password hashing, JWTs and plan definitions |
| [backend/models](backend/models) · [backend/database](backend/database) | SQLAlchemy models, connections and table creation |
| [tests](tests) | Isolated API and browser tests |

## Database

```mermaid
erDiagram
    users ||--o{ business_profiles : owns
    business_profiles ||--o| orders_payments : has
    business_profiles ||--o{ enquiries : receives
    users {
        int id PK
        string email UK
        string name
        string password
    }
    business_profiles {
        int id PK
        int owner FK
        json data
        string slug UK
    }
    orders_payments {
        string ref PK
        int site FK, UK
        int tier
        int amount
        string status
    }
    enquiries {
        int id PK
        int site FK
        json details
        string status
    }
```

Each website belongs to an account. A draft can exist without an order. On checkout, Folio saves the unique URL slug and the simulated order together. Each website can have at most one order and any number of enquiries. The `data` field holds industry-specific content such as menu items or property listings. The `password` field stores a password hash.

## Tests

Run these commands from the repository root with the Python virtual environment activated. On Windows, activate it with `.\.venv\Scripts\Activate.ps1`. For a test-only setup, create a virtual environment and install `requirements.txt` first.

**API tests** check database upgrades and isolation between websites using a temporary SQLite database.

```sh
python -m tests.test_api
```

**Browser tests** exercise all 16 designs, the website creation flow, enquiries and multiple sites under one account. Build the frontend first and keep Node.js available.

```sh
python -m pip install playwright
python -m playwright install chromium
python -m tests.test_browser
```

**Optional live connection check** requires a configured `.env` and an initialized database. It reports table counts and checks Cloudinary connectivity without inserting records or uploading files.

```sh
python check_connections.py
```
